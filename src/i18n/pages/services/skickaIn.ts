// src/i18n/pages/services/skickaIn.ts
import type { Locale } from '../../config';

export interface SkickaInContent {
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
    ctaBook: string;
    ctaGuide: string;
  };
  steps: {
    titleHtml: string;
    subtitle: string;
    items: { num: string; title: string; desc: string }[];
  };
  services: {
    titleHtml: string;
    subtitle: string;
    cards: {
      tags: { text: string; variant?: string }[];
      title: string;
      price: string;
      priceSub?: string;
      desc: string;
      linkText: string;
      linkHref: string;
    }[];
  };
  promo: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
  packguide: {
    title: string;
    subtitle: string;
    controller: {
      title: string;
      items: string[];
    };
    console: {
      title: string;
      items: string[];
    };
    postnordTipHtml: string;
  };
  shippingTable: {
    titleHtml: string;
    colType: string;
    colToUs: string;
    colReturn: string;
    rows: {
      type: string;
      sub: string;
      toUs: string;
      returnPrice: string;
    }[];
    note: string;
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  form: {
    title: string;
    subtitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    devicePlaceholder: string;
    deviceOptions: { value: string; label: string }[];
    openedPlaceholder: string;
    openedYes: string;
    openedNo: string;
    expeditedTitle: string;
    expeditedPrice: string;
    expeditedDesc: string;
    expeditedCheckboxValue: string;
    messagePlaceholder: string;
    contactPrefPlaceholder: string;
    contactPrefOptions: { value: string; label: string }[];
    fileLabel: string;
    submitBtn: string;
    sendingText: string;
    errorText: string;
    directContactTitle: string;
    directContactSub: string;
  };
}

const contentSv: SkickaInContent = {
  meta: {
    title: 'Skicka in Konsol & Kontroll för Reparation i Hela Sverige | mkFix',
    description: 'Bor du inte i Malmö? Skicka in din PS5, Xbox, Switch eller handkontroll via PostNord från Stockholm, Göteborg & hela landet. Snabb service & 6 mån garanti.',
    keywords: 'skicka in konsol reparation, laga ps5 stockholm, skicka handkontroll laga drift, postorder elektronikreparation, laga xbox göteborg, reparera joycon postnord, mkfix',
    ogTitle: 'Skicka in din konsol eller handkontroll via PostNord | mkFix',
    ogDescription: 'Reparation via post från hela Sverige. Vi lagar HDMI-portar, stick drift (TMR/Hall Effect) och överhettning. Spårbart och säkert.',
    serviceName: 'Skicka in konsol & handkontroll för lagning via PostNord',
    serviceDesc: 'Reparation och uppgradering av spelkonsoler (PS5, Xbox, Switch) och handkontroller via spårbar postfrakt med PostNord från Stockholm, Göteborg och hela Sverige. Fasta priser och 6 månaders funktionsgaranti.',
    countryName: 'Sverige',
  },
  faqSchema: [
    {
      question: 'Kan jag skicka in min konsol eller kontroll från Stockholm eller Göteborg?',
      answer: 'Ja, absolut! Över 60% av alla våra inlämningar kommer från kunder i Stockholm, Göteborg, Uppsala och resten av Sverige. PostNord levererar normalt inom 1–2 vardagar till vår verkstad. Vi utför lagningen snabbt (oftast inom 24–48 timmar) och returnerar spårbart till ditt närmaste ombud.',
    },
    {
      question: 'Vilken frakttjänst hos PostNord ska jag välja?',
      answer: 'Vi rekommenderar \'PostNord Skicka Lätt\' eller \'PostNord Paket\' som du enkelt bokar och betalar i PostNord-appen eller på postnord.se. Båda alternativen är spårbara och försäkrade. För handkontroller kostar frakten oftast från ca 69–99 kr, och för spelkonsoler ca 135–179 kr.',
    },
    {
      question: 'Hur packar jag min enhet så att den inte skadas i transporten?',
      answer: 'För handkontroller: Använd alltid en liten, hård kartong med rikligt med bubbelplast runt om så att joysticks och spakar inte utsätts för tryck (skicka aldrig i enbart vadderat kuvert). För konsoler: Använd en rejäl kartong med minst 5 cm dämpande material (bubbelplast eller kraftpapper) runt hela chassit. Skicka endast själva enheten – inga lösa sladdar behövs.',
    },
    {
      question: 'Hur lång tid tar hela processen från att jag skickar tills jag får tillbaka den?',
      answer: 'Normalt tar hela cykeln 4–6 vardagar: 1–2 dagar för frakt till oss i Malmö, 1–2 dagar för reparation och testning, och 1–2 dagar för spårbar returfrakt till ditt närmaste PostNord-ombud.',
    },
    {
      question: 'Hur och när betalar jag för reparationen?',
      answer: 'Du betalar först när reparationen är helt klar och testad! Vi skickar video/bilder på den fungerande enheten tillsammans med en betallänk via Swish eller faktura (Klarna/kort efter överenskommelse). När betalningen är registrerad skickas paketet omedelbart i retur.',
    },
  ],
  hero: {
    trustBadge: '📬 POSTORDER I HELA SVERIGE',
    trustText: 'Skicka från Stockholm, Göteborg & hela landet • 6 mån garanti',
    titleHtml: 'Skicka in din <span>Konsol eller Kontroll</span> på reparation via post',
    leadHtml: 'Bor du i <strong>Stockholm, Göteborg, Uppsala, Linköping</strong> eller någon annanstans i Sverige? Du behöver inte bo i Malmö för att ta del av vår expertis! Varje vecka skickar nöjda kunder in PlayStation 5, Xbox Series X/S, Nintendo Switch och dyrbara pro-kontroller till vår verkstad med <strong>PostNord</strong>. Vi utför reparationen snabbt, dokumenterar resultatet och skickar tillbaka din enhet spårbart och väl emballerad.',
    ctaBook: 'BOKA DIN FRAKTREPARATION HÄR',
    ctaGuide: 'SÅ HÄR GÅR DET TILL (4 STEG) ↓',
  },
  steps: {
    titleHtml: 'Så enkelt fungerar det: <span>Från postlåda till nyskick i 4 steg</span>',
    subtitle: 'En trygg, transparent och smidig process – du har full kontroll i varje moment:',
    items: [
      {
        num: '01',
        title: 'Boka online',
        desc: 'Fyll i formuläret längst ner på sidan. Berätta vad du vill laga och varifrån du skickar. Vi bekräftar med fast pris och instruktioner.',
      },
      {
        num: '02',
        title: 'Packa & Skicka',
        desc: 'Packa enheten väl i en kartong med bubbelplast. Boka spårbar frakt (t.ex. PostNord Skicka Lätt) och posta hos valfritt ombud.',
      },
      {
        num: '03',
        title: 'Vi reparerar & testar',
        desc: 'Vi tar emot paketet, utför mikrolödningen eller servicen (oftast inom 24–48h) och stresstestar hårdvaran noggrant.',
      },
      {
        num: '04',
        title: 'Betala & Returfrakt',
        desc: 'När allt är klart skickar vi bild/video på resultatet. Du betalar smidigt med Swish eller faktura, och vi skickar tillbaka paketet spårbart.',
      },
    ],
  },
  services: {
    titleHtml: 'Populära tjänster du kan <span>skicka in</span>',
    subtitle: 'Vi tar emot alla typer av spelhårdvara. Här är våra mest efterfrågade postorder-reparationer:',
    cards: [
      {
        tags: [{ text: '🔥 Mest populär', variant: 'popular-tag' }, { text: '⚡ 24h service', variant: 'service-tag time' }],
        title: 'TMR Sticks Uppgradering (DualSense & Xbox)',
        price: 'fr. 449 kr',
        priceSub: '(PS5 / Xbox Series)',
        desc: 'Slipp stick drift permanent. Vi byter till moderna magnetiska TMR-sensorer med perfekt precision och kalibrering.',
        linkText: 'Läs mer om TMR sticks →',
        linkHref: '/tjanster/tmr-sticks/',
      },
      {
        tags: [{ text: '⚡ Mikrolödning', variant: 'service-tag bundle-tag' }, { text: '⚡ 24–48h', variant: 'service-tag time' }],
        title: 'HDMI-port Byte (PS5 & Xbox Series)',
        price: '1 199 kr',
        priceSub: '(Fast pris)',
        desc: 'Svart skärm, flimmer eller böjda stift? Vi mikrolöder dit en helt ny originalport med förstärkta fästen.',
        linkText: 'Läs mer om HDMI-byte →',
        linkHref: '/tjanster/hdmi-port-byte/',
      },
      {
        tags: [{ text: '❄️ Kylning', variant: 'service-tag bundle-tag' }, { text: '⚡ 24–48h', variant: 'service-tag time' }],
        title: 'Rengöring & Liquid Metal',
        price: '649 kr',
        priceSub: '(PS5 / Xbox Series)',
        desc: 'Låter fläkten som ett jetplan? Djuprengöring av kylflänsar och byte till flytande metall (PS5) eller premium kylpasta.',
        linkText: 'Läs mer om konsolrengöring →',
        linkHref: '/tjanster/konsolrengoring/',
      },
      {
        tags: [{ text: '🔴 Nintendo', variant: 'service-tag bundle-tag' }, { text: '⚡ 24h', variant: 'service-tag time' }],
        title: 'Joy-Con TMR Uppgradering',
        price: '299 kr',
        priceSub: '(1 st) / 399 kr (par)',
        desc: 'Få slut på Joy-Con drift en gång för alla. Vi byter till Hall Effect / TMR magnetiska moduler för perfekt precision.',
        linkText: 'Läs mer om Joy-Cons →',
        linkHref: '/tjanster/joycon-reparation/',
      },
      {
        tags: [{ text: '📺 Retro', variant: 'service-tag bundle-tag' }, { text: '⚡ 2–3 dgr', variant: 'service-tag time' }],
        title: 'Retro & Game Boy / Game Gear',
        price: 'fr. 199 kr',
        desc: 'Pokémon sparbatteribyte (199 kr), SEGA Game Gear recap (749 kr), PS1/PS2 spakbyten och GameCube PicoBoot mod.',
        linkText: 'Läs mer om retro →',
        linkHref: '/tjanster/cartridge-batteribyte/',
      },
      {
        tags: [{ text: '🛠️ Custom', variant: 'service-tag bundle-tag' }, { text: '⚡ 24–48h', variant: 'service-tag time' }],
        title: 'Custom Mods & Laddportar',
        price: 'fr. 299 kr',
        desc: 'Clicky mouse-triggers, paddlar, skalbyten och USB-C konvertering på PS4 DualShock 4 eller glappa PS5-portar.',
        linkText: 'Läs mer om mods →',
        linkHref: '/tjanster/custom-mods/',
      },
    ],
  },
  promo: {
    badge: '⚡ SLIPP VÄNTA PÅ POSTGÅNG',
    title: 'Vill du hellre köpa en färdigbyggd kontroll direkt?',
    subtitle: 'Har du bråttom eller vill ha en extra kontroll redo för match? Vi har färdigmoddade handkontroller för PS5 och Xbox med magnetiska TMR-sensorer klara att skickas med PostNord samma dag!',
    ctaText: 'KÖP VÅRA MODIFIERADE KONTROLLER HÄR →',
  },
  packguide: {
    title: '📦 Packguide: Så emballerar du säkert inför transport',
    subtitle: 'Att skicka elektronik är tryggt så länge du emballerar ordentligt. Följ dessa enkla tips för att säkerställa att din kontroll eller konsol färdas oskadd i posthanteringen:',
    controller: {
      title: '🎮 För handkontroller',
      items: [
        'Använd alltid en <strong>liten, hård kartong</strong> – skicka <em>aldrig</em> enbart i vadderat kuvert!',
        'Vira in kontrollen i <strong>minst 2–3 lager bubbelplast</strong>.',
        'Se till att joysticks inte utsätts för konstant tryck från kartonglocket.',
        'Fyll tomrummen i lådan med kraftpapper eller skrynklat tidningspapper så att kontrollen ligger helt still.',
      ],
    },
    console: {
      title: '🖥️ För spelkonsoler (PS5, Xbox, etc.)',
      items: [
        'Använd en <strong>rejäl dubbelväggig kartong</strong> (originalkartongen fungerar utmärkt om den vänds ut och in eller slås in i neutralt papper).',
        'Minst <strong>5 cm dämpande material</strong> runt om hela konsolen på alla sex sidor.',
        'Skicka <strong>enbart konsolen</strong> – sladdar, strömkablar och HDMI-sladdar behövs inte.',
        'Försegla kartongens alla skarvar med bred packtejp i ett "H-mönster".',
      ],
    },
    postnordTipHtml: '💡 <strong>Tips för fraktsedel:</strong> Boka enkelt via PostNords app eller på <a href="https://portal.postnord.com/skickadirekt/" target="_blank" rel="noopener noreferrer" style="color: var(--accent); font-weight: 700;">postnord.se/skickadirekt</a>. Välj <em>"Skicka Lätt"</em> för paket upp till 2 kg. Du får en QR-kod direkt i mobilen och behöver inte ens en egen skrivare – ombudet skriver ut etiketten åt dig gratis!',
  },
  shippingTable: {
    titleHtml: 'Vad kostar frakten? <span>Transparanta fraktpriser</span>',
    colType: 'Typ av paket',
    colToUs: 'PostNord Frakt till oss',
    colReturn: 'Returfrakt från mkFix',
    rows: [
      {
        type: 'Handkontroll (1–2 st)',
        sub: 'PostNord Skicka Lätt (spårbart < 1 kg)',
        toUs: 'Ca 69–79 kr',
        returnPrice: '79 kr (spårbart)',
      },
      {
        type: 'Konsol (PS5, Xbox, PS4)',
        sub: 'PostNord Paket (spårbart < 10 kg)',
        toUs: 'Ca 135–179 kr',
        returnPrice: '149 kr (spårbart)',
      },
      {
        type: 'Spelkassett / Cartridge',
        sub: 'PostNord Litet Spårbart',
        toUs: 'Ca 55–69 kr',
        returnPrice: '59 kr (spårbart)',
      },
    ],
    note: '* Priserna avser PostNords ordinarie portotaxa för inrikestransport. mkFix tar aldrig ut några extra dolda expeditionsavgifter!',
  },
  faq: {
    title: 'Vanliga frågor om att skicka in via post',
    items: [
      {
        q: 'Kan jag skicka in min konsol eller kontroll från Stockholm eller Göteborg?',
        a: 'Ja, absolut! Över hälften av alla våra reparationer kommer från kunder i Stockholm, Göteborg, Uppsala och övriga Sverige. PostNord levererar oftast på 1–2 vardagar, och vi returnerar paketet lika snabbt.',
      },
      {
        q: 'Hur lång tid tar det innan jag har den tillbaka?',
        a: 'Normalt 4–6 vardagar från det att du lämnar in paketet hos ditt ombud tills du kan hämta ut det igen. Vår interna verkstadstid är vanligtvis bara 24–48 timmar.',
      },
      {
        q: 'Hur betalar jag och när?',
        a: 'Du betalar först när reparationen är färdigställd och fullt testad. Vi skickar bild/video eller streaminglänk tillsammans med betalningsanvisning via Swish eller faktura (med F-skatt). När betalningen är klar skickas paketet omedelbart i retur.',
      },
      {
        q: 'Gäller garantin även när jag skickar via post?',
        a: 'Ja! Du får samma trygga 6 månaders funktionsgaranti på alla reservdelar och utfört arbete som om du hade lämnat in över disk i Malmö.',
      },
    ],
  },
  form: {
    title: 'Boka din postorder-reparation',
    subtitle: 'Beskriv vad du vill laga och vilken ort du skickar ifrån (t.ex. Stockholm eller Göteborg). Vi återkommer blixtsnabbt med fast pris, tidsplan och exakt inlämningsadress!',
    namePlaceholder: 'Ditt namn*',
    emailPlaceholder: 'Din e-post*',
    phonePlaceholder: 'Telefon (t.ex. 070-123 45 67)',
    devicePlaceholder: 'Välj enhet eller tjänst',
    deviceOptions: [
      { value: 'ps5-kontroll-tmr', label: 'PS5 DualSense (Stick drift / TMR uppgradering)' },
      { value: 'ps5-hdmi', label: 'PS5 Konsol (Trasig HDMI-port / Svart skärm)' },
      { value: 'ps5-liquid-metal', label: 'PS5 Konsol (Fläkt rengöring & Liquid Metal)' },
      { value: 'xbox-kontroll-tmr', label: 'Xbox Kontroll (Stick drift / TMR / LB-RB knappar)' },
      { value: 'xbox-series-hdmi', label: 'Xbox Series X/S Konsol (HDMI-port / Rengöring)' },
      { value: 'switch-joycon', label: 'Nintendo Switch / Joy-Con (Stick drift / TMR)' },
      { value: 'retro-gameboy-gear', label: 'Retro (Game Boy, SEGA Game Gear, Cartridge batteri)' },
      { value: 'annat-post', label: 'Annan enhet / Flera enheter' },
    ],
    openedPlaceholder: 'Har du öppnat upp enheten själv eller en annan reparatör?*',
    openedYes: 'Ja',
    openedNo: 'Nej',
    expeditedTitle: 'Önskar Förtur / Expresshantering',
    expeditedPrice: '+149 kr',
    expeditedDesc: 'Har du bråttom eller vill ha enheten lagad och återsänd omgående? Med förtur prioriteras din reparation direkt på arbetsbänken före ordinarie kö.',
    expeditedCheckboxValue: 'Ja, förtur (+149 kr)',
    messagePlaceholder: 'Beskriv problemet och varifrån du skickar (t.ex. \'PS5 DualSense med stick drift, skickar från Stockholm\')',
    contactPrefPlaceholder: 'Kontakta mig helst genom',
    contactPrefOptions: [
      { value: 'sms', label: 'Sms (Snabbast)' },
      { value: 'email', label: 'E-post' },
      { value: 'call', label: 'Samtal' },
    ],
    fileLabel: 'Bifoga bild på enheten/skadan (valfritt):',
    submitBtn: 'SKICKA BOKNINGSFÖRFRÅGAN',
    sendingText: 'Skickar din bokning...',
    errorText: 'Något gick fel: ',
    directContactTitle: 'Föredrar du direktkontakt inför att du skickar?',
    directContactSub: '(SMS går utmärkt dygnet runt!)',
  },
};

const contentEn: SkickaInContent = {
  meta: {
    title: 'Mail-in Console & Controller Repair Nationwide Sweden | mkFix',
    description: 'Don\'t live in Malmö? Send your PS5, Xbox, Switch or controller via PostNord from Stockholm, Gothenburg & all of Sweden. Rapid turnaround & 6 mo warranty.',
    keywords: 'mail in console repair sweden, fix ps5 stockholm, send in controller stick drift, postorder electronics repair sweden, fix xbox gothenburg, joycon repair postnord, mkfix',
    ogTitle: 'Mail In Your Console or Controller via PostNord | mkFix',
    ogDescription: 'Mail-in repairs across all of Sweden. We repair HDMI ports, stick drift (TMR/Hall Effect), and overheating. Tracked, insured and safe.',
    serviceName: 'Mail-in console & controller repair service via PostNord',
    serviceDesc: 'Repair and upgrade service for gaming consoles (PS5, Xbox, Switch) and controllers via tracked PostNord parcel shipping from Stockholm, Gothenburg and across Sweden. Fixed pricing and 6-month warranty.',
    countryName: 'Sweden',
  },
  faqSchema: [
    {
      question: 'Can I mail in my console or controller from Stockholm or Gothenburg?',
      answer: 'Yes, absolutely! More than 60% of our service requests arrive from customers in Stockholm, Gothenburg, Uppsala, and throughout Sweden. PostNord delivers to our workshop in 1–2 business days. We carry out repairs quickly (often within 24–48 hours) and ship back fully tracked to your nearest pickup point.',
    },
    {
      question: 'Which PostNord shipping service should I use?',
      answer: 'We recommend \'PostNord Skicka Lätt\' (for parcels under 2 kg) or \'PostNord Paket\', easily booked through the PostNord app or postnord.se. Both options are insured and tracked. For controllers, postage is typically 69–99 SEK, and for full-size consoles approx. 135–179 SEK.',
    },
    {
      question: 'How should I package my device to avoid transit damage?',
      answer: 'For controllers: Always use a small sturdy cardboard box with generous layers of bubble wrap so joysticks are not pressed under tension (never ship in padded envelopes alone). For consoles: Use a heavy-duty box with at least 5 cm of cushioning around all six sides. Ship only the console itself – no loose cables are required.',
    },
    {
      question: 'How long does the entire mail-in process take?',
      answer: 'The full turnaround is typically 4–6 business days: 1–2 days delivery to Malmö, 1–2 days repair and testing in our workshop, and 1–2 days tracked return transit back to your local PostNord locker or service point.',
    },
    {
      question: 'How and when do I pay for the repair?',
      answer: 'You pay only once the repair is complete and thoroughly validated! We send photos/videos of the working device alongside payment instructions via Swish or invoice. Once payment is confirmed, your parcel is dispatched immediately.',
    },
  ],
  hero: {
    trustBadge: '📬 MAIL-IN SERVICE NATIONWIDE',
    trustText: 'Ship from Stockholm, Gothenburg & all of Sweden • 6-month warranty',
    titleHtml: 'Mail In Your <span>Console or Controller</span> for Repair',
    leadHtml: 'Living in <strong>Stockholm, Gothenburg, Uppsala, Linköping</strong>, or anywhere else in Sweden? You don\'t need to be based in Malmö to get top-tier repair service! Every single week, satisfied customers ship PlayStation 5s, Xbox Series consoles, Nintendo Switches, and custom pro controllers to our workshop using <strong>PostNord</strong>. We complete repairs swiftly, document the process, and return your device safely packed and tracked.',
    ctaBook: 'BOOK MAIL-IN REPAIR HERE',
    ctaGuide: 'HOW IT WORKS (4 STEPS) ↓',
  },
  steps: {
    titleHtml: 'How It Works: <span>From your postbox to like-new in 4 simple steps</span>',
    subtitle: 'A secure, completely transparent, and straightforward process with updates at every stage:',
    items: [
      {
        num: '01',
        title: 'Book Online',
        desc: 'Complete the form at the bottom of the page. Tell us what you want repaired and where you are shipping from. We reply quickly with fixed pricing and instructions.',
      },
      {
        num: '02',
        title: 'Pack & Ship',
        desc: 'Pack your item safely in a box with bubble wrap. Book tracked postage (e.g. PostNord Skicka Lätt) and drop it off at any PostNord agent.',
      },
      {
        num: '03',
        title: 'We Repair & Test',
        desc: 'We receive your package, complete soldering or servicing (typically in 24–48h), and rigorously test the hardware under load.',
      },
      {
        num: '04',
        title: 'Payment & Return',
        desc: 'Once fully tested, we send video/photo proof of completion. You pay conveniently via Swish or invoice, and we ship it back with tracking.',
      },
    ],
  },
  services: {
    titleHtml: 'Popular Services You Can <span>Mail In</span>',
    subtitle: 'We service all gaming consoles and controllers. Here are our most requested mail-in repairs:',
    cards: [
      {
        tags: [{ text: '🔥 Most Popular', variant: 'popular-tag' }, { text: '⚡ 24h Turnaround', variant: 'service-tag time' }],
        title: 'TMR Stick Upgrade (DualSense & Xbox)',
        price: 'from 449 SEK',
        priceSub: '(PS5 / Xbox Series)',
        desc: 'Eliminate stick drift permanently. We install modern magnetic TMR sensors with zero dead-zone drift and micro-calibration.',
        linkText: 'Learn more about TMR sticks →',
        linkHref: '/tjanster/tmr-sticks/',
      },
      {
        tags: [{ text: '⚡ Microsoldering', variant: 'service-tag bundle-tag' }, { text: '⚡ 24–48h', variant: 'service-tag time' }],
        title: 'HDMI Port Replacement (PS5 & Xbox Series)',
        price: '1 199 SEK',
        priceSub: '(Fixed price)',
        desc: 'Black screen, video artifacts, or broken pins? We microsolder a brand-new original port with reinforced anchors.',
        linkText: 'Learn more about HDMI repair →',
        linkHref: '/tjanster/hdmi-port-byte/',
      },
      {
        tags: [{ text: '❄️ Cooling', variant: 'service-tag bundle-tag' }, { text: '⚡ 24–48h', variant: 'service-tag time' }],
        title: 'Cleaning & Liquid Metal Service',
        price: '649 SEK',
        priceSub: '(PS5 / Xbox Series)',
        desc: 'Does your fan sound like a jet engine? Deep heatsink de-clogging and Liquid Metal rejuvenation (PS5) or premium thermal paste.',
        linkText: 'Learn more about console cleaning →',
        linkHref: '/tjanster/konsolrengoring/',
      },
      {
        tags: [{ text: '🔴 Nintendo', variant: 'service-tag bundle-tag' }, { text: '⚡ 24h', variant: 'service-tag time' }],
        title: 'Joy-Con TMR Upgrade',
        price: '299 SEK',
        priceSub: '(1 pc) / 399 SEK (pair)',
        desc: 'End Joy-Con drift once and for all. We replace old mechanisms with magnetic Hall Effect / TMR sensor modules for pinpoint accuracy.',
        linkText: 'Learn more about Joy-Cons →',
        linkHref: '/tjanster/joycon-reparation/',
      },
      {
        tags: [{ text: '📺 Retro', variant: 'service-tag bundle-tag' }, { text: '⚡ 2–3 days', variant: 'service-tag time' }],
        title: 'Retro & Game Boy / Game Gear',
        price: 'from 199 SEK',
        desc: 'Pokémon cartridge battery swap (199 SEK), SEGA Game Gear full recap (749 SEK), PS1/PS2 joystick repair and GameCube PicoBoot.',
        linkText: 'Learn more about retro →',
        linkHref: '/tjanster/cartridge-batteribyte/',
      },
      {
        tags: [{ text: '🛠️ Custom', variant: 'service-tag bundle-tag' }, { text: '⚡ 24–48h', variant: 'service-tag time' }],
        title: 'Custom Mods & Charging Ports',
        price: 'from 299 SEK',
        desc: 'Mouse-click smart triggers, back buttons, shell swaps, and USB-C conversions for PS4 DualShock 4 or loose PS5 charging ports.',
        linkText: 'Learn more about mods →',
        linkHref: '/tjanster/custom-mods/',
      },
    ],
  },
  promo: {
    badge: '⚡ SKIP THE POSTAL WAIT',
    title: 'Would you rather buy a ready-built controller right away?',
    subtitle: 'In a hurry or want an extra competitive controller on hand? We carry custom PS5 and Xbox controllers pre-fitted with magnetic TMR sensors ready to ship via PostNord today!',
    ctaText: 'SHOP MODDED CONTROLLERS HERE →',
  },
  packguide: {
    title: '📦 Packing Guide: How to Safely Package Electronics',
    subtitle: 'Mailing electronics is completely safe when packed correctly. Follow these straightforward tips to ensure your console or controller arrives in mint condition:',
    controller: {
      title: '🎮 For Handheld Controllers',
      items: [
        'Always use a <strong>small, sturdy cardboard box</strong> – <em>never</em> ship in a padded mailer alone!',
        'Wrap the controller in <strong>at least 2–3 layers of bubble wrap</strong>.',
        'Ensure the thumbsticks are not under constant inward pressure from the box lid.',
        'Fill any void space with craft paper or newspaper so the controller cannot shift inside.',
      ],
    },
    console: {
      title: '🖥️ For Game Consoles (PS5, Xbox, etc.)',
      items: [
        'Use a <strong>heavy-duty double-wall box</strong> (the original retail box works great if turned inside-out or wrapped in brown paper).',
        'Provide at least <strong>5 cm of cushioning material</strong> surrounding the console on all six sides.',
        'Ship <strong>only the console body</strong> – power cords, HDMI cables, and accessories are not needed.',
        'Seal all cardboard seams with wide packing tape in an "H-pattern".',
      ],
    },
    postnordTipHtml: '💡 <strong>Shipping label tip:</strong> Book easily via the PostNord app or at <a href="https://portal.postnord.com/skickadirekt/" target="_blank" rel="noopener noreferrer" style="color: var(--accent); font-weight: 700;">postnord.se/skickadirekt</a>. Choose <em>"Skicka Lätt"</em> for parcels up to 2 kg. You receive a QR code on your phone and don\'t even need a printer – the agent prints your label free!',
  },
  shippingTable: {
    titleHtml: 'What Does Shipping Cost? <span>Transparent Freight Rates</span>',
    colType: 'Package Type',
    colToUs: 'PostNord Inbound to Us',
    colReturn: 'Return Shipping from mkFix',
    rows: [
      {
        type: 'Controller (1–2 pcs)',
        sub: 'PostNord Skicka Lätt (tracked < 1 kg)',
        toUs: 'Approx. 69–79 SEK',
        returnPrice: '79 SEK (tracked)',
      },
      {
        type: 'Console (PS5, Xbox, PS4)',
        sub: 'PostNord Paket (tracked < 10 kg)',
        toUs: 'Approx. 135–179 SEK',
        returnPrice: '149 SEK (tracked)',
      },
      {
        type: 'Game Cartridge',
        sub: 'PostNord Small Tracked',
        toUs: 'Approx. 55–69 SEK',
        returnPrice: '59 SEK (tracked)',
      },
    ],
    note: '* Rates reflect PostNord domestic tariffs within Sweden. mkFix never charges hidden handling or packaging fees!',
  },
  faq: {
    title: 'Frequently Asked Questions About Mail-in Repairs',
    items: [
      {
        q: 'Can I mail in my console or controller from Stockholm or Gothenburg?',
        a: 'Yes, absolutely! More than half of all our repairs arrive from customers in Stockholm, Gothenburg, Uppsala, and the rest of Sweden. PostNord typically delivers in 1–2 business days, and we return parcels just as fast.',
      },
      {
        q: 'How long until I receive it back?',
        a: 'Usually 4–6 business days from the moment you drop it off at your local agent until you can pick it back up. Our internal workshop turnaround is generally 24–48 hours.',
      },
      {
        q: 'How and when do I pay?',
        a: 'You only pay once the repair is completed and tested. We send photo/video verification alongside payment details via Swish or invoice. Once payment is processed, your parcel is returned immediately.',
      },
      {
        q: 'Does the warranty still apply when I send by post?',
        a: 'Yes! You receive the exact same reassuring 6-month performance warranty on all replacement components and labor as over-the-counter customers in Malmö.',
      },
    ],
  },
  form: {
    title: 'Book Your Mail-In Repair',
    subtitle: 'Describe what you need fixed and which city you are mailing from (e.g. Stockholm or Gothenburg). We will get back to you right away with fixed pricing, schedule, and exact shipping address!',
    namePlaceholder: 'Your name*',
    emailPlaceholder: 'Your email*',
    phonePlaceholder: 'Phone (e.g. +46 70-123 45 67)',
    devicePlaceholder: 'Select device or service',
    deviceOptions: [
      { value: 'ps5-kontroll-tmr', label: 'PS5 DualSense (Stick drift / TMR upgrade)' },
      { value: 'ps5-hdmi', label: 'PS5 Console (Broken HDMI port / Black screen)' },
      { value: 'ps5-liquid-metal', label: 'PS5 Console (Fan cleaning & Liquid Metal)' },
      { value: 'xbox-kontroll-tmr', label: 'Xbox Controller (Stick drift / TMR / LB-RB buttons)' },
      { value: 'xbox-series-hdmi', label: 'Xbox Series X/S Console (HDMI port / Cleaning)' },
      { value: 'switch-joycon', label: 'Nintendo Switch / Joy-Con (Stick drift / TMR)' },
      { value: 'retro-gameboy-gear', label: 'Retro (Game Boy, SEGA Game Gear, Cartridge battery)' },
      { value: 'annat-post', label: 'Other device / Multiple items' },
    ],
    openedPlaceholder: 'Have you or another repairer opened the device?*',
    openedYes: 'Yes',
    openedNo: 'No',
    expeditedTitle: 'Expedited / Priority Service',
    expeditedPrice: '+149 SEK',
    expeditedDesc: 'In a hurry or need your device repaired and returned right away? With priority, your repair is serviced directly on the workbench ahead of the standard queue.',
    expeditedCheckboxValue: 'Yes, priority (+149 SEK)',
    messagePlaceholder: 'Describe the issue and where you are sending from (e.g. \'PS5 DualSense with stick drift, shipping from Stockholm\')',
    contactPrefPlaceholder: 'Preferred contact method',
    contactPrefOptions: [
      { value: 'sms', label: 'SMS / Text (Fastest)' },
      { value: 'email', label: 'Email' },
      { value: 'call', label: 'Phone call' },
    ],
    fileLabel: 'Attach photo of the device/damage (optional):',
    submitBtn: 'SUBMIT REPAIR REQUEST',
    sendingText: 'Submitting your request...',
    errorText: 'Something went wrong: ',
    directContactTitle: 'Prefer direct contact before shipping?',
    directContactSub: '(SMS available around the clock!)',
  },
};

export function getSkickaInContent(lang: Locale = 'sv'): SkickaInContent {
  return lang === 'en' ? contentEn : contentSv;
}
