// src/i18n/pages/services/hdmi.ts
import type { Locale } from '../../config';

export interface HdmiContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    serviceName: string;
    serviceDesc: string;
    countryName: string;
  };
  faqSchema: {
    question: string;
    answer: string;
  }[];
  hero: {
    trustBadge: string;
    trustText: string;
    titleHtml: string;
    leadHtml: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  prices: {
    title: string;
    subtitle: string;
    cards: {
      popularTag?: string;
      tag?: string;
      tagClass?: string;
      borderAccent?: boolean;
      title: string;
      models: string;
      points: string[];
      price: string;
      unit: string;
    }[];
  };
  combo: {
    tag: string;
    title: string;
    descHtml: string;
    oldPrice: string;
    comboPrice: string;
    btnText: string;
  };
  symptoms: {
    title: string;
    items: { icon: string; title: string; desc: string }[];
  };
  process: {
    title: string;
    subtitle: string;
    steps: { step: string; desc: string }[];
  };
  promo: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
  faqSection: {
    title: string;
    items: { q: string; aHtml: string }[];
  };
  bottomCta: {
    title: string;
    desc: string;
    bookBtn: string;
    callBtn: string;
  };
}

const contentSv: HdmiContent = {
  meta: {
    title: 'HDMI-port Byte Spelkonsol Malmö | PS5, PS4, Xbox Series & One | mkFix',
    description: 'Trasig HDMI-port eller svart skärm? Vi byter HDMI-port på PlayStation 5, PS4, Xbox Series X/S, Xbox One med mikrolödning i Malmö. Fast pris 1 199 kr & 6 mån garanti.',
    keywords: 'byta hdmi port ps5 malmö, hdmi reparation xbox series x, trasig hdmi playstation 4, laga hdmi port konsol, ingen signal ps5, ps5 vit lampa ingen bild, ps4 hdmi port byte pris, xbox one hdmi rep, mikrolödning hdmi malmö, mkfix',
    ogTitle: 'HDMI-port Byte Spelkonsol i Malmö (PS5, PS4, Xbox) | mkFix',
    ogDescription: 'Svart skärm eller böjda stift? Vi mikrolöder dit en ny original HDMI-port på din konsol. Fast pris 1 199 kr & 6 mån garanti.',
    serviceName: 'HDMI-port Byte Spelkonsoler (PS5, PS4, Xbox Series, Xbox One) Malmö',
    serviceDesc: 'Professionellt byte av trasiga HDMI-portar på PlayStation 5, PlayStation 4, Xbox Series X/S, Xbox One och retrokonsoler med mikrolödning i Malmö. 6 månaders funktionsgaranti.',
    countryName: 'Sverige',
  },
  faqSchema: [
    {
      question: 'Vad kostar det att byta HDMI-port på min konsol?',
      answer: 'Ett HDMI-port byte kostar 1 199 kr för PlayStation 5, PlayStation 4, Xbox Series X/S samt Xbox One. För äldre konsoler som PS3 kostar det 999 kr, Xbox 360 / Wii U 899 kr, och för Nintendo Switch Dock 499 kr. Alla priser är fasta inklusive arbete, reservdel och 6 månaders garanti.',
    },
    {
      question: 'Hur lång tid tar ett HDMI-port byte?',
      answer: 'Vi utför normalt HDMI-bytet inom 24 till 48 timmar efter att konsolen lämnats in i vår verkstad i Malmö. Skickar du in konsolen via PostNord returnerar vi den oftast 1-2 vardagar efter mottagandet.',
    },
    {
      question: 'Konsolen tappades i golvet med kabeln i – kan den fortfarande lagas?',
      answer: 'Ja, absolut. När en konsol tappas eller kabeln rycks loss slits ibland kretskortets kopparbanor (lödpads) av. Vi är experter på mikrolödning och kan reparera och återskapa brutna ledningsbanor (trace repair / jumpers) så att signalen återställs helt.',
    },
    {
      question: 'Hur vet jag om det är HDMI-porten eller TV:n/kabeln som är trasig?',
      answer: 'Börja med att prova en annan HDMI-kabel och en annan ingång på TV:n. Lyser konsolens statuslampa som vanligt (t.ex. vit lampa på PS5 och PS4) men skärmen visar \'Ingen signal\', eller ser du böjda/saknade guldstift när du lyser in i porten, är det nästan garanterat HDMI-porten som behöver bytas.',
    },
    {
      question: 'Kan jag skicka in konsolen om jag inte bor i Malmö?',
      answer: 'Ja! Vi tar emot konsoler och kontroller via PostNord från hela Sverige varje vecka. Du packar konsolen väl och skickar in den spårbart, vi lagar den och skickar tillbaka den väl emballerad.',
    },
    {
      question: 'Ingår garanti på reparationen?',
      answer: 'Självklart. Vi lämnar alltid 6 månaders full funktionsgaranti på såväl den nya HDMI-porten som själva lödarbetet.',
    },
  ],
  hero: {
    trustBadge: '⚡ MIKROLÖDNING I MALMÖ',
    trustText: 'Fasta priser • 6 mån garanti • Skicka eller lämna in',
    titleHtml: 'HDMI-port Byte för <span>Spelkonsoler</span> i Malmö',
    leadHtml: 'Möts du av <strong>"Ingen signal"</strong> på TV:n, flimrar bilden eller är guldstiften inuti HDMI-uttaget böjda eller avbrutna? Hos <strong>mkFix i Malmö</strong> utför vi professionellt byte av HDMI-portar på alla moderna konsoler och retroenheter. Vi mikrolöder dit en helt ny originalport med <strong>förstärkta fästpunkter</strong> så att du återfår kristallklar 4K-bild och surroundljud!',
    ctaPrimary: 'BOKA HDMI-BYTE NU',
    ctaSecondary: 'SKICKA IN VIA POSTNORD →',
  },
  prices: {
    title: 'Fasta Priser för HDMI-byte',
    subtitle: 'Inga dolda kostnader. I priset ingår komplett demontering, avlödning, mikrolödning av ny förstärkt port, kretskortskontroll och 6 månaders funktionsgaranti.',
    cards: [
      {
        popularTag: 'VANLIGAST',
        tag: 'HDMI 2.1 (4K @ 120Hz)',
        tagClass: 'service-tag new-tag',
        borderAccent: true,
        title: 'PlayStation 5 (PS5)',
        models: 'Gäller alla modeller: PS5 med skivläsare, PS5 Digital Edition, PS5 Slim och PS5 Pro.',
        points: [
          '✓ Original HDMI 2.1-kontakt',
          '✓ Höghastighets- och HDR-certifierad',
          '✓ Förstärkta chassiben för extra tålighet',
          '✓ 6 månaders full funktionsgaranti',
        ],
        price: '1 199',
        unit: 'kr',
      },
      {
        tag: 'HDMI 2.1 (4K @ 120Hz)',
        tagClass: 'service-tag new-tag',
        borderAccent: true,
        title: 'Xbox Series X & Series S',
        models: 'Gäller både flaggskeppet Series X och kompakta Series S.',
        points: [
          '✓ Originalkontakt med perfekt passform',
          '✓ Testad med 4K/120Hz och VRR',
          '✓ Genomgång av ESD-dioder och filter',
          '✓ 6 månaders full funktionsgaranti',
        ],
        price: '1 199',
        unit: 'kr',
      },
      {
        tag: 'Snabb service',
        tagClass: 'service-tag time',
        title: 'PlayStation 4 (PS4)',
        models: 'Gäller PS4 Original (Fat), PS4 Slim samt PS4 Pro.',
        points: [
          '✓ Helt ny förstärkt HDMI-port',
          '✓ Åtgärdar klassisk "White Light of Death"',
          '✓ Fullständig rengöring av kontaktpunkter',
          '✓ 6 månaders full funktionsgaranti',
        ],
        price: '1 199',
        unit: 'kr',
      },
      {
        tag: 'Snabb service',
        tagClass: 'service-tag time',
        title: 'Xbox One (Alla modeller)',
        models: 'Gäller Xbox One Standard, Xbox One S och Xbox One X.',
        points: [
          '✓ Ny "HDMI OUT"-port monterad',
          '✓ Rejäl förankring mot chassit',
          '✓ Full bild- och ljudkontroll',
          '✓ 6 månaders full funktionsgaranti',
        ],
        price: '1 199',
        unit: 'kr',
      },
      {
        tag: 'Retro HDMI',
        tagClass: 'service-tag bundle-tag',
        title: 'PlayStation 3 (PS3)',
        models: 'Gäller PS3 Fat, PS3 Slim och PS3 Super Slim.',
        points: [
          '✓ Ny HDMI-kontakt för skarp digital bild',
          '✓ Skonsam lödning på äldre moderkort',
          '✓ 6 månaders full funktionsgaranti',
        ],
        price: '999',
        unit: 'kr',
      },
      {
        tag: 'Retro HDMI',
        tagClass: 'service-tag bundle-tag',
        title: 'Xbox 360 (HDMI-modeller)',
        models: 'Gäller Xbox 360 Fat (med HDMI), Xbox 360 S och 360 E.',
        points: [
          '✓ Ersätter trasig eller glappande port',
          '✓ Noggrann uppmätning av videosignaler',
          '✓ 6 månaders full funktionsgaranti',
        ],
        price: '899',
        unit: 'kr',
      },
      {
        tag: 'Nintendo',
        tagClass: 'service-tag bundle-tag',
        title: 'Nintendo Wii U',
        models: 'Få tillbaka full 1080p HDMI-utmatning till TV:n från din Wii U-konsol.',
        points: [
          '✓ Ny originalpassande HDMI-kontakt',
          '✓ Testad mot bild och gamepad-synk',
          '✓ 6 månaders full funktionsgaranti',
        ],
        price: '899',
        unit: 'kr',
      },
      {
        tag: 'Switch Dock',
        tagClass: 'service-tag bundle-tag',
        title: 'Nintendo Switch Dock',
        models: 'HDMI-porten på originaldockningsstationen eller OLED-dockan.',
        points: [
          '✓ Ny HDMI-port på dock-kretskortet',
          '✓ (Tips: Switch konsol USB-C byte: 799 kr)',
          '✓ 6 månaders full funktionsgaranti',
        ],
        price: '499',
        unit: 'kr',
      },
    ],
  },
  combo: {
    tag: '🔥 REKOMMENDERAD KOMBO',
    title: 'Spara upp till 350 kr: Lägg till Konsolrengöring & Kylpastabyte!',
    descHtml: 'När vi byter HDMI-porten måste moderkortet ändå lyftas ur. Passa på att ge konsolen en fullständig invändig djuprengöring med tryckluft, rengöring av fläktar och byte till färsk premium kylpasta (eller Liquid Metal på PS5) för endast <strong>299 kr</strong> (Ord. pris 499–649 kr!).',
    oldPrice: 'Ord. 649 kr',
    comboPrice: '+299 kr',
    btnText: 'VÄLJ MED PAKETRABATT',
  },
  symptoms: {
    title: 'Vanliga tecken på att din HDMI-port behöver bytas',
    items: [
      {
        icon: '📺',
        title: '"Ingen signal" / Svart skärm',
        desc: 'Konsolen startar som den ska och visar fast vit lampa (PS5 / PS4), men din TV eller skärm upptäcker ingen som helst signal.',
      },
      {
        icon: '🔍',
        title: 'Böjda eller intryckta stift',
        desc: 'Lyser du in i porten ser du att guldstiften är skeva, korsade eller tillbakapressade. Försök inte böja tillbaka dem med nål – det orsakar ofta kortslutning mot moderkortet!',
      },
      {
        icon: '🔌',
        title: 'Glappande eller känslig kabel',
        desc: 'Bilden försvinner eller blinkar svart så fort du rör vid sladden, eller så fungerar bilden bara om du håller kabeln i en viss onaturlig vinkel.',
      },
      {
        icon: '❄️',
        title: '"Snö", färgfel & låg upplösning',
        desc: 'Skärmen blinkar, visar vita prickar (artefakter/snö) eller låser sig till suddiga 480p/720p på grund av att datalinjerna (TMDS / FRL) inte får kontakt.',
      },
      {
        icon: '💥',
        title: 'Fallskada eller ryckt kabel',
        desc: 'Konsolen har fallit från tv-bänken med kabeln i, eller kabeln har ryckts ur i vinkel så att fästena inuti porten brutits av.',
      },
      {
        icon: '🛡️',
        title: 'Brutna banor? Vi lagar dem!',
        desc: 'Har tidigare försök eller ett hårt ryck slitit bort kretskortets kopparpads? Med mikrolödning drar vi mikroledare (jumpers) och bygger upp banorna igen.',
      },
    ],
  },
  process: {
    title: 'Hur går ett HDMI-byte till hos mkFix?',
    subtitle: 'Att byta HDMI-port på en modern konsol är ett avancerat mikrolödningsarbete som kräver rätt utrustning, mikroskop och stor vana vid temperaturreglering på flerskiktskretskort.',
    steps: [
      {
        step: '01. Säker demontering',
        desc: 'Konsolen plockas isär metodiskt ner till moderkortet med rätt verktyg. Inga repor, inga brutna clips och varsam hantering av känsliga fläktar och kylpasta.',
      },
      {
        step: '02. Skonsam avlödning',
        desc: 'Med temperaturkontrollerad förvärmare och professionell varmluftsstation avlägsnas den trasiga porten skonsamt utan att kretskortet överhettas eller att pads slits av.',
      },
      {
        step: '03. Rengöring & Mätning',
        desc: 'Alla lödpunkter rensas och prepareras med fluss och färskt lod. Vi mäter filter (chokes) och ESD-dioder med multimeter för att säkerställa att inga kringkomponenter är brända.',
      },
      {
        step: '04. Precisionslödning',
        desc: 'En splitterny originalport monteras. Samtliga 19–21 stift mikrolöds ett och ett under mikroskop och chassibenens fästen förstärks rikligt för maximal fysisk styrka.',
      },
      {
        step: '05. Hårdvarutest & 4K',
        desc: 'Innan montering verifieras alla stift med HDMI-testare. Därefter testkörs konsolen i 4K/120Hz HDR och ljudutmatning provspelas så att allt levererar felfritt.',
      },
      {
        step: '06. 6 månaders garanti',
        desc: 'Konsolen lämnas eller skickas tillbaka rengjord och redo för spelande med 6 månaders full garanti på utfört arbete och komponenter.',
      },
    ],
  },
  promo: {
    badge: '🎮 TILL DIN NYLAGADE KONSOL',
    title: 'Passa på: Komplettera med en driftfri TMR-kontroll',
    subtitle: 'När konsolen levererar knivskarp bild på TV:n igen – se till att du har en handkontroll som matchar! Vi har färdigbyggda kontroller för PS5 och Xbox med magnetiska TMR-sensorer i butiken.',
    ctaText: 'KÖP VÅRA MODIFIERADE KONTROLLER HÄR →',
  },
  faqSection: {
    title: 'Vanliga frågor om HDMI-byte',
    items: [
      {
        q: 'Vad kostar det att byta HDMI-port på min konsol?',
        aHtml: 'Priset är <strong>1 199 kr</strong> för PlayStation 5, PlayStation 4, Xbox Series X/S samt Xbox One. För PlayStation 3 kostar det 999 kr, Xbox 360 / Nintendo Wii U 899 kr, och Nintendo Switch Dock 499 kr. Priserna är fasta inklusive arbete, reservdel och 6 månaders garanti.',
      },
      {
        q: 'Hur snabbt är reparationen klar?',
        aHtml: 'Normalt är konsolen klar inom <strong>24 till 48 timmar</strong> efter att den lämnats in i vår verkstad i Malmö. Skickar du in med posten skickas den i regel i retur inom 1–2 vardagar efter att vi mottagit paketet.',
      },
      {
        q: 'Konsolen tappades och kopparbanorna på moderkortet slets bort – går det att rädda?',
        aHtml: 'Ja! Vi är specialister på kretskortsreparation och mikrolödning. Med mikroskop och isolerad koppartråd bygger vi upp de avslitna banorna (pad repair / trace jumping). Vid omfattande skador informerar vi alltid innan om eventuellt mindre tillägg krävs.',
      },
      {
        q: 'Kan jag skicka in konsolen via PostNord från annan ort?',
        aHtml: 'Självklart! Kunder från hela Sverige skickar in konsoler till oss varje vecka. Välj spårbart paket (t.ex. PostNord Skicka Lätt eller Paket), packa väl med bubbelplast och skicka. Läs mer på vår sida för att <a href="{mailinLink}" style="color: var(--accent); font-weight: 600;">skicka in konsolen här</a>.',
      },
      {
        q: 'Förlorar jag mina sparfiler eller konton vid HDMI-bytet?',
        aHtml: 'Nej, absolut inte! Hårddisken och konsolens interna SSD berörs inte under reparationen. Alla dina sparfiler, installerade spel och konton finns kvar precis som innan.',
      },
    ],
  },
  bottomCta: {
    title: 'Redo att få bild på TV:n igen?',
    desc: 'Fyll i vårt smidiga bokningsformulär så återkommer vi snabbt med bekräftelse och tidsförslag eller inlämningsdetaljer.',
    bookBtn: 'BOKA REPARATION HÄR',
    callBtn: '📞 RING 079-032 06 05',
  },
};

const contentEn: HdmiContent = {
  meta: {
    title: 'Console HDMI Port Replacement Malmö | PS5, PS4, Xbox Series & One | mkFix',
    description: 'Broken HDMI port or black screen? We replace HDMI ports on PlayStation 5, PS4, Xbox Series X/S, and Xbox One using precision microsoldering in Malmö. Fixed price 1,199 SEK & 6 mo warranty.',
    keywords: 'replace hdmi port ps5 malmo, hdmi repair xbox series x, broken hdmi playstation 4, console hdmi port repair, no signal ps5, ps5 white light no picture, ps4 hdmi port price, xbox one hdmi repair, microsoldering hdmi malmo, mkfix',
    ogTitle: 'Console HDMI Port Replacement in Malmö (PS5, PS4, Xbox) | mkFix',
    ogDescription: 'Black screen or bent pins? We microsolder a brand-new original HDMI port onto your console. Fixed price 1,199 SEK & 6-month warranty.',
    serviceName: 'Console HDMI Port Replacement (PS5, PS4, Xbox Series, Xbox One) Malmö',
    serviceDesc: 'Professional replacement of broken HDMI ports on PlayStation 5, PlayStation 4, Xbox Series X/S, Xbox One and retro consoles using precision microsoldering in Malmö. 6-month warranty.',
    countryName: 'Sweden',
  },
  faqSchema: [
    {
      question: 'How much does it cost to replace an HDMI port on my console?',
      answer: 'An HDMI port replacement is 1,199 SEK for PlayStation 5, PlayStation 4, Xbox Series X/S, and Xbox One. For older consoles like PS3 it is 999 SEK, Xbox 360 / Wii U 899 SEK, and Nintendo Switch Dock 499 SEK. All prices are fixed including labor, brand-new replacement port, and a 6-month warranty.',
    },
    {
      question: 'How long does an HDMI port replacement take?',
      answer: 'We typically complete the HDMI port replacement within 24 to 48 hours after receiving the console at our workshop in Malmö. If sent via PostNord, we normally return it 1-2 business days after arrival.',
    },
    {
      question: 'The console was dropped with the cable plugged in – can it still be fixed?',
      answer: 'Yes, absolutely. Dropping a console or violently yanking a cable often tears copper solder pads from the circuit board. We are microsoldering specialists and can rebuild broken traces using micro-jumpers to fully restore the video signal.',
    },
    {
      question: 'How can I tell if it is the HDMI port or the TV/cable that is broken?',
      answer: 'First, test with a different HDMI cable on another input on your TV. If the console turns on normally (e.g. steady white light on PS5 and PS4) but the screen says \'No Signal\', or if you see bent or missing gold pins inside the socket, the HDMI port almost certainly needs replacement.',
    },
    {
      question: 'Can I mail in the console if I do not live in Malmö?',
      answer: 'Yes! We receive consoles and controllers via PostNord from all over Sweden every week. Pack your console securely with bubble wrap, ship it with tracking, and we will repair and safely return it to you.',
    },
    {
      question: 'Does the repair include a warranty?',
      answer: 'Of course. We always provide a full 6-month warranty covering both the replacement HDMI port and all soldering work.',
    },
  ],
  hero: {
    trustBadge: '⚡ MICROSOLDERING IN MALMÖ',
    trustText: 'Fixed rates • 6-month warranty • Drop off or mail in',
    titleHtml: 'HDMI Port Replacement for <span>Game Consoles</span> in Malmö',
    leadHtml: 'Are you getting a <strong>"No Signal"</strong> error on your TV, intermittent screen flickering, or bent/broken gold pins inside the HDMI socket? At <strong>mkFix in Malmö</strong>, we carry out professional HDMI port replacements across all modern and retro consoles. We microsolder a brand-new original port with <strong>reinforced ground anchors</strong>, restoring pristine 4K video and multichannel audio!',
    ctaPrimary: 'BOOK HDMI REPAIR NOW',
    ctaSecondary: 'MAIL IN VIA POSTNORD →',
  },
  prices: {
    title: 'Fixed Prices for HDMI Replacement',
    subtitle: 'No hidden fees. Every price includes complete chassis disassembly, desoldering, microsoldering of a reinforced port, circuit testing, and a 6-month warranty.',
    cards: [
      {
        popularTag: 'MOST POPULAR',
        tag: 'HDMI 2.1 (4K @ 120Hz)',
        tagClass: 'service-tag new-tag',
        borderAccent: true,
        title: 'PlayStation 5 (PS5)',
        models: 'Covers all models: PS5 Disc, PS5 Digital, PS5 Slim, and PS5 Pro.',
        points: [
          '✓ Genuine OEM HDMI 2.1 connector',
          '✓ High-speed & HDR certified',
          '✓ Reinforced chassis legs for extra endurance',
          '✓ Full 6-month performance warranty',
        ],
        price: '1 199',
        unit: 'SEK',
      },
      {
        tag: 'HDMI 2.1 (4K @ 120Hz)',
        tagClass: 'service-tag new-tag',
        borderAccent: true,
        title: 'Xbox Series X & Series S',
        models: 'Covers both the flagship Series X and compact Series S.',
        points: [
          '✓ Factory fit OEM connector',
          '✓ Fully tested with 4K/120Hz and VRR',
          '✓ ESD diode and choke filter check',
          '✓ Full 6-month performance warranty',
        ],
        price: '1 199',
        unit: 'SEK',
      },
      {
        tag: 'Fast turnaround',
        tagClass: 'service-tag time',
        title: 'PlayStation 4 (PS4)',
        models: 'Covers PS4 Original (Fat), PS4 Slim, and PS4 Pro.',
        points: [
          '✓ Brand-new reinforced HDMI socket',
          '✓ Resolves classic "White Light of Death"',
          '✓ Deep cleaning of contact solder pads',
          '✓ Full 6-month performance warranty',
        ],
        price: '1 199',
        unit: 'SEK',
      },
      {
        tag: 'Fast turnaround',
        tagClass: 'service-tag time',
        title: 'Xbox One (All models)',
        models: 'Covers Xbox One Standard, Xbox One S, and Xbox One X.',
        points: [
          '✓ New "HDMI OUT" port installed',
          '✓ Heavy-duty solder anchoring to PCB',
          '✓ Full audio and video validation',
          '✓ Full 6-month performance warranty',
        ],
        price: '1 199',
        unit: 'SEK',
      },
      {
        tag: 'Retro HDMI',
        tagClass: 'service-tag bundle-tag',
        title: 'PlayStation 3 (PS3)',
        models: 'Covers PS3 Fat, PS3 Slim, and PS3 Super Slim.',
        points: [
          '✓ New HDMI socket for crisp digital picture',
          '✓ Gentle thermal profile on aged PCBs',
          '✓ Full 6-month performance warranty',
        ],
        price: '999',
        unit: 'SEK',
      },
      {
        tag: 'Retro HDMI',
        tagClass: 'service-tag bundle-tag',
        title: 'Xbox 360 (HDMI models)',
        models: 'Covers Xbox 360 Fat (with HDMI), Xbox 360 S, and 360 E.',
        points: [
          '✓ Replaces loose or physically damaged socket',
          '✓ Accurate video signal measurement',
          '✓ Full 6-month performance warranty',
        ],
        price: '899',
        unit: 'SEK',
      },
      {
        tag: 'Nintendo',
        tagClass: 'service-tag bundle-tag',
        title: 'Nintendo Wii U',
        models: 'Restores full 1080p HDMI output to your TV from the Wii U console.',
        points: [
          '✓ Direct-fit replacement HDMI connector',
          '✓ Verified with display and GamePad sync',
          '✓ Full 6-month performance warranty',
        ],
        price: '899',
        unit: 'SEK',
      },
      {
        tag: 'Switch Dock',
        tagClass: 'service-tag bundle-tag',
        title: 'Nintendo Switch Dock',
        models: 'HDMI socket on original or OLED docking stations.',
        points: [
          '✓ Brand-new HDMI port on the dock circuit board',
          '✓ (Tip: Switch console USB-C replacement: 799 SEK)',
          '✓ Full 6-month performance warranty',
        ],
        price: '499',
        unit: 'SEK',
      },
    ],
  },
  combo: {
    tag: '🔥 RECOMMENDED BUNDLE',
    title: 'Save up to 350 SEK: Add Console Cleaning & Thermal Paste Service!',
    descHtml: 'Replacing the HDMI port requires removing the motherboard anyway. Take the opportunity to treat your console to a full internal deep cleaning, fan de-dusting, and fresh premium thermal paste (or Liquid Metal on PS5) for just <strong>299 SEK</strong> (Regular 499–649 SEK!).',
    oldPrice: 'Reg. 649 SEK',
    comboPrice: '+299 SEK',
    btnText: 'CHOOSE WITH BUNDLE DISCOUNT',
  },
  symptoms: {
    title: 'Common Signs Your HDMI Port Needs Replacement',
    items: [
      {
        icon: '📺',
        title: '"No Signal" / Black Screen',
        desc: 'The console boots normally with a steady white light (PS5 / PS4), but your TV or monitor detects zero incoming signal.',
      },
      {
        icon: '🔍',
        title: 'Bent or Receded Pins',
        desc: 'Shining a light into the socket reveals bent, crossed, or pushed-in gold pins. Never try bending them with a needle – that frequently shorts power rails to the board!',
      },
      {
        icon: '🔌',
        title: 'Flickering or Loose Cable Connection',
        desc: 'The display drops out or blinks black whenever the cable is touched, or only displays picture if held at an unnatural angle.',
      },
      {
        icon: '❄️',
        title: '"Snow", Artifacts & Resolution Drops',
        desc: 'The display flashes white sparkles/snow or gets locked to fuzzy 480p/720p because high-speed differential data lines (TMDS / FRL) fail to connect.',
      },
      {
        icon: '💥',
        title: 'Drop Damage or Yanked Cord',
        desc: 'The console took a tumble with the cable plugged in, or the cable was yanked sideways, snapping internal structural tabs.',
      },
      {
        icon: '🛡️',
        title: 'Torn Copper Pads? We Fix Them!',
        desc: 'Did a past attempt or forceful pull tear solder pads right off the PCB? With microsoldering, we run insulated micro-jumpers to rebuild every trace.',
      },
    ],
  },
  process: {
    title: 'How an HDMI Replacement is Performed at mkFix',
    subtitle: 'Replacing an HDMI port on a modern multi-layer console PCB is delicate microsurgery requiring specialized hot-air stations, preheaters, and high-power stereo microscopes.',
    steps: [
      {
        step: '01. Safe Disassembly',
        desc: 'The console is carefully stripped down to the motherboard with precision tools. No scratched housings, no broken clips, and cautious handling of cooling assemblies.',
      },
      {
        step: '02. Gentle Desoldering',
        desc: 'Using a temperature-controlled preheater and high-volume hot air station, the damaged port is lifted cleanly without scorching the substrate or lifting pads.',
      },
      {
        step: '03. Pad Cleaning & Diagnostics',
        desc: 'Every pad is cleaned with flux and fresh leaded solder. We measure ESD protection diodes and inline EMI filters with a multimeter to verify no subcomponents are blown.',
      },
      {
        step: '04. Precision Microsoldering',
        desc: 'A pristine original port is seated. All 19–21 pins are soldered individually under microscope inspection, with generous solder fillets on the ground tabs for maximum bond strength.',
      },
      {
        step: '05. Pin Testing & 4K Validation',
        desc: 'Before reassembly, all pins are tested with an HDMI breakout board. The console is then stressed at 4K/120Hz HDR with full audio to ensure seamless output.',
      },
      {
        step: '06. 6-Month Warranty',
        desc: 'The console is returned clean, fully tested, and ready for countless hours of gaming with a solid 6-month warranty on parts and labor.',
      },
    ],
  },
  promo: {
    badge: '🎮 FOR YOUR FRESHLY FIXED CONSOLE',
    title: 'Treat Yourself: Add a Drift-Free TMR Controller',
    subtitle: 'Now that your console delivers crisp 4K picture again, make sure your controller holds up! We have custom PS5 & Xbox controllers upgraded with magnetic TMR sticks in stock.',
    ctaText: 'SHOP MODDED CONTROLLERS HERE →',
  },
  faqSection: {
    title: 'Frequently Asked Questions About HDMI Repair',
    items: [
      {
        q: 'What does it cost to replace an HDMI port on my console?',
        aHtml: 'The cost is <strong>1,199 SEK</strong> for PlayStation 5, PlayStation 4, Xbox Series X/S, and Xbox One. For PlayStation 3 it is 999 SEK, Xbox 360 / Nintendo Wii U 899 SEK, and Nintendo Switch Dock 499 SEK. All prices are fixed including parts, labor, and a 6-month warranty.',
      },
      {
        q: 'How fast is the turnaround?',
        aHtml: 'Typically within <strong>24 to 48 hours</strong> after drop-off at our Malmö workshop. Mail-in orders are usually dispatched back within 1–2 business days of receipt.',
      },
      {
        q: 'The console was dropped and pads were ripped off – can it be saved?',
        aHtml: 'Yes! We specialize in circuit board repair and micro-trace reconstruction. Using fine copper wire and UV solder mask under a microscope, we rebuild missing traces. If extreme damage requires extra hours, we always consult with you first.',
      },
      {
        q: 'Can I send the console via PostNord from another city in Sweden?',
        aHtml: 'Absolutely! Customers all over Sweden mail consoles to us every week. Choose a tracked parcel service (e.g. PostNord Skicka Lätt or Paket), wrap it generously in bubble wrap, and ship it. Read more on our <a href="{mailinLink}" style="color: var(--accent); font-weight: 600;">mail-in repair guide</a>.',
      },
      {
        q: 'Will I lose my save files or game accounts during the repair?',
        aHtml: 'No, not at all! The internal SSD / hard drive is never modified or wiped during hardware soldering. All your games, accounts, and save data remain intact.',
      },
    ],
  },
  bottomCta: {
    title: 'Ready to Get Picture Back on Your Screen?',
    desc: 'Fill out our quick booking form and we will get back to you right away with confirmation and drop-off or mailing instructions.',
    bookBtn: 'BOOK REPAIR HERE',
    callBtn: '📞 CALL 079-032 06 05',
  },
};

export function getHdmiContent(lang: Locale = 'sv'): HdmiContent {
  return lang === 'en' ? contentEn : contentSv;
}
