// src/i18n/pages/b2b.ts
import { getLocalizedPath, type Locale } from '../config';

export interface B2BPageContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    canonicalUrl: string;
    serviceName: string;
    serviceDesc: string;
  };
  hero: {
    badge: string;
    subBadge: string;
    titleHtml: string;
    leadHtml: string;
    ctaPrimary: string;
    ctaSecondary: string;
    quickContactTitle: string;
  };
  benefits: {
    title: string;
    subtitle: string;
    items: { icon: string; title: string; desc: string }[];
  };
  services: {
    title: string;
    subtitle: string;
    groups: {
      icon: string;
      title: string;
      subtitle: string;
      cards: {
        name: string;
        price: string;
        priceSub?: string;
        desc: string;
        featured?: boolean;
        tags?: { text: string; variant: 'bundle-tag' | 'save-tag' | 'time' | 'warning-tag' }[];
      }[];
    }[];
  };
  process: {
    title: string;
    steps: { num: string; title: string; desc: string }[];
  };
  banner: {
    title: string;
    desc: string;
    smsBtn: string;
    callBtn: string;
  };
  form: {
    badge: string;
    title: string;
    desc: string;
    companyLabel: string;
    companyPlaceholder: string;
    contactPersonLabel: string;
    contactPersonPlaceholder: string;
    emailLabel: string;
    phoneLabel: string;
    preferredContactLabel: string;
    preferredContactOptions: { value: string; label: string }[];
    deviceTypeLabel: string;
    deviceTypeOptions: { value: string; label: string }[];
    openedLabel: string;
    openedPlaceholder: string;
    openedYes: string;
    openedNo: string;
    quantityLabel: string;
    quantityOptions: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    fileLabel: string;
    submitBtn: string;
    sendingText: string;
    errorText: string;
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
}

export function getB2BContent(lang: Locale): B2BPageContent {
  const isEn = lang === 'en';

  return {
    meta: {
      title: isEn
        ? 'Controller & Console Repair for Businesses & Game Stores | Bulk Service | mkFix'
        : 'Reparation av Kontroller & Konsoler för Företag & Spelbutiker | Bulkservice | mkFix',
      description: isEn
        ? 'Workshop partner for gaming stores and retro retailers. We repair controllers, consoles, and cartridges in bulk at competitive B2B rates with a 6-month warranty.'
        : 'Verkstadspartner för spelbutiker (Spelgalaxen, Nostalgibutiken m.fl.). Vi lagar kontroller, konsoler och cartridges i bulk till förmånliga B2B-priser med 6 mån garanti.',
      keywords: isEn
        ? 'retro gaming repair business, b2b console repair, bulk controller repair, game store repair partner, pokemon battery replacement bulk, xbox repair bulk, joycon drift repair b2b, mkfix business'
        : 'reparation retrospel företag, laga kontroller butik, bulk reparation handkontroller, konsolreparation B2B, Spelgalaxen Nostalgibutiken retrobutik, batteribyte cartridges bulk, laga ps1 ps2 ps3 ps4 ps5 kontroller företag, xbox reparation bulk, switch joycon reparation företag, serviceavtal spelbutik, mkfix b2b',
      ogTitle: isEn
        ? 'B2B Repair & Bulk Services for Game Stores | mkFix Malmö'
        : 'Företagsservice & Bulkreparationer för Spelbutiker | mkFix',
      ogDescription: isEn
        ? 'Boost margins on trade-ins and defective stock. We repair controllers, consoles, and game cartridges in volume for retailers across Sweden.'
        : 'Öka lönsamheten på inbyten och defekt lager. Vi reparerar kontroller, konsoler och cartridges i volym för butiker i hela Sverige.',
      canonicalUrl: isEn ? 'https://mkfix.se/en/foretag/' : 'https://mkfix.se/foretag/',
      serviceName: isEn
        ? 'B2B Repair & Bulk Service for Game Retailers | mkFix Malmö'
        : 'B2B Reparation & Bulkservice för Spelbutiker | mkFix Malmö',
      serviceDesc: isEn
        ? 'Workshop partner for game stores and retro retailers in Sweden. We offer bulk repair of game controllers (PS1-PS5, Xbox, Nintendo), consoles (laser swaps, recap), and cartridges (battery soldering).'
        : 'Verkstadspartner för retrobutiker och spelhandlare i Sverige. Vi erbjuder bulkreparation av handkontroller (PS1-PS5, Xbox, Nintendo), konsoler (laserbyten, recap) och spelkassetter (batteribyten).',
    },
    hero: {
      badge: isEn ? 'B2B & RETAIL PARTNER' : 'B2B & BUTIKSPARTNER',
      subBadge: isEn
        ? 'Workshop service for game retailers throughout Sweden'
        : 'Verkstadsservice för spelhandlare i hela Sverige',
      titleHtml: isEn
        ? 'Repair controllers, consoles &amp; cartridges in <span>bulk</span>'
        : 'Laga kontroller, konsoler &amp; cartridges i <span>bulk</span>',
      leadHtml: isEn
        ? 'Have a box of drifting controllers, disc drives that refuse to spin, or Game Boy games with dead batteries collecting dust in your storage room? <strong>mkFix</strong> is the trusted workshop partner for game stores and retro retailers. We transform defective trade-in lots into pristine, retail-ready stock with <strong>competitive bulk pricing</strong> and a <strong>6-month warranty</strong>.'
        : 'Har ni en låda med driftande handkontroller, konsoler som inte läser skivor eller Game Boy-spel med döda batterier som samlar damm på lagret? <strong>mkFix</strong> är verkstadspartnern för spelbutiker och retrohandlare (som t.ex. <em>Spelgalaxen</em>, <em>Nostalgibutiken</em> m.fl.). Vi förvandlar ert defekta inbyteslager till säljklara topprodukter med <strong>förmånliga bulkpriser</strong> och <strong>6 månaders garanti</strong>.',
      ctaPrimary: isEn ? 'REQUEST BULK QUOTE HERE' : 'BEGÄR BULK-OFFERT HÄR',
      ctaSecondary: isEn ? '📱 TEXT DIRECTLY (079-032 06 05)' : '📱 SMS:A DIREKT (079-032 06 05)',
      quickContactTitle: isEn ? 'Quick contact channels:' : 'Snabba kontaktvägar:',
    },
    benefits: {
      title: isEn ? 'Why partner with mkFix?' : 'Varför samarbeta med mkFix?',
      subtitle: isEn
        ? 'Repairing devices in-house distracts from retail operations, while selling items as "broken scrap" sacrifices healthy margins. Let us handle the soldering bench:'
        : 'Att reparera själva stjäl tid från butiksdriften, och att sälja som "defekt" ger minimal vinst. Låt oss sköta verkstadsarbetet:',
      items: [
        {
          icon: '📦',
          title: isEn ? 'Competitive Bulk Rates' : 'Förmånliga Bulkpriser',
          desc: isEn
            ? 'Send in 5, 10, or 50+ units simultaneously. The larger the lot, the lower the per-unit rate. You maintain strong profit margins upon resale.'
            : 'Skicka in 5, 10 eller 50 enheter samtidigt. Ju större parti, desto lägre styckpris. Ni behåller en sund marginal när varan säljs vidare till slutkund.',
        },
        {
          icon: '⚡',
          title: isEn ? 'Fast Turnaround' : 'Snabb Turnaround',
          desc: isEn
            ? 'Stock sitting in storage generates zero revenue. We prioritize business batches to quickly get units back into your display cases, tested and ready.'
            : 'Varor på lagret genererar inga intäkter. Vi prioriterar företagspartier och säkerställer att ni snabbt får tillbaka era enheter, snyggt testade och redo för butikshyllan.',
        },
        {
          icon: '🛡️',
          title: isEn ? '6-Month Warranty' : '6 Månaders Garanti',
          desc: isEn
            ? 'All repairs and components (TMR sensors, batteries, disc lasers) come with a full 6-month warranty. Resell to your customers with absolute peace of mind.'
            : 'Alla reparationer och komponenter (TMR-sensorer, batterier, lasrar m.m.) lämnas med 6 månaders full garanti. Sälj vidare med 100% trygghet till era kunder.',
        },
        {
          icon: '📹',
          title: isEn ? 'Full Documentation & Testing' : 'Full Dokumentation & Testning',
          desc: isEn
            ? 'Every unit undergoes rigorous testbench diagnostics (stick centering, button responsiveness, optical reading). Live stream recording available upon request.'
            : 'Varje enhet genomgår funktionstest (stick center, knappar, läsbarhet). Vid önskemål livestreamas eller spelas reparationen in på vår YouTube-kanal för total transparens.',
        },
        {
          icon: '🧾',
          title: isEn ? 'Itemized Invoices with VAT' : 'Faktura med F-skatt & Moms',
          desc: isEn
            ? 'Seamless corporate accounting and tax-deductible VAT. We issue formal itemized invoices with F-tax registration directly to your business.'
            : 'Smidig redovisning och avdragsgill moms. Vi ställer ut specificerade fakturor med F-skatt direkt till ert företag.',
        },
        {
          icon: '🚚',
          title: isEn ? 'Nationwide Shipping' : 'Sverigetäckande Logistik',
          desc: isEn
            ? 'While based in Malmö, we serve retailers throughout Sweden. Pack a consolidated carton with PostNord Business Package and we take care of the rest.'
            : 'Verkstaden ligger i Malmö, men vi tar emot paket från hela Sverige. Packa en samlingslåda med PostNord Företagspaket så löser vi resten.',
        },
      ],
    },
    services: {
      title: isEn ? 'What can we help your store repair?' : 'Vad kan vi hjälpa er butik att laga?',
      subtitle: isEn
        ? 'We handle everything from early vintage consoles to contemporary high-end gamepads:'
        : 'Vi hanterar allt från de äldsta retroklenoderna till dagens moderna konsoler:',
      groups: [
        {
          icon: '🎮',
          title: isEn ? 'Bulk Gamepad Repairs (All Generations)' : 'Handkontroller i Bulk (Alla Generationer)',
          subtitle: isEn
            ? 'PlayStation, Xbox & Nintendo – Stick drift, button wear, custom mods'
            : 'PlayStation, Xbox & Nintendo – Stick drift, slitage, moddar',
          cards: [
            {
              name: isEn
                ? 'PS5 DualSense & Xbox Series TMR Upgrade'
                : 'PS5 DualSense & Xbox Series TMR Upgrade',
              price: isEn ? 'B2B discount' : 'Företagsrabatt',
              priceSub: isEn ? 'on batch' : 'vid parti',
              desc: isEn
                ? 'Replace drifting sticks with magnetic TMR sensors. Create high-value "drift-free" controllers that command premium retail prices.'
                : 'Byt ut driftande analoga spakar mot magnetiska TMR-sensorer. Skapa "driftfria" premiumkontroller som ni kan sälja till ett högre pris i butiken.',
              featured: true,
              tags: [
                { text: isEn ? '🔥 BESTSELLER' : '🔥 STORSÄLJARE', variant: 'bundle-tag' },
                { text: isEn ? 'Bulk discount 5+' : 'Bulkpris vid 5+', variant: 'save-tag' },
              ],
            },
            {
              name: isEn ? 'PlayStation 1, 2, 3 & 4 Controllers' : 'PlayStation 1, 2, 3 & 4 Kontroller',
              price: isEn ? 'Volume rate' : 'Volympris',
              desc: isEn
                ? 'PS2 flex-PCB replacement, new Alps sticks, fresh thumbcaps, button membrane cleaning, and new high-capacity batteries for PS4 DualShock.'
                : 'PS2 flex-PCB kabelbyten, nya Alps-joysticks, byte av slitna tumgrepp, rengöring av knappsatser och nya högkapacitetsbatterier för PS4 DualShock.',
              tags: [{ text: isEn ? '⚡ Quick turn' : '⚡ Snabb vändning', variant: 'time' }],
            },
            {
              name: isEn ? 'Nintendo Switch Joy-Con & Pro Controller' : 'Nintendo Switch Joy-Con & Pro Controller',
              price: isEn ? 'Volume rate' : 'Mängdrabatt',
              desc: isEn
                ? 'Got a pile of drifting Joy-Cons? We install modern Hall Effect / TMR modules that never drift. Metal latch buckles and rails also serviced.'
                : 'Har ni en hög med driftande Joy-Cons? Vi byter till moderna Hall Effect / TMR-stickor som aldrig utvecklar drift igen. Låsbleck, knappar och skenor kan också bytas.',
              featured: true,
              tags: [{ text: isEn ? '🔴 POPULAR' : '🔴 POPULÄRT', variant: 'bundle-tag' }],
            },
            {
              name: isEn ? 'Nintendo Retro (GameCube, N64, SNES)' : 'Nintendo Retro (GameCube, N64, SNES)',
              price: isEn ? 'Volume rate' : 'Volympris',
              desc: isEn
                ? 'Loose N64 joystick gears, worn GameCube thumbsticks, broken cords, and rubber membrane replacements for crisp responsiveness.'
                : 'Slappa N64-joysticks, slitna GameCube analog- & C-stickor, kabelbrott samt byte av ledande gummimembran för perfekt respons i knapparna.',
            },
          ],
        },
        {
          icon: '🕹️',
          title: isEn ? 'Console Service & Diagnostics' : 'Konsolservice & Felsökning',
          subtitle: isEn
            ? 'Salvage defective trade-in consoles and turn them into profit'
            : 'Rädda defekta inbyteskonsoler och förvandla dem till vinst',
          cards: [
            {
              name: isEn ? 'Laser Swaps & Optical Drive Repair' : 'Laserbyten & Drivverksreparation',
              price: isEn ? 'Fixed B2B rate' : 'Fast B2B-pris',
              desc: isEn
                ? 'PS1, PS2 (Fat & Slim), GameCube, original Xbox and Dreamcast consoles that fail to read discs. Optical laser replacements and recalibrations.'
                : 'PS1, PS2 (Fat & Slim), Nintendo GameCube, original Xbox och Dreamcast som inte läser skivor eller hackar. Byte av laser och potentiometerkalibrering.',
              featured: true,
              tags: [{ text: isEn ? 'High resale value' : 'Högt andrahandsvärde', variant: 'save-tag' }],
            },
            {
              name: isEn ? 'Capacitor Replacements (Full Recap)' : 'Kondensatorbyten (Full Recap)',
              price: isEn ? 'Quote on batch' : 'Offert vid parti',
              desc: isEn
                ? 'Leaking SMD capacitors on Sega Game Gear (dim screen/no sound), Amiga, Mega Drive, and SNES. Replaced with long-life modern capacitors.'
                : 'Läckande elektrolytkondensatorer på Sega Game Gear (svag bild/inget ljud), Amiga, Sega Mega Drive och SNES. Vi byter till moderna kvalitetskondensatorer.',
              tags: [{ text: isEn ? 'Vintage remedy' : 'Klassisk retro-åkomma', variant: 'warning-tag' }],
            },
            {
              name: isEn ? 'Deep Cleaning, Thermal Paste & Fans' : 'Djuprengöring, Kylpasta & Fläktar',
              price: isEn ? 'Volume discount' : 'Mängdrabatt',
              desc: isEn
                ? 'Loud jet-engine PS4 and PS5 units. Ultrasonic bath, heat sink dusting, and application of Arctic MX-6 or liquid metal.'
                : 'PS4 och PS5 som låter som jetplan. Ultraljudstvätt, borttagning av dammklumpar och applicering av Arctic MX-6 eller flytande metall.',
            },
            {
              name: isEn ? 'PicoBoot & Hardware Mods' : 'PicoBoot & Hårdvarumods',
              price: isEn ? 'From 1 to batches' : 'Från 1 st till partier',
              desc: isEn
                ? 'Raspberry Pi PicoBoot installs on GameCube, region-free BIOS, and HDMI upgrades that increase collector interest in your store.'
                : 'Installation av Raspberry Pi PicoBoot i Nintendo GameCube, regionsfria bios och HDMI-uppgraderingar som gör retrokonsoler extra eftertraktade i butiken.',
            },
          ],
        },
        {
          icon: '💾',
          title: isEn ? 'Cartridge Game Battery Swaps' : 'Cartridges & Spelkassetter (Spelsparminne)',
          subtitle: isEn
            ? 'Game Boy, GBC, GBA, SNES, N64 – Restore save memory'
            : 'Game Boy, GBC, GBA, SNES, N64 – Spara spelet igen',
          cards: [
            {
              name: isEn ? 'Cartridge Battery Replacement (Bulk)' : 'Batteribyte i Kassetter (Bulk)',
              price: isEn ? 'Low per-unit rate at 10+' : 'Mycket lågt styckpris vid 10+',
              desc: isEn
                ? 'Gamers refuse to buy vintage Pokémon or Zelda carts that cannot save. We micro-solder brand new tabbed Panasonic/Maxell lithium cells. Good for 15+ years!'
                : 'Kunder vill inte köpa ett Pokémon- eller Zelda-spel där sparfilen försvinner. Vi mikrolöder fast fabriksnya Panasonic/Maxell-batterier med korrekta stift. Håller i 15–20 år!',
              featured: true,
              tags: [{ text: isEn ? 'Easy to ship in volume' : 'Superenkelt att skicka i parti', variant: 'save-tag' }],
            },
            {
              name: isEn ? 'Pin Cleaning & Ultrasonic Wash' : 'Kontaktbensrengöring & Ultraljudstvätt',
              price: isEn ? 'Often included' : 'Ingår ofta vid parti',
              desc: isEn
                ? 'Oxidized gold contact pins prevent carts from booting. We deep-clean contacts with isopropanol so titles boot reliably on first try.'
                : 'Oxiderade guldpläterade kontaktstift gör att spelen inte startar. Vi djuprengör med isopropanol så spelet bootar klockrent på första försöket.',
            },
            {
              name: isEn ? 'PCB & Trace Repair' : 'PCB & Trace Repair',
              price: isEn ? 'Upon diagnostic' : 'Efter felsökning',
              desc: isEn
                ? 'Fixing cracked solder joints, traces eroded by alkaline leakage, and reviving cartridges otherwise doomed to the trash bin.'
                : 'Åtgärdande av spruckna lödpunkter, trasiga banor orsakade av batteriläckage och reparation av kassetter som annars hade betraktats som skrot.',
            },
          ],
        },
      ],
    },
    process: {
      title: isEn ? 'How simple it is to get started' : 'Så enkelt fungerar det',
      steps: [
        {
          num: '1',
          title: isEn ? 'Get in touch' : 'Kontakta oss',
          desc: isEn
            ? 'Fill out the form below, text, or email us with your estimated unit count and issue summary.'
            : 'Fyll i formuläret nedan, skicka ett SMS eller maila oss med uppskattat antal enheter och vad som strular.',
        },
        {
          num: '2',
          title: isEn ? 'Receive bulk quote' : 'Få offert med bulkpris',
          desc: isEn
            ? 'Within 24 hours you receive a transparent fixed quote with per-unit rates and estimated turnaround.'
            : 'Inom 24 timmar får ni en tydlig, fast offert med specificerat styckpris och beräknad tidsåtgång.',
        },
        {
          num: '3',
          title: isEn ? 'Ship or drop off' : 'Skicka eller lämna in',
          desc: isEn
            ? 'Pack a consolidated box via PostNord Business Package, or deliver in person to our Malmö shop.'
            : 'Packa en samlingslåda och posta via PostNord Företagspaket, eller lämna in direkt i Malmö-verkstan.',
        },
        {
          num: '4',
          title: isEn ? 'Pro repair & testing' : 'Proffsreparation & Test',
          desc: isEn
            ? 'We desolder, install fresh components, and thoroughly test every unit with documented precision.'
            : 'Vi löder, byter komponenter och hårdtestar alla enheter. Vi dokumenterar arbetet noggrant.',
        },
        {
          num: '5',
          title: isEn ? 'Return & invoice' : 'Retur & Faktura',
          desc: isEn
            ? 'We ship your serviced batch back in secure packaging accompanied by an itemized VAT invoice and 6-month warranty.'
            : 'Vi returnerar era servade enheter i säkert emballage tillsammans med specificerad momsfaktura och 6 mån garanti.',
        },
      ],
    },
    banner: {
      title: isEn
        ? 'Want to discuss a lot directly over phone or text?'
        : 'Vill du bolla ett parti direkt över telefon eller SMS?',
      desc: isEn
        ? 'We know retail store owners have busy cash registers. Give us a call or text what you have and we answer promptly!'
        : 'Vi vet att butiksägare ofta har fullt upp i kassan. Ring eller släng iväg ett snabbt SMS med vad ni har, så svarar vi direkt!',
      smsBtn: isEn ? '💬 TEXT 079-032 06 05' : '💬 SMS:A 079-032 06 05',
      callBtn: isEn ? '📞 CALL 079-032 06 05' : '📞 RING 079-032 06 05',
    },
    form: {
      badge: isEn ? 'BUSINESS QUOTE REQUEST' : 'OFFERTFÖRFRÅGAN FÖRETAG',
      title: isEn ? 'Request a bulk quote for your batch' : 'Begär prisförslag & offert för ert parti',
      desc: isEn
        ? 'Fill out your business details and we will provide an attractive volume price. No quote is binding!'
        : 'Fyll i era uppgifter så återkommer vi med ett förmånligt bulkpris. Ingen förfrågan är bindande!',
      companyLabel: isEn ? 'Company Name / Store *' : 'Företagsnamn / Butik *',
      companyPlaceholder: isEn ? 'E.g. Retro Games AB, Game Store...' : 'T.ex. Spelgalaxen AB, Retrobutiken...',
      contactPersonLabel: isEn ? 'Contact Person *' : 'Kontaktperson *',
      contactPersonPlaceholder: isEn ? 'First and last name' : 'För- och efternamn',
      emailLabel: isEn ? 'Email Address *' : 'E-postadress *',
      phoneLabel: isEn ? 'Phone Number (for SMS/calls) *' : 'Telefonnummer (för SMS/samtal) *',
      preferredContactLabel: isEn ? 'Preferred contact channel:' : 'Hur vill du helst bli kontaktad?',
      preferredContactOptions: [
        { value: 'sms', label: isEn ? 'SMS (Fastest & most convenient)' : 'SMS (Snabbast & smidigast)' },
        { value: 'email', label: isEn ? 'Email' : 'E-post' },
        { value: 'call', label: isEn ? 'Phone call' : 'Telefonsamtal' },
      ],
      deviceTypeLabel: isEn ? 'What type of devices? *' : 'Vilken typ av enheter gäller det? *',
      deviceTypeOptions: [
        {
          value: 'kontroller-bulk',
          label: isEn ? 'Gamepads (PS1–PS5, Xbox, Switch etc.)' : 'Handkontroller (PS1–PS5, Xbox, Switch m.fl.)',
        },
        {
          value: 'konsoler-bulk',
          label: isEn ? 'Consoles (Laser swaps, Recap, Cleaning)' : 'Konsoler (Laserbyten, Recap, Rengöring)',
        },
        {
          value: 'cartridges-bulk',
          label: isEn ? 'Cartridges (Pokémon battery replacements etc.)' : 'Spelkassetter / Cartridges (Batteribyte Pokémon m.fl.)',
        },
        {
          value: 'blandat-parti',
          label: isEn ? 'Mixed lot (Controllers, consoles, and carts)' : 'Blandat parti (Både kontroller, konsoler och spel)',
        },
        {
          value: 'ovrigt-b2b',
          label: isEn ? 'Other electronics / Custom hardware mods' : 'Övrig elektronik / Specialmoddar',
        },
      ],
      openedLabel: isEn
        ? 'Have you opened the device yourself or used another repairer? *'
        : 'Har du öppnat upp enheten själv eller en annan reparatör? *',
      openedPlaceholder: isEn ? 'Choose...' : 'Välj...',
      openedYes: isEn ? 'Yes' : 'Ja',
      openedNo: isEn ? 'No' : 'Nej',
      quantityLabel: isEn ? 'Estimated number of units: *' : 'Uppskattat antal enheter: *',
      quantityOptions: [
        { value: '5-9', label: isEn ? '5 – 9 units' : '5 – 9 st' },
        { value: '10-24', label: isEn ? '10 – 24 units' : '10 – 24 st' },
        { value: '25-50', label: isEn ? '25 – 50 units' : '25 – 50 st' },
        { value: '50+', label: isEn ? '50+ units' : '50+ st' },
      ],
      messageLabel: isEn ? 'Description of batch & issues: *' : 'Beskrivning av partiet & felen: *',
      messagePlaceholder: isEn
        ? 'E.g: We have approx 12 PS4/PS5 controllers with stick drift and 8 Pokémon games needing new save batteries. Looking for quote and turnaround.'
        : 'T.ex: Vi har ca 12 st PS4 och PS5 kontroller med stick drift samt 8 st Pokémon-spel (GBA/GBC) som behöver nya batterier. Önskar offert och estimerad ledtid.',
      fileLabel: isEn ? 'Attach photos or inventory manifest (optional):' : 'Bifoga bild eller packlista (valfritt):',
      submitBtn: isEn ? 'SEND BULK INQUIRY' : 'SKICKA BULK-FÖRFRÅGAN',
      sendingText: isEn ? 'Sending...' : 'Skickar...',
      errorText: isEn ? 'Something went wrong: ' : 'Något gick fel: ',
    },
    faq: {
      title: isEn ? 'Frequently asked questions from retail partners' : 'Vanliga frågor från butiker & företag',
      items: isEn
        ? [
            {
              question: 'How do your repairs compare to cheap replacement parts?',
              answer: 'We exclusively use thoroughly tested premium components. For controllers, we install electromagnetic TMR sensors or authentic factory-calibrated Alps potentiometers. For cartridges, we solder high-grade Panasonic/Maxell tabbed cells that do not come loose or corrode traces. This means zero angry customer returns in your store.',
            },
            {
              question: 'How should we pack and ship lots to your workshop?',
              answer: 'Use a sturdy carton with bubble wrap around individual items or between layers. Include a simple packing slip with your company details. Ship using PostNord Business Package or standard tracked parcel directly to our Malmö workshop address.',
            },
            {
              question: 'What is the turnaround time for a batch?',
              answer: 'Most standard batches of 5–20 units are completed and shipped back within 3–7 business days. For urgent store requirements or large collections, we agree on an exact schedule in our quote.',
            },
            {
              question: 'What happens if a device turns out to be beyond repair?',
              answer: 'If a unit suffers catastrophic damage (e.g. ruined motherboard traces or dead proprietary silicon) we never charge for the repair attempt. We always consult you before taking any unexpected steps.',
            },
          ]
        : [
            {
              question: 'Hur skiljer sig era reparationer från att byta med billiga delar?',
              answer: 'Vi använder uteslutande premiumdelar som testas grundligt. För handkontroller monterar vi magnetiska TMR-sensorer eller äkta Alps-potentiometrar med fabrikskalibrering. För cartridges använder vi kvalitetsbatterier med fasta stift som inte lossnar eller skadar kretskortet. Det innebär inga arga returer i er butik.',
            },
            {
              question: 'Hur packar och skickar vi bäst till er?',
              answer: 'Använd en rejäl kartong och bubbelplast runt varje enhet eller mellan lagren. Lägg gärna med en enkel följesedel med ert företagsnamn och kontaktuppgifter. Skicka med PostNord Företagspaket eller Spårbart Paket direkt till vår verkstadsadress i Malmö.',
            },
            {
              question: 'Hur lång är leveranstiden för ett parti?',
              answer: 'De flesta standardpartier på 5–20 enheter färdigställs och skickas tillbaka inom 3–7 arbetsdagar. Vid akuta behov eller större samlingar stämmer vi av en exakt tidplan i offerten.',
            },
            {
              question: 'Vad händer om en enhet visar sig vara bortom räddning?',
              answer: 'Om en enhet har irreparabla skador (t.ex. kraftigt sönderbrända banor eller processorhaveri) debiterar vi självklart ingenting för reparationen. Vi kontaktar er alltid innan vi gör något oväntat.',
            },
          ],
    },
  };
}
