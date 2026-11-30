// src/i18n/pages/shop.ts
import { getLocalizedPath, type Locale } from '../config';

export interface ShopIndexContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    canonicalUrl: string;
    schemaTitle: string;
    schemaDescription: string;
  };
  hero: {
    badge: string;
    subBadge: string;
    titleHtml: string;
    leadHtml: string;
    perks: { icon: string; text: string }[];
  };
  tradein: {
    badge: string;
    title: string;
    descHtml: string;
    btnText: string;
    btnLink: string;
    subtext: string;
  };
  filters: {
    all: string;
    controllers: string;
    parts: string;
    consoles: string;
  };
  card: {
    photosCount: (count: number) => string;
    categoryTag: Record<string, string>;
    viewDetails: string;
    status: Record<string, string>;
    currency: string;
  };
  howItWorks: {
    title: string;
    intro: string;
    steps: { num: string; title: string; desc: string }[];
    repairCta: {
      text: string;
      linkText: string;
    };
  };
}

export function getShopIndexContent(lang: Locale): ShopIndexContent {
  const isEn = lang === 'en';

  return {
    meta: {
      title: isEn
        ? 'Shop & Product Gallery | Controllers, Consoles & Spare Parts | mkFix Malmö'
        : 'Butik & Produktgalleri | Kontroller, Konsoler & Reservdelar | mkFix Malmö',
      description: isEn
        ? 'Buy custom-modded controllers with Hall Effect & TMR sensors, refurbished consoles, and genuine spare parts. Tested in Malmö. 6-month warranty!'
        : 'Köp färdigmoddade kontroller med TMR-sensorer, renoverade konsoler, äkta reservdelar och elektronikkomponenter. Testade i Malmö-verkstan. 6 månaders garanti!',
      keywords: isEn
        ? 'buy refurbished controller, ps5 dualsense tmr, k-silver tmr parts, nintendo switch joy-con, hall effect controller, mkfix shop malmo'
        : 'köpa laga handkontroll, ps5 dualsense tmr, k-silver tmr reservdelar, nintendo switch joy-con, sega game gear recap kit, cr2025 batteribyte pokemon, mkfix butik malmö',
      ogTitle: isEn
        ? 'mkFix Shop & Gallery | Controllers & Spare Parts'
        : 'mkFix Butik & Produktgalleri | Kontroller & Reservdelar',
      ogDescription: isEn
        ? 'Hand-built drift-free controllers, thoroughly tested spare parts, and retro consoles. 6-month warranty & fast delivery.'
        : 'Handbyggda och driftfria kontroller, noggrant testade reservdelar och retrokonsoler. 6 mån garanti & snabb leverans.',
      canonicalUrl: isEn ? 'https://mkfix.se/en/produkter/' : 'https://mkfix.se/produkter/',
      schemaTitle: isEn
        ? 'mkFix Shop & Product Gallery | Controllers, Consoles & Parts'
        : 'mkFix Butik & Produktgalleri | Kontroller, Konsoler & Reservdelar',
      schemaDescription: isEn
        ? 'Buy custom-built TMR controllers, refurbished retro consoles and quality spare parts in Malmö.'
        : 'Köp färdigmoddade TMR-handkontroller, renoverade retrokonsoler och kvalitativa reservdelar i Malmö.',
    },
    hero: {
      badge: isEn ? 'MKFIX SHOP' : 'MKFIX BUTIK',
      subBadge: isEn ? 'Tested & quality assured in our workshop' : 'Testat & kvalitetssäkrat i verkstaden',
      titleHtml: isEn
        ? 'mkFix <span>Shop &amp; Gallery</span>'
        : 'mkFix <span>Butik &amp; Galleri</span>',
      leadHtml: isEn
        ? 'Here you will find pre-modded controllers equipped with magnetic Hall Effect &amp; TMR sensors, inspected retro consoles, and carefully selected spare parts. Every unit is meticulously soldered, calibrated, and tested in our Malmö workshop with a <strong>6-month warranty</strong>.'
        : 'Här hittar du färdigmoddade handkontroller med magnetiska TMR-sensorer, testade retrokonsoler och noga utvalda reservdelar. Varje enhet är noggrant lödd, kalibrerad och testad i vår Malmö-verkstad med <strong>6 månaders garanti</strong>.',
      perks: [
        {
          icon: '⚡',
          text: isEn ? 'Fast shipping / Local pick-up in Malmö' : 'Snabb leverans / Hämtning i Malmö',
        },
        {
          icon: '🛡️',
          text: isEn ? '6-month full function warranty' : '6 månaders funktionsgaranti',
        },
        {
          icon: '💬',
          text: isEn ? 'Easy order via SMS, Email & Swish / Bank' : 'Smidig beställning via SMS & Swish',
        },
      ],
    },
    tradein: {
      badge: isEn ? '♻️ WE BUY YOUR CONTROLLERS & TRADE-IN' : '♻️ VI KÖPER DINA KONTROLLER & INBYTE',
      title: isEn
        ? 'Have old or broken controllers lying around? Sell them to us!'
        : 'Har du gamla eller trasiga kontroller liggande? Sälj dem till oss!',
      descHtml: isEn
        ? 'We buy controllers for PS5, Xbox, Switch, and retro consoles – broken with stick drift or working. Get <strong>instant cash via Swish / Bank transfer</strong> or trade in your old controller for an <strong>extra discount</strong> on a new TMR-modded unit!'
        : 'Vi köper in handkontroller för PS5, Xbox, Switch och retro – defekta med stick drift eller fungerande. Få <strong>pengar via Swish</strong> samma dag eller byt in din gamla kontroll för <strong>extra rabatt</strong> på en ny TMR-moddad enhet!',
      btnText: isEn ? 'VIEW PRICE LIST & SELL HERE →' : 'SE PRISLISTA & SÄLJ HÄR →',
      btnLink: getLocalizedPath('/vi-koper-kontroller', lang),
      subtext: isEn ? 'Or text +46 79-032 06 05 directly' : 'Eller SMS:a 079-032 06 05 direkt',
    },
    filters: {
      all: isEn ? 'All products' : 'Alla produkter',
      controllers: isEn ? '🎮 Controllers' : '🎮 Handkontroller',
      parts: isEn ? '🔧 Spare Parts' : '🔧 Reservdelar',
      consoles: isEn ? '🕹️ Consoles & Accessories' : '🕹️ Konsoler & Tillbehör',
    },
    card: {
      photosCount: (count: number) => (isEn ? `📷 ${count} photos` : `📷 ${count} bilder`),
      categoryTag: {
        kontroller: isEn ? '🎮 Controller' : '🎮 Handkontroll',
        reservdelar: isEn ? '🔧 Spare part' : '🔧 Reservdel',
        konsoler: isEn ? '🕹️ Console' : '🕹️ Konsol',
        tillbehor: isEn ? '🔌 Accessory' : '🔌 Tillbehör',
      },
      viewDetails: isEn ? 'View details & photos →' : 'Se detaljer & bilder →',
      status: {
        in_stock: isEn ? 'In stock' : 'I lager',
        few_left: isEn ? 'Few left' : 'Få kvar',
        made_to_order: isEn ? 'Made to order' : 'Beställningsvara',
        sold_out: isEn ? 'Sold out' : 'Slut i lager',
      },
      currency: isEn ? 'SEK' : 'kr',
    },
    howItWorks: {
      title: isEn ? '🛒 How to buy from the mkFix workshop?' : '🛒 Hur handlar jag i mkFix-butiken?',
      intro: isEn
        ? 'We skip complicated checkout forms and high transaction fees. Buy directly from our workshop:'
        : 'Vi skippar krångliga betallösningar och kortavgifter. Här handlar du direkt av verkstan:',
      steps: [
        {
          num: '1',
          title: isEn ? 'Choose item' : 'Välj föremål',
          desc: isEn
            ? 'Click on the controller or spare part you want and review the high-resolution photos.'
            : 'Klicka in på den produkt eller reservdel du är intresserad av och kolla igenom bilderna.',
        },
        {
          num: '2',
          title: isEn ? 'Order via SMS or Email' : 'Klicka på Köp via SMS',
          desc: isEn
            ? 'Each product page has a direct button with a prefilled message (or call / email us).'
            : 'Varje produktsida har en direkt SMS-knapp med förifyllt meddelande (eller ring / mejla).',
        },
        {
          num: '3',
          title: isEn ? 'Pay & Receive' : 'Swisha & Ta emot',
          desc: isEn
            ? 'Pay seamlessly with Swish or bank transfer. Pick up in Malmö or get tracked delivery via PostNord within 24–48 hours.'
            : 'Betala enkelt med Swish. Hämta direkt på plats i Malmö eller få spårbart paket via PostNord inom 24-48 timmar.',
        },
      ],
      repairCta: {
        text: isEn ? 'Would you rather have us repair your own controller?' : 'Vill du hellre att vi lagar din egen kontroll?',
        linkText: isEn ? 'Book a repair instead →' : 'Boka reparation istället →',
      },
    },
  };
}

export interface ProductDetailContent {
  breadcrumbs: {
    home: string;
    shop: string;
  };
  gallery: {
    clickToZoom: string;
    zoomButtonText: string;
    zoomAria: string;
    hintMultiple: string;
    hintSingle: string;
    lightboxAria: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
  };
  info: {
    categoryLabels: Record<string, string>;
    conditionLabel: string;
    saveBadge: (diff: number, currency: string) => string;
    vatIncluded: string;
    orderTitle: string;
    orderSubtitle: string;
    smsButtonText: (phone: string) => string;
    callButtonText: string;
    emailButtonText: string;
    deliveryPerks: { icon: string; title: string; text: string }[];
    tradeinCallout: {
      title: string;
      descHtml: string;
      linkText: string;
      linkUrl: string;
    };
    thumbcapCallout: {
      title: string;
      descHtml: string;
      linkText: string;
    };
  };
  tabs: {
    descTitle: string;
    featuresTitle: string;
    specsTitle: string;
    statusLabel: string;
    warrantyLabel: string;
    whyMkfixTitle: string;
    whyMkfixText: string;
  };
  related: {
    title: string;
    viewAll: (count: number) => string;
  };
  templates: {
    smsBody: (title: string, price: number, currency: string) => string;
    mailSubject: (title: string) => string;
    mailBody: (title: string, price: number, currency: string) => string;
  };
  statusTextMap: Record<string, string>;
  currency: string;
}

export function getProductDetailContent(lang: Locale): ProductDetailContent {
  const isEn = lang === 'en';
  const currency = isEn ? 'SEK' : 'kr';

  return {
    breadcrumbs: {
      home: isEn ? 'Home' : 'Hem',
      shop: isEn ? 'Shop & Gallery' : 'Butik & Galleri',
    },
    gallery: {
      clickToZoom: isEn ? 'Click to enlarge image' : 'Klicka för att förstora bilden',
      zoomButtonText: isEn ? 'Click to enlarge' : 'Klicka för att förstora',
      zoomAria: isEn ? 'Enlarge image and open lightbox viewer' : 'Förstora bild och öppna bildvisare',
      hintMultiple: isEn ? '🔍 Click image to enlarge • Switch images using thumbnails' : '🔍 Klicka på bilden för att förstora • Byt bild via miniatyrerna',
      hintSingle: isEn ? '🔍 Click image to enlarge' : '🔍 Klicka på bilden för att förstora',
      lightboxAria: isEn ? 'Enlarged image viewer' : 'Förstorad bildvisning',
      closeAria: isEn ? 'Close image viewer (Esc)' : 'Stäng bildvisning (Esc)',
      prevAria: isEn ? 'Previous image (Left arrow)' : 'Föregående bild (Vänsterpil)',
      nextAria: isEn ? 'Next image (Right arrow)' : 'Nästa bild (Högerpil)',
    },
    info: {
      categoryLabels: {
        kontroller: isEn ? '🎮 Controller' : '🎮 Handkontroll',
        reservdelar: isEn ? '🔧 Spare part' : '🔧 Reservdel',
        konsoler: isEn ? '🕹️ Retro & Console' : '🕹️ Retro & Konsol',
        tillbehor: isEn ? '🔌 Accessory' : '🔌 Tillbehör',
      },
      conditionLabel: isEn ? 'Condition:' : 'Skick:',
      saveBadge: (diff: number, curr: string) => (isEn ? `Save ${diff} ${curr}` : `Spara ${diff} ${curr}`),
      vatIncluded: isEn ? 'Incl. VAT' : 'Inkl. moms',
      orderTitle: isEn ? 'Order or reserve this item' : 'Beställ eller boka föremålet',
      orderSubtitle: isEn
        ? 'Contact the workshop directly for quickest purchase & Swish / invoice:'
        : 'Kontakta verkstan direkt för snabbaste köp och Swish:',
      smsButtonText: (phone: string) => (isEn ? `BUY VIA SMS (${phone})` : `KÖP VIA SMS (${phone})`),
      callButtonText: isEn ? '📞 Call workshop' : '📞 Ring verkstan',
      emailButtonText: isEn ? '✉️ Email' : '✉️ E-post',
      deliveryPerks: [
        {
          icon: '📍',
          title: isEn ? 'Pick-up:' : 'Avhämtning:',
          text: isEn ? 'Free local pick-up in Malmö by appointment.' : 'Gratis upphämtning i Malmö efter överenskommelse.',
        },
        {
          icon: '🚚',
          title: isEn ? 'Shipping:' : 'Frakt:',
          text: isEn ? 'Tracked and secure delivery via PostNord (59 SEK).' : 'Skickas spårbart och säkert med PostNord (59 kr).',
        },
        {
          icon: '💵',
          title: isEn ? 'Payment:' : 'Betalning:',
          text: isEn ? 'Swish or bank transfer upon order or pick-up.' : 'Swish vid köp eller överlämning.',
        },
      ],
      tradeinCallout: {
        title: isEn ? 'Trade in your old controller & save money' : 'Byt in din gamla kontroll & spara pengar',
        descHtml: isEn
          ? 'Have a defective or old controller? Trade it in and get up to <strong>100–380 SEK discount</strong> on this unit!'
          : 'Har du en defekt eller gammal kontroll? Byt in den och få upp till <strong>100–380 kr rabatt</strong> på denna enhet!',
        linkText: isEn ? 'See trade-in values here →' : 'Se inbytesvärden här →',
        linkUrl: getLocalizedPath('/vi-koper-kontroller', lang),
      },
      thumbcapCallout: {
        title: isEn ? 'Would you rather have us replace them for you?' : 'Vill du hellre att vi utför bytet åt dig?',
        descHtml: isEn
          ? 'Drop off in Malmö or ship via PostNord – we replace your thumbsticks for only <strong>99 SEK</strong> including new thumbsticks and labor!'
          : 'Lämna in i Malmö eller skicka via PostNord – vi byter ut dina spakhattar för endast <strong>99 kr</strong> inklusive nya spakhattar och montering!',
        linkText: isEn ? 'Book replacement here (99 SEK) →' : 'Boka byte här (99 kr) →',
      },
    },
    tabs: {
      descTitle: isEn ? 'Description & Information' : 'Beskrivning & Information',
      featuresTitle: isEn ? 'Key Features & Highlights:' : 'Höjdpunkter & Egenskaper:',
      specsTitle: isEn ? 'Technical Specifications' : 'Tekniska Specifikationer',
      statusLabel: isEn ? 'Stock status' : 'Lagerstatus',
      warrantyLabel: isEn ? 'Warranty' : 'Garanti',
      whyMkfixTitle: isEn ? 'Why buy from mkFix?' : 'Varför handla av mkFix?',
      whyMkfixText: isEn
        ? 'All controllers and components are inspected, soldered, and calibrated with professional workshop equipment. We frequently document our repair and modding work on YouTube and guarantee the highest standard.'
        : 'Alla kontroller och delar inspekteras och löds med professionell verkstadsutrustning. Vi dokumenterar ofta arbetet på YouTube-kanalen och garanterar högsta möjliga standard.',
    },
    related: {
      title: isEn ? 'More items in the shop' : 'Fler föremål i butiken',
      viewAll: (count: number) => (isEn ? `View all products (${count}) →` : `Visa alla produkter (${count}) →`),
    },
    templates: {
      smsBody: (title: string, price: number, curr: string) =>
        isEn
          ? `Hi mkFix! I would like to buy "${title}" (${price} ${curr}). Is it available for pick-up/shipping?`
          : `Hej mkFix! Jag vill köpa "${title}" (${price} kr). Finns den tillgänglig för avhämtning/frakt?`,
      mailSubject: (title: string) => (isEn ? `Order: ${title}` : `Köp: ${title}`),
      mailBody: (title: string, price: number, curr: string) =>
        isEn
          ? `Hi mkFix!\n\nI would like to order "${title}" for ${price} ${curr}.\n\nPreferred delivery method (Local pick-up in Malmö or PostNord tracked shipping):\nName:\nPhone:\nShipping address (if shipping):`
          : `Hej mkFix!\n\nJag vill köpa "${title}" för ${price} kr.\n\nÖnskat leveranssätt (avhämtning i Malmö eller PostNord spårbart):\nMitt namn:\nTelefon:\nAdress (vid frakt):`,
    },
    statusTextMap: {
      in_stock: isEn ? 'In stock' : 'I lager',
      few_left: isEn ? 'Few in stock' : 'Få i lager',
      made_to_order: isEn ? 'Made to order' : 'Beställningsvara',
      sold_out: isEn ? 'Sold out' : 'Slut i lager',
    },
    currency,
  };
}
