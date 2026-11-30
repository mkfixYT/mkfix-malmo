// src/i18n/pages/services/konsolrengoring.ts
import type { Locale } from '../../config';

export interface KonsolrengoringContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    serviceName: string;
    serviceDesc: string;
  };
  hero: {
    trustBadge: string;
    trustText: string;
    titleHtml: string;
    leadHtml: string;
  };
  benefits: {
    title: string;
    items: string[];
  };
  whatIncluded: {
    title: string;
    text: string;
  };
  cards: {
    tag: string;
    tagStyle: string;
    borderAccent?: boolean;
    title: string;
    descHtml: string;
    price: string;
  }[];
  ctaBtn: string;
  promo: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
}

const contentSv: KonsolrengoringContent = {
  meta: {
    title: 'Konsolrengöring & Byte av Kylpasta Malmö | Tystare Konsol | mkFix',
    description: 'Låter din PS5 eller PS4 som ett jetplan? Vi utför professionell konsolrengöring och byter kylpasta eller Liquid Metal i Malmö för lägre temperaturer, tystare fläkt och längre livslängd.',
    keywords: 'konsolrengöring malmö, byta kylpasta ps5, ps5 liquid metal malmö, ps4 låter som jetplan, rengöra xbox series fläkt, rengöra xbox 360, överhettning konsol fix, tystare playstation, mkfix',
    ogTitle: 'Konsolrengöring & Kylpastabyte i Malmö | mkFix',
    ogDescription: 'Få en tyst och sval konsol igen. Vi rensar damm från fläktar och kylflänsar samt applicerar ny premium kylpasta eller Liquid Metal.',
    serviceName: 'Konsolrengöring & Byte av Kylpasta Malmö',
    serviceDesc: 'Professionell djuprengöring av spelkonsoler (PS5 med Liquid Metal, Xbox Series X/S, PS4, Xbox One, Xbox 360) och byte av kylpasta/flytande metall för tystare konsol och längre livslängd.',
  },
  hero: {
    trustBadge: 'TYST & SVAL KONSOL',
    trustText: 'Professionell service i Malmö',
    titleHtml: 'Konsolrengöring &amp; Byte av <span>Kylpasta</span> i Malmö',
    leadHtml: 'Börjar din spelkonsol låta allt högre under intensiva spelsessioner, eller varnar den för <strong><a href="{overheatingLink}" style="color: #ef4444; text-decoration: underline;">akut överhettning</a></strong>? Med tiden samlar fläktar och kylflänsar på sig damm och den fabriksmonterade kylpastan torkar ut. Hos <strong>mkFix i Malmö</strong> utför vi en noggrann <strong>djuprengöring av konsoler</strong> (PlayStation 5, Xbox Series X/S, PS4, Xbox One, Xbox 360) och applicerar ny <strong>kylpasta eller flytande metall (Liquid Metal)</strong> för maximal kylförmåga och tyst gång.',
  },
  benefits: {
    title: 'Fördelar med konsolrengöring & kylpastabyte:',
    items: [
      '✅ <strong>Tystare fläktljud:</strong> Slipp det störande "jetplansljudet" från fläkten när du spelar tunga spel.',
      '✅ <strong>Bättre kylning:</strong> Sänker arbetstemperaturen på processorn (APU/GPU) markant.',
      '✅ <strong>Förhindrar överhettning:</strong> Eliminerar risken för att konsolen stänger av sig mitt i ett spel.',
      '✅ <strong>Maximerar livslängden:</strong> Hög värme är den största orsaken till att konsolkretsar drabbas av permanent hårdvarufel.',
      '✅ <strong>Stabilare prestanda:</strong> Förhindrar "thermal throttling" där konsolen sänker hastigheten för att inte bli överhettad.',
    ],
  },
  whatIncluded: {
    title: 'Vad ingår i vår konsolservice?',
    text: 'När du lämnar in din konsol hos mkFix i Malmö plockas hela enheten isär säkert. Vi blåser rent fläktar, luftkanaler och kylflänsar med tryckluft och rengör med isopropanol. Därefter avlägsnar vi den torkade gamla kylpastan och lägger på ny premium-kylpasta – eller återställer och applicerar ny Liquid Metal (flytande metall) på PlayStation 5 – för optimal värmeöverföring.',
  },
  cards: [
    {
      tag: 'FLYTANDE METALL',
      tagStyle: 'background: rgba(56, 189, 248, 0.15); color: var(--accent);',
      borderAccent: true,
      title: 'PlayStation 5 (PS5)',
      descHtml: 'Fullständig invändig demontering, djuprengöring av dammfällor, fläkt och kylfläns samt noggrann översyn, rengöring och applicering av <strong>Liquid Metal (flytande metall)</strong> istället för kylpasta mot oxidering och torra fläckar.',
      price: '649 kr',
    },
    {
      tag: 'PREMIUM KYLPASTA',
      tagStyle: 'background: rgba(34, 197, 94, 0.15); color: #22c55e;',
      title: 'Xbox Series X & Series S',
      descHtml: 'Djuprengöring av den massiva kylflänsen, fläkten och luftkanalerna samt byte av uttorkad fabrikspasta mot högpresterande premium-kylpasta för stabil och tyst drift.',
      price: '649 kr',
    },
    {
      tag: 'JETPLAN-FIX',
      tagStyle: 'background: rgba(56, 189, 248, 0.15); color: var(--accent);',
      title: 'PlayStation 4 & PS4 Pro',
      descHtml: 'PS4 är ökänd för att låta som ett jetplan vid belastning. Fullständig demontering, rengöring av kylflänsar och fläkt samt byte av hårdnad kylpasta gör konsolen tyst igen.',
      price: '649 kr',
    },
    {
      tag: 'SVAL DRIFT',
      tagStyle: 'background: rgba(34, 197, 94, 0.15); color: #22c55e;',
      title: 'Xbox One, One S & One X',
      descHtml: 'Invändig service och djuprengöring av damm från fläkt och kylfläns samt byte av torkad kylpasta för svalare komponenter och minskat fläktljud.',
      price: '649 kr',
    },
    {
      tag: 'RETRO SERVICE',
      tagStyle: 'background: rgba(234, 179, 8, 0.15); color: #eab308;',
      title: 'Xbox 360 (Fat, Slim & E)',
      descHtml: 'Service och rengöring samt kylarpastabyte på Microsofts klassiker. Motverkar överhettning, minskar risken för hårdvarufel och förlänger konsolens livslängd.',
      price: '499 kr',
    },
  ],
  ctaBtn: 'BOKA KONSOLRENGÖRING HÄR',
  promo: {
    badge: '📦 BESTÄLL DIREKT ONLINE',
    title: 'Beställ konsolservice direkt i butiken',
    subtitle: 'Du kan lägga din serviceorder direkt online i vår webbutik för snabb hantering. Lämna in på plats i Malmö eller skicka smidigt via PostNord från hela Sverige!',
    ctaText: 'BESTÄLL SERVICEN I WEBBUTIKEN HÄR →',
  },
};

const contentEn: KonsolrengoringContent = {
  meta: {
    title: 'Console Cleaning & Thermal Paste Replacement Malmö | Quiet Console | mkFix',
    description: 'Does your PS5 or PS4 sound like a jet engine? We provide professional console deep cleaning and replace thermal paste or Liquid Metal in Malmö for cooler temperatures, quieter fans, and extended lifespan.',
    keywords: 'console cleaning malmo, replace ps5 thermal paste, ps5 liquid metal malmo, ps4 sounds like jet engine, clean xbox series fan, clean xbox 360, console overheating fix, quieter playstation, mkfix',
    ogTitle: 'Console Deep Cleaning & Thermal Paste Service in Malmö | mkFix',
    ogDescription: 'Restore quiet and cool performance to your console. We clear packed dust from fans and heatsinks, reapplying premium thermal paste or Liquid Metal.',
    serviceName: 'Console Cleaning & Thermal Paste Replacement Malmö',
    serviceDesc: 'Professional console deep cleaning (PS5 Liquid Metal, Xbox Series X/S, PS4, Xbox One, Xbox 360) and thermal paste / liquid metal renewal for quieter operation and long-term reliability.',
  },
  hero: {
    trustBadge: 'QUIET & COOL CONSOLE',
    trustText: 'Professional service in Malmö',
    titleHtml: 'Console Deep Cleaning &amp; <span>Thermal Paste</span> in Malmö',
    leadHtml: 'Is your console getting unbearably loud during intense gaming sessions, or warning you of <strong><a href="{overheatingLink}" style="color: #ef4444; text-decoration: underline;">critical overheating</a></strong>? Over time, fans and heatsinks clog with dense dust and factory paste turns brittle and dry. At <strong>mkFix in Malmö</strong>, we perform thorough <strong>deep cleanings</strong> on PlayStation 5, Xbox Series X/S, PS4, Xbox One and Xbox 360, applying fresh <strong>high-performance thermal paste or Liquid Metal</strong> for maximum cooling efficiency and whisper-quiet gaming.',
  },
  benefits: {
    title: 'Benefits of Console Cleaning & Thermal Paste Service:',
    items: [
      '✅ <strong>Quieter fan operation:</strong> Eliminate the disruptive "jet engine" fan howl during demanding titles.',
      '✅ <strong>Superior heat dissipation:</strong> Dramatically lowers operating temperatures on the APU/GPU silicon.',
      '✅ <strong>Prevents thermal shutdowns:</strong> Keeps your console running smoothly without sudden mid-game crashes.',
      '✅ <strong>Maximizes hardware lifespan:</strong> Excessive heat is the number one cause of permanent motherboard and chip failure.',
      '✅ <strong>Consistent frame rates:</strong> Stops thermal throttling that forces hardware to slow down when running hot.',
    ],
  },
  whatIncluded: {
    title: 'What is included in our console service?',
    text: 'When you drop off your console at mkFix in Malmö, the entire chassis is carefully disassembled. We blast fans, heatsink fins, and internal air ducts clean using compressed air and treat surfaces with isopropyl alcohol. The desiccated old paste is fully removed and replaced with top-tier premium thermal compound – or replenished with fresh Liquid Metal on PlayStation 5 – restoring factory-fresh heat transfer.',
  },
  cards: [
    {
      tag: 'LIQUID METAL',
      tagStyle: 'background: rgba(56, 189, 248, 0.15); color: var(--accent);',
      borderAccent: true,
      title: 'PlayStation 5 (PS5)',
      descHtml: 'Full chassis disassembly, deep cleaning of internal dust catches, blower fan and massive heatsink, plus careful oxidation removal and fresh <strong>Liquid Metal</strong> reapplication to prevent dry spots.',
      price: '649 SEK',
    },
    {
      tag: 'PREMIUM THERMAL PASTE',
      tagStyle: 'background: rgba(34, 197, 94, 0.15); color: #22c55e;',
      title: 'Xbox Series X & Series S',
      descHtml: 'Deep cleaning of the split vapor chamber/heatsink, fan blades and air channels, accompanied by replacing dried-out factory paste with high-conductivity compound for quiet sessions.',
      price: '649 SEK',
    },
    {
      tag: 'JET ENGINE FIX',
      tagStyle: 'background: rgba(56, 189, 248, 0.15); color: var(--accent);',
      title: 'PlayStation 4 & PS4 Pro',
      descHtml: 'The PS4 is notorious for loud fans under heavy load. Full teardown, heatsink decrapification, and replacing rock-hard thermal paste brings whisper-quiet operation back to your console.',
      price: '649 SEK',
    },
    {
      tag: 'COOL PERFORMANCE',
      tagStyle: 'background: rgba(34, 197, 94, 0.15); color: #22c55e;',
      title: 'Xbox One, One S & One X',
      descHtml: 'Complete internal cleaning of dust bunnies from fan assembly and heatsinks, plus fresh thermal paste to keep temperatures low and prevent hardware wear.',
      price: '649 SEK',
    },
    {
      tag: 'RETRO SERVICE',
      tagStyle: 'background: rgba(234, 179, 8, 0.15); color: #eab308;',
      title: 'Xbox 360 (Fat, Slim & E)',
      descHtml: 'Internal service, dust removal, and thermal paste rejuvenation on Microsoft classic consoles. Combats overheating and extends retro console lifespan for years.',
      price: '499 SEK',
    },
  ],
  ctaBtn: 'BOOK CONSOLE CLEANING HERE',
  promo: {
    badge: '📦 ORDER DIRECTLY ONLINE',
    title: 'Order Console Service Directly in Our Web Shop',
    subtitle: 'Place your service order directly in our online shop for prompt processing. Drop it off at our Malmö workshop or mail it safely via PostNord from anywhere in Sweden!',
    ctaText: 'ORDER SERVICE IN SHOP HERE →',
  },
};

export function getKonsolrengoringContent(lang: Locale = 'sv'): KonsolrengoringContent {
  return lang === 'en' ? contentEn : contentSv;
}
