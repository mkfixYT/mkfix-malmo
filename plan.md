# Implementationsplan: Tvåspråkig hemsida (Svenska & Engelska) för mkFix

Denna plan beskriver hur `mkfix.se` kan göras tvåspråkig (**svenska** och **engelska**) för alla sidor **förutom** `/affiliate/` (samt det interna verktyget `/tracker/`), med automatisk språkdetektering utifrån besökarens enhets-/webbläsarinställningar och en arkitektur som är enkel att underhålla utan att låsa in er.

---

## 1. Utgångsläge & tekniska förutsättningar

Baserat på nuvarande kodbas:
- **Ramverk:** Astro v6 (`astro.config.mjs`, `site: 'https://mkfix.se'`, `trailingSlash: 'always'`, `astro-compress`).
- **Hosting:** Statisk build som deployas till **GitHub Pages** via `.github/workflows/deploy.yml`.
- **Viktig konsekvens av GitHub Pages:** Eftersom sajten är helt statisk finns det **ingen server** som kan läsa HTTP-headern `Accept-Language` vid sidladdning. Automatisk språkdetektering måste därför ske **i webbläsaren (klient-side)** via JavaScript (`navigator.languages` / `navigator.language`) i kombination med `localStorage`.
- **Befintliga undantag:**
  - `src/pages/affiliate.astro` + `src/data/affiliate.ts` har redan ett eget land- och språksystem (`sv`, `en`, `pl`) kopplat till Amazon/AliExpress-länkar och `localStorage`. Denna sida ska **inte** ändras eller utsättas för automatisk språkomdirigering.
  - `src/pages/tracker.astro` är ett internt, lösenordsskyddat verktyg (`noindex, nofollow`) som redan är på engelska och bör undantas.

---

## 2. Rekommenderad arkitektur: Varför inte ren JS-översättning?

Det finns två huvudvägar för en statisk Astro-sajt:

1. **Alternativ A – Ren klient-side DOM-översättning (`data-i18n` på en enda URL):**
   - *Nackdel 1 (Flimmer / FOUC):* Sidan laddas på svenska och "blinkar" om till engelska efter att JS körts.
   - *Nackdel 2 (Dålig SEO på engelska):* Google ser bara svensk HTML (`<html lang="sv">`, svenska `<title>` och JSON-LD).
   - *Nackdel 3 (Låst och skört):* Blogginlägg, produktspecifikationer, FAQ:er och text med länkar/fetstil (`<strong>`, `<a>`) blir klumpiga att underhålla med `data-i18n`-attribut.

2. **Alternativ B (Rekommenderad) – Astros inbyggda i18n-routing + Typade översättningsnycklar + Delade vy-komponenter:**
   - **Två statiska språkversioner byggs vid build-tid:**
     - Svenska på rot-URL:er: `/`, `/produkter/`, `/tjanster/tmr-sticks/`, `/blog/` (alla befintliga svenska URL:er och Google-rankningar behålls intakta).
     - Engelska under `/en/`: `/en/`, `/en/produkter/`, `/en/tjanster/tmr-sticks/`, `/en/blog/`.
   - **Delade vy-komponenter + översättningsnycklar:** Själva HTML-layouten och designen skrivs **en gång** (t.ex. i `src/views/HomeView.astro`) och tar `lang: 'sv' | 'en'` som parameter. Texterna hämtas från TypeScript-nycklar.
   - **Varför detta är "enkelt men inte för låst":**
     - Ni slipper duplicera design och CSS för två sajter.
     - Ni får **typsäkerhet** (TypeScript varnar direkt om en engelsk nyckel saknas).
     - Ni är **inte låsta till stela nycklar** för långa texter eller specialfall: datadrivet innehåll (`products.ts`, `posts.ts`, `buybackPrices.ts`) får valfria översättningsobjekt med automatisk svensk fallback, och på sidor med komplex HTML kan man fritt blanda nycklar med språkberoende block (`{lang === 'en' ? ... : ...}`) vid behov.
     - Att lägga till ett tredje språk i framtiden (t.ex. danska `/da/` eller polska `/pl/`) kräver bara att man lägger till språkkoden i konfigurationen och översätter nyckelfilerna.

---

## 3. URL-struktur & Routing

### 3.1 Konfiguration i `astro.config.mjs`
Aktivera Astros inbyggda i18n-konfiguration (behåller `trailingSlash: 'always'`):

```js
export default defineConfig({
  site: 'https://mkfix.se',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'sv',
    locales: ['sv', 'en'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  integrations: [Compress()]
});
```

### 3.2 Samma slugs under `/en/` i första steget
Rekommendationen är att behålla samma URL-slugs under `/en/` som på svenska (t.ex. `/tjanster/tmr-sticks/` → `/en/tjanster/tmr-sticks/`, `/produkter/` → `/en/produkter/`):
- **Fördel:** Språkväxling mellan `sv` och `en` blir 100 % automatisk på alla sidor (bara lägg till eller ta bort `/en` i `pathname`) utan att ni behöver underhålla en manuell mappningstabell för 30+ URL:er.
- **Inte låst för framtiden:** Om ni senare vill ha engelska URL-slugs (t.ex. `/en/services/tmr-sticks/` eller `/en/shop/`) kan ni enkelt lägga till en valfri `ROUTE_ALIASES`-tabell i `src/i18n/config.ts` utan att ändra resten av arkitekturen.

### 3.3 Sidor som berörs och undantag
- **Ingår i `sv` + `en`:**
  - `index.astro`, `foretag.astro`, `vi-koper-kontroller.astro`, `tack.astro`
  - `blog.astro`, `blog/[slug].astro`
  - `produkter/index.astro`, `produkter/[slug].astro`
  - Alla 15 innehållssidor under `src/pages/tjanster/` (`tmr-sticks`, `hdmi-port-byte`, `overhettning`, `konsolrengoring`, `joycon-reparation`, `custom-mods`, `cartridge-batteribyte`, `elektronikreparation`, `ps1-ps2-reparation`, `ps2-reparation`, `xbox-360-hall-effect`, `game-gear`, `gamecube-picoboot`, `skicka-in`, `gratis-reparation`)
  - Redirect-sidor (`butik.astro`, `salj-kontroll.astro`, `tjanster/foretag.astro`) – kan lämnas som svenska legacy-redirects (och ev. ha motsvarande `/en/butik/` om gamla länkar delas, men behövs normalt ej).
- **Undantas:**
  - `/affiliate/` (`src/pages/affiliate.astro`) – behåller sitt egna system.
  - `/tracker/` (`src/pages/tracker.astro`) – internt verktyg (`noindex`).

---

## 4. Automatisk språkdetektering utifrån telefon/dator

### 4.1 Prioritetsordning (kritiskt för bra UX)
Språket ska väljas automatiskt vid första besöket, **men aldrig låsa ute användaren** från att själv byta språk:

1. **Manuellt sparat val (`localStorage.getItem('mkfix_lang')`):**
   - Om användaren tidigare klickat på språkväxlaren (`SV` / `EN`) i menyn har detta alltid högst prioritet.
2. **Enhetens/webbläsarens språkinställningar (`navigator.languages`):**
   - Läser `navigator.languages` (en prioriterad lista från telefonens/datorns OS, t.ex. `['en-US', 'sv-SE']`) med fallback till `[navigator.language]`.
   - Gå igenom listan i prioritetsordning:
     - Hitta det **första** språket som matchar `'sv'` (t.ex. `sv`, `sv-SE`, `sv-FI`) eller `'en'` (t.ex. `en`, `en-US`, `en-GB`).
     - Om `'sv'` kommer först → välj `'sv'`.
     - Om `'en'` kommer först, eller om användaren har ett helt annat språk (t.ex. `da`, `de`, `pl`) utan svenska högre upp → välj `'en'` (engelska som internationell standard).

### 4.2 Hur och när omdirigeringen körs (utan sidflimmer)
Lägg ett litet inline-script (`is:inline`) tidigt inne i `<head>` i `src/layouts/MainLayout.astro` så att eventuell omdirigering sker **innan webbläsaren ritar upp sidan**:

```ts
// Pseudokod för logiken i <head> (MainLayout.astro)
// Körs ENDAST om sidan deltar i i18n (ej /affiliate/ och ej /tracker/)
```

Regler för scriptet:
1. Avbryt direkt om `pathname` börjar med `/affiliate` eller `/tracker` (eller via prop `disableAutoLangRedirect={true}` i `MainLayout`).
2. Avbryt för kända sökmotorbotar (t.ex. kontrollera `navigator.webdriver` eller `/(bot|crawl|spider|slurp|googlebot|bingbot)/i.test(navigator.userAgent)`), så Googlebot alltid kan indexera både `/` (svenska) och `/en/` (engelska) fritt oavsett botens eget språk!
3. Läs `const saved = localStorage.getItem('mkfix_lang')`.
   - Om `saved === 'sv'` eller `saved === 'en'`: använd `saved` som `targetLang`.
   - Annars: räkna ut `targetLang` från `navigator.languages || [navigator.language]`. (Spara **inte** i `localStorage` förrän användaren själv gör ett aktivt val, så att ändrade OS-inställningar slår igenom nästa gång.)
4. Jämför `targetLang` med nuvarande sidas språk (`currentLang`, som skickas från Astro till `<html lang={lang}>`):
   - Om `targetLang === 'en'` och `currentLang === 'sv'` → `window.location.replace('/en' + pathname + search + hash)`.
   - Om `targetLang === 'sv'` och `currentLang === 'en'` → bara om `saved === 'sv'` (eller vid direktlandning på `/en/` med svensk enhet utan sparat val) → `window.location.replace(pathnameWithoutEn + search + hash)`.
5. **Viktig detalj för delade länkar:** Om någon med svensk telefon aktivt klickar på en direktlänk till `/en/...` eller om någon byter språk via språkväxlaren ska växlaren spara `localStorage.setItem('mkfix_lang', newLang)` innan navigering så scriptet inte studsar tillbaka.

### 4.3 Språkväxlare i `Header.astro`
Lägg en kompakt och tydlig växlare i `Header.astro` (bredvid `Malmö | Sverige` på desktop och högst upp/längst ner i mobilmenyn):
- Visar `SV | EN` (med aktivt språk markerat).
- Klick sparar `localStorage.setItem('mkfix_lang', targetLang)` och navigerar till motsvarande URL (`/en/...` eller `/...`).
- **På `/affiliate/`:** Här kan språkväxlaren antingen döljas (eftersom `/affiliate/` har sin egen landsväljare) eller fortsätta styra header/footer/övrig sajt samtidigt som sidans egna landsknappar styr produktlänkarna. Enklast och tydligast för användaren är att **dölja sajt-språkväxlaren på `/affiliate/`** (eller visa en länk tillbaka till startsidan) så man inte har två olika språk-/landsknappar bredvid varandra.

---

## 5. Struktur för översättningsnycklar & data

För att koden ska vara ren, lättläst och flexibel delas översättningar upp i tre lager:

### Lager 1: Hjälpfunktioner (`src/i18n/config.ts`)
- `export type Locale = 'sv' | 'en';`
- `export const DEFAULT_LOCALE: Locale = 'sv';`
- `getLangFromUrl(url: URL): Locale` – returnerar `'en'` om `url.pathname.startsWith('/en/')`, annars `'sv'`.
- `getLocalizedPath(path: string, lang: Locale): string` – säkerställer rätt prefix (`/en/...` eller `/...`) och trailing slash (`/`), samt hanterar hash-länkar som `/#tjanster` → `/en/#tjanster` och `/#boka` → `/en/#boka`.
  - **OBS för `/affiliate/`:** `getLocalizedPath('/affiliate/', lang)` ska **alltid** returnera `'/affiliate/'` (utan `/en/`-prefix), eftersom `/affiliate/` är gemensam för alla språk.
- `getAlternatePath(pathname: string, targetLang: Locale): string` – räknar ut motsvarande URL på andra språket (för `hreflang` och språkväxlaren).

### Lager 2: Översättningsnycklar för UI & sidor (`src/i18n/`)
Istället för en enda enorm JSON-fil delas nycklarna upp modulärt i TypeScript-filer så man får autocomplete och kompileringskoll:

```text
src/
└── i18n/
    ├── config.ts          # Locale-typer, URL-hjälpare, getLangFromUrl
    ├── ui.ts              # Gemensamma nycklar: Header, Footer, knappar, formulär, garantier, ProductPromo
    ├── pages/
    │   ├── home.ts        # Texter för startsidan (index) + FAQ + villkor
    │   ├── shop.ts        # Texter för butik & produktsida (produkter/index, produkter/[slug])
    │   ├── buyback.ts     # Texter för vi-koper-kontroller
    │   ├── b2b.ts         # Texter för foretag
    │   ├── blog.ts        # Texter för blogglistning & BlogLayout
    │   └── services.ts    # Texter för /tjanster/* (kan även delas per tjänst vid behov)
    └── index.ts           # useTranslations(lang) helper
```

Exempel på hur typsäkra nycklar ser ut utan att kännas låsta:

```ts
// src/i18n/ui.ts
export const ui = {
  sv: {
    'nav.services': 'Tjänster',
    'nav.b2b': 'Företag / B2B',
    'nav.blog': 'Blog, Nyheter & Case studies',
    'nav.book': 'Boka Nu',
    'nav.shop': 'Butik',
    'product.inStock': 'I lager',
    'product.fewLeft': 'Få kvar',
    'product.madeToOrder': 'Beställningsvara',
    'product.soldOut': 'Slut i lager',
    'product.currency': 'kr',
    'warranty.sixMonths': '6 månaders garanti',
    // ...
  },
  en: {
    'nav.services': 'Services',
    'nav.b2b': 'Business / B2B',
    'nav.blog': 'Blog, News & Case Studies',
    'nav.book': 'Book Now',
    'nav.shop': 'Shop',
    'product.inStock': 'In stock',
    'product.fewLeft': 'Few left',
    'product.madeToOrder': 'Made to order',
    'product.soldOut': 'Sold out',
    'product.currency': 'SEK',
    'warranty.sixMonths': '6 months warranty',
    // ...
  },
} as const satisfies Record<'sv' | 'en', Record<string, string>>;
```

**Varför `as const satisfies ...` i TypeScript?**
- Om ni lägger till en nyckel i `sv` men glömmer den i `en` får ni ett tydligt felmeddelande i editorn och vid `astro check`, istället för tom text i produktion.
- Samtidigt kan ni enkelt ha hjälpfunktioner för strängar med variabler (t.ex. `t('product.smsTemplate', { title, price })`).

### Lager 3: Datadrivet innehåll (`src/data/`)
Ni använder redan mönstret `i18n?: { en?: ... }` i `src/data/affiliate.ts`. Samma bekväma mönster bör användas för era andra datafiler:

1. **`src/data/products.ts`:**
   - Lägg till ett valfritt fält på `Product`:
     ```ts
     i18n?: {
       en?: {
         title?: string;
         badge?: string;
         condition?: string;
         warranty?: string;
         shortDescription?: string;
         description?: string[];
         features?: string[];
         specs?: ProductSpec[];
       };
     };
     ```
   - Skapa en helper `getLocalizedProduct(product, lang)` som returnerar de engelska fälten när `lang === 'en'` och faller tillbaka på de svenska fälten om något saknas. (Pris i nummer behålls gemensamt, enheten blir `kr` på svenska och `SEK` på engelska.)

2. **`src/data/posts.ts`:**
   - Lägg till `isoDate?: string` (t.ex. `'2026-05-05'`) så sortering inte behöver förlita sig på svenska månadsnamn i `Date.parse`, och formatera visat datum automatiskt med `Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'sv-SE', ...)`.
   - Lägg till valfritt `i18n?: { en?: { title, description, ogTitle, ogDescription, badge, intro, sections } }` + helper `getLocalizedPost(post, lang)`.
   - Om ett äldre blogginlägg inte översatts än kan man visa en liten diskret notis på engelska (*"This case study is currently only available in Swedish"*) eller översätta löpande.

3. **`src/data/buybackPrices.ts`:**
   - Lägg till engelsk översättning för `buybackCategories` (`labelEn` eller `i18n`) samt valfri `notesEn` på `BuybackItem`. Själva modellnamnen (`Sony DualSense Wireless Controller` etc.) är redan internationella.

---

## 6. Uppdatering av layouter, komponenter & sidor

### 6.1 Layouter (`src/layouts/`)
- **`MainLayout.astro`:**
  - Lägg till `lang?: Locale` i `Props` (default `'sv'`) samt `disableAutoLangRedirect?: boolean` (sätts till `true` på `/affiliate/` och `/tack/` efter behov).
  - Sätt `<html lang={lang}>` dynamiskt (istället för hårdkodad `lang="sv"`).
  - Byt ut hårdkodade svenska fallback-texter (`title`, `description`, `keywords`, `ogTitle`, `ogDescription`) till lokaliserade defaults via `lang`.
  - Sätt `<meta property="og:locale" content={lang === 'en' ? 'en_US' : 'sv_SE'}>` och lägg till `<meta property="og:locale:alternate" content={lang === 'en' ? 'sv_SE' : 'en_US'}>`.
  - **Lägg till `hreflang`-taggar i `<head>`** (utom när `noindex` eller `disableHreflang` är satt, som på `/affiliate/`):
    ```html
    <link rel="alternate" hreflang="sv" href={svUrl} />
    <link rel="alternate" hreflang="en" href={enUrl} />
    <link rel="alternate" hreflang="x-default" href={svUrl} />
    ```
  - Lokalisera `defaultSchema` (JSON-LD `ElectronicsRepairShop`) baserat på `lang` (`"Sweden"` vs `"Sverige"` etc.).
  - Inkludera det tidiga språkdetekterings-scriptet i `<head>`.
- **`BlogLayout.astro`:**
  - Ta emot `lang?: Locale` från `frontmatter`/props och skicka vidare till `MainLayout`.
  - Översätt hårdkodade texter (`"| mkFix Blog"`, `"Published:"`, `"Location: Malmö"`, CTA-kortet `"Need help with your device?"` och länken till `getLocalizedPath('/#boka', lang)`).

### 6.2 Delade komponenter (`src/components/`)
- **`Header.astro`:**
  - Ta emot `lang?: Locale` (eller härled via `getLangFromUrl(Astro.url)`).
  - Uppdatera **alla** länkar i navigation och dropdown med `getLocalizedPath(..., lang)` så en engelsk besökare stannar på `/en/...` när hen navigerar mellan tjänster, blogg och butik.
  - Översätt `aria-label`, menytexter, dropdown-alternativ och `Malmö | Sweden` / `Malmö | Sverige`.
  - Lägg in språkväxlaren (`SV | EN`) – dölj den automatiskt om `pathname.startsWith('/affiliate')`.
- **`Footer.astro`:**
  - Ta emot/härled `lang`.
  - Översätt varumärkestext, öppettider, snabblänkar, social-rubrik, direktkontakt och copyright-rad.
  - Använd `getLocalizedPath(..., lang)` för interna länkar (notera att `/affiliate/` alltid förblir `/affiliate/`).
- **`ProductPromo.astro`:**
  - Ta emot `lang?: Locale` (default `'sv'`).
  - Översätt default-props, `"✓ 6 mån garanti"` / `"✓ 6 mo warranty"`, statusbadges, `"kr"` / `"SEK"`, `"Köp / Läs mer →"` / `"Buy / Read more →"`, och produktlänkar via `getLocalizedPath(`/produkter/${p.slug}/`, lang)`.
  - Hämta lokaliserad produktdata via `getLocalizedProduct(p, lang)`.

### 6.3 Vy-komponenter för sidor (`src/views/`)
För att slippa duplicera 25+ `.astro`-sidor flyttas sidornas innehåll till `src/views/`, medan `src/pages/` och `src/pages/en/` bara blir tunna startpunkter:

Exempel:
- `src/views/HomeView.astro` (tar `{ lang }`)
  - Används av `src/pages/index.astro` (`<HomeView lang="sv" />`)
  - Används av `src/pages/en/index.astro` (`<HomeView lang="en" />`)
- `src/views/ShopIndexView.astro` & `src/views/ProductDetailView.astro`
  - Används av `src/pages/produkter/index.astro` & `src/pages/en/produkter/index.astro`
  - Används av `src/pages/produkter/[slug].astro` & `src/pages/en/produkter/[slug].astro`
- Samma princip för `BlogIndexView`, `BlogPostView`, `ForetagView`, `BuybackView`, `TackView` och tjänstesidorna under `src/views/tjanster/`.

---

## 7. Specifika detaljer & fallgropar att lösa i detta projekt

1. **Formulär (`Forminit`) på 5 sidor (`index`, `skicka-in`, `foretag`, `vi-koper-kontroller`, `gratis-reparation`):**
   - Idag redirectar JS efter inskickning hårdkodat till `window.location.href = "/tack"`.
   - Ändra så att redirect-URL skickas in via `data-redirect={getLocalizedPath('/tack/', lang)}` på `<form>` (dvs. `/en/tack/` på engelska sidor).
   - Översätt `"Skickar..."` / `"Sending..."` och felmeddelanden i samma inline-script (t.ex. via `data-sending-text` / `data-error-text` på `<form>`).
   - Telefonnormaliseringen (`+46`-logiken) kan behållas som den är (den stöder redan utländska nummer som börjar med `+` eller `00`).

2. **SMS & E-postbeställning på produktsidor (`produkter/[slug].astro`) & `skicka-in.astro`:**
   - Förifyllda `smsBody`, `mailSubject` och `mailBody` måste genereras utifrån `lang` så en engelsktalande kund inte får en förifylld svensk text i sin SMS-/mejlapp.

3. **Kategorifilter i Butik & Blogg (`data-filter`):**
   - I `src/pages/produkter/index.astro` och `src/pages/blog.astro` matchar JavaScript knapparnas `data-filter` (`"all"`, `"kontroller"`, `"tmr"`, `"retro"`, `"guide"`, `"tips"`) mot kortens `data-category`.
   - **Viktigt:** Översätt endast den synliga knapptexten (t.ex. `"Alla produkter"` → `"All products"`), men **behåll `data-filter`-värdena identiska** så att filtreringslogiken inte går sönder.

4. **Valuta och priser:**
   - Behåll alla priser i svenska kronor (samma belopp), men visa `SEK` istället för `kr` på engelska sidor (t.ex. `599 SEK` istället för `599 kr`) så utländska/engelsktalande kunder i Sverige direkt förstår valutan.

5. **SEO & Sitemap (`public/sitemap.xml` och `public/robots.txt`):**
   - Idag ligger en handskriven `public/sitemap.xml`. När antalet sidor fördubblas (inkl. `/en/` och alla dynamiska produkter/bloggposter) blir en manuell sitemap lätt utdaterad.
   - **Rekommendation:** Installera `@astrojs/sitemap` och ta bort den statiska `public/sitemap.xml`. `@astrojs/sitemap` genererar automatiskt `sitemap-index.xml` med `i18n`-stöd (`xhtml:link rel="alternate" hreflang=...`), och man kan enkelt filtrera bort `/tack/`, `/en/tack/` och `/tracker/`.
   - Uppdatera `public/robots.txt` med `Disallow: /en/tack`.

6. **Affiliate-sidan (`src/pages/affiliate.astro`):**
   - `affiliate.astro` använder `localStorage`-nyckeln för land (`mkfix_affiliate_country` eller liknande). Vår globala språknyckel ska heta något tydligt åtskilt, t.ex. `mkfix_lang`, så de aldrig krockar.
   - `MainLayout` på `affiliate.astro` ska få `disableAutoLangRedirect={true}` och inga `hreflang`-taggar till `/en/affiliate/`.

---

## 8. Steg-för-steg-plan för genomförande

För att hålla projektet byggbart och testbart genom hela arbetet rekommenderas följande faser:

### Fas 1: Grundinfrastruktur (Konfig, i18n-kärna & Layouter)
1. Lägg till `i18n`-blocket i `astro.config.mjs`.
2. Skapa `src/i18n/config.ts`, `src/i18n/ui.ts` och `src/i18n/index.ts`.
3. Uppdatera `src/layouts/MainLayout.astro` med `lang`-prop, `hreflang`, `og:locale`, lokaliserad JSON-LD samt det tidiga auto-detekteringsscriptet i `<head>`.
4. Uppdatera `src/components/Header.astro` (lokaliserade länkar + språkväxlare `SV | EN`) och `src/components/Footer.astro`.
5. Uppdatera `src/pages/affiliate.astro` (och `tracker.astro`) så de sätter `disableAutoLangRedirect={true}` och inte får `/en/`-redirect.
6. *Kontrollpunkt:* Kör `npm run build` och verifiera att befintliga svenska sidor fungerar exakt som innan.

### Fas 2: Startsida, Tacksida & Kärnkomponenter
1. Uppdatera `src/components/ProductPromo.astro` för `lang`-stöd.
2. Skapa `src/i18n/pages/home.ts` och bryt ut startsidan till `src/views/HomeView.astro`.
3. Skapa `src/pages/en/index.astro` samt uppdatera `src/pages/index.astro`.
4. Gör motsvarande för `TackView.astro` (`src/pages/tack.astro` + `src/pages/en/tack.astro`).
5. Uppdatera `Forminit`-scriptet på startsidan för lokaliserad redirect (`/en/tack/`) och statusmeddelanden.
6. *Kontrollpunkt:* Testa startsidan på både `/` och `/en/`, testa språkväxlaren och verifiera auto-detektering med engelsk vs svensk webbläsarinställning.

### Fas 3: Butik, Produkter & Buyback
1. Lägg till `i18n`-stöd och `getLocalizedProduct()` i `src/data/products.ts` och översätt produkttexter (börja med aktiva produkter i lager, med svensk fallback för övriga).
2. Bryt ut `src/views/ShopIndexView.astro` och `src/views/ProductDetailView.astro` med nycklar i `src/i18n/pages/shop.ts`.
3. Skapa `src/pages/en/produkter/index.astro` och `src/pages/en/produkter/[slug].astro`.
4. Uppdatera `src/data/buybackPrices.ts` och bryt ut `BuybackView.astro` (`src/pages/vi-koper-kontroller.astro` + `src/pages/en/vi-koper-kontroller.astro`) och `ForetagView.astro` (`src/pages/foretag.astro` + `src/pages/en/foretag.astro`).

### Fas 4: Tjänstesidor (`src/pages/tjanster/`)
1. Skapa översättningsfiler och vy-komponenter för de 15 tjänstesidorna (börja med de viktigaste: `tmr-sticks`, `hdmi-port-byte`, `overhettning`, `skicka-in`, `joycon-reparation`, `konsolrengoring`, sedan övriga).
2. Skapa motsvarande tunna wrapper-sidor under `src/pages/en/tjanster/*.astro`.
3. Verifiera att `skicka-in` och `gratis-reparation` skickar formulär till `/en/tack/` när man är på `/en/`.

### Fas 5: Blogg & Case Studies
1. Uppdatera `src/data/posts.ts` med `isoDate`, `i18n`-stöd och `getLocalizedPost()`.
2. Uppdatera `src/layouts/BlogLayout.astro` för `lang`.
3. Bryt ut `BlogIndexView.astro` och `BlogPostView.astro` och skapa `src/pages/en/blog.astro` och `src/pages/en/blog/[slug].astro`.

### Fas 6: SEO, Sitemap & Slutverifiering
1. Byt till `@astrojs/sitemap` (eller uppdatera `public/sitemap.xml`) och uppdatera `public/robots.txt`.
2. Ta bort oanvänd `src/layouts/Layout.astro` om den inte längre behövs.
3. Kör full verifiering enligt checklistan nedan.

---

## 9. Verifiering & testplan efter implementation

- **Byggtest:** `npm run build` och `npx astro check` ska gå igenom utan TypeScript- eller länkfel.
- **Auto-detektering (mobil/desktop-simulering):**
  - Rensa `localStorage`, ändra språk i webbläsaren/DevTools till `en-US` → besök `https://mkfix.se/` → ska omdirigera till `/en/` utan synligt flimmer.
  - Ändra språk till `sv-SE` → besök `/` → stannar på `/`.
  - Testa blandad lista `['en-GB', 'sv-SE']` → väljer `/en/`. Testa `['sv-SE', 'en-US']` → väljer `/`. Testa `['de-DE']` → väljer `/en/`.
- **Manuellt val:**
  - Klicka på `SV` i headern på `/en/produkter/` → ska spara `mkfix_lang = 'sv'` i `localStorage`, gå till `/produkter/`, och inte omdirigera tillbaka till `/en/` vid omladdning.
- **Undantagstest:**
  - Öppna `/affiliate/` med `en-US` inställt i webbläsaren → ska **inte** omdirigera till `/en/affiliate/`, och sidans egen land-modal ska fungera precis som tidigare.
  - Öppna `/tracker/` → ska inte omdirigeras.
- **Formulär & Beställning:**
  - Kontrollera att bokningsformulär på `/en/` och `/en/tjanster/skicka-in/` visar engelska meddelanden och redirectar till `/en/tack/`.
  - Kontrollera att SMS/mailto-länkar på `/en/produkter/[slug]/` har engelsk text och att priserna visar `SEK`.
- **SEO-kontroll:**
  - Inspektera HTML i `dist/index.html` och `dist/en/index.html` så att `<html lang="sv">` / `<html lang="en">`, `canonical`, `hreflang` och JSON-LD stämmer.
