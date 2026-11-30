// src/i18n/pages/services/joycon.ts
import type { Locale } from '../../config';

export interface JoyconContent {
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
  cards: {
    tag?: string;
    tagClass?: string;
    title: string;
    desc: string;
    price: string;
  }[];
  ctaBtn: string;
  sellNoticeHtml: string;
  promo: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
}

const contentSv: JoyconContent = {
  meta: {
    title: 'Laga Joy-Con Drift Malmö | TMR Uppgradering & Lås | mkFix',
    description: 'Laga dina Nintendo Switch Joy-Cons permanent i Malmö! Vi byter ut drifftande joysticks mot magnetiska TMR-sensorer som aldrig slits ut. Snabb service med garanti.',
    keywords: 'laga joycon malmö, joycon drift reparation, nintendo switch joystick byte, TMR joycon upgrade, laga switch kontroll, metallås joycon, mkfix',
    ogTitle: 'Laga Nintendo Switch Joy-Con Drift i Malmö | mkFix',
    ogDescription: 'Permanent fix för Joy-Con drift med magnetisk TMR-teknik. Byte utförs snabbt i Malmö.',
    serviceName: 'Nintendo Switch Joy-Con Reparation & TMR Uppgradering Malmö',
    serviceDesc: 'Fixa Nintendo Switch Joy-Con drift permanent med magnetiska TMR-sticks i Malmö. Vi byter även spännen (metal latches) och laddskenor.',
  },
  hero: {
    trustBadge: 'PERMANENT TMR-FIX',
    trustText: 'Specialist-service i Malmö',
    titleHtml: 'Laga <span>Joy-Con Drift</span> med TMR-teknik i Malmö',
    leadHtml: 'Åker din karaktär iväg av sig själv i Zelda eller Mario Kart? <strong>Joy-Con drift</strong> är det absolut vanligaste problemet på Nintendo Switch. Istället för att köpa dyra nya Joy-Cons som drabbas av samma fel igen, kan du hos <strong>mkFix i Malmö</strong> uppgradera dina Joy-Cons med magnetiska <strong>TMR-sensorer</strong>!',
  },
  benefits: {
    title: 'Fördelar med TMR Joy-Con Uppgradering & Reparation:',
    items: [
      '✅ <strong>Aldrig mer stick drift:</strong> TMR (Tunnel Magnetoresistance) använder magnetisk avläsning utan mekanisk friktion.',
      '✅ <strong>Spara pengar:</strong> Att reparera kostar en bråkdel av vad ett nytt Joy-Con-par kostar i butik.',
      '✅ <strong>Högre precision:</strong> Ger exakt respons och jämnare centrering i alla spel.',
      '✅ <strong>Låg strömförbrukning:</strong> TMR drar extremt lite batteri jämfört med äldre tekniker.',
      '✅ <strong>Metallås (Metal Latch):</strong> Vi kan samtidigt byta ut plastspännet som gör att Joy-Cons glider av konsolen till ett hållbart spänne i metall.',
    ],
  },
  cards: [
    {
      tag: '⚡ Ca 30-45 min',
      tagClass: 'service-tag time',
      title: 'TMR Joy-Con Upgrade (Enskild)',
      desc: 'Byte till magnetisk TMR-joystick på en vänster- eller höger-Joy-Con. Inklusive kalibrering.',
      price: '299 kr / st',
    },
    {
      tag: '✓ Paketpris',
      tagClass: 'service-tag save-tag',
      title: 'TMR Joy-Con Upgrade (Par - V+H)',
      desc: 'Uppgradera båda dina Joy-Cons samtidigt till magnetiska TMR-sensorer och få paketrabatt.',
      price: '399 kr för båda',
    },
    {
      title: 'Metal Latch & Skene-reparation',
      desc: 'Glider dina Joy-Cons loss från konsolen utan att du trycker på knappen? Vi byter ut de utslitna plastlåsen mot hållbara metallås.',
      price: '199 kr / par',
    },
  ],
  ctaBtn: 'BOKA JOY-CON REPARATION HÄR',
  sellNoticeHtml: 'Vill du hellre sälja dina trasiga Joy-Cons? <a href="{link}" style="color: var(--accent); font-weight: 700;">Vi köper dem – se priser här →</a>',
  promo: {
    badge: '🔧 FÖR DIG SOM MEKAR SJÄLV',
    title: 'Köp TMR-moduler för Nintendo Switch i butiken',
    subtitle: 'Vill du hellre byta joysticks själv hemma? Vi säljer samma testade och driftsäkra K-Silver TMR-moduler som vi använder i verkstaden. Enkla att montera och 100% säkrade mot drift!',
    ctaText: 'KÖP TMR JOY-CON MODULER HÄR →',
  },
};

const contentEn: JoyconContent = {
  meta: {
    title: 'Fix Nintendo Switch Joy-Con Drift Malmö | TMR Upgrade & Latches | mkFix',
    description: 'Fix your Nintendo Switch Joy-Cons permanently in Malmö! We replace drifting joysticks with magnetic TMR sensors that never wear out. Fast service with warranty.',
    keywords: 'fix joycon malmo, joycon drift repair, nintendo switch joystick replacement, TMR joycon upgrade, switch controller fix, metal latch joycon, mkfix',
    ogTitle: 'Repair Nintendo Switch Joy-Con Drift in Malmö | mkFix',
    ogDescription: 'Permanent fix for Joy-Con drift using magnetic TMR tech. Fast turnaround in Malmö.',
    serviceName: 'Nintendo Switch Joy-Con Repair & TMR Upgrade Malmö',
    serviceDesc: 'Fix Nintendo Switch Joy-Con drift permanently with magnetic TMR sticks in Malmö. We also replace plastic locks with durable metal latches and fix rail connectors.',
  },
  hero: {
    trustBadge: 'PERMANENT TMR FIX',
    trustText: 'Specialist service in Malmö',
    titleHtml: 'Fix <span>Joy-Con Drift</span> with TMR Tech in Malmö',
    leadHtml: 'Does your character walk off on their own in Zelda or Mario Kart? <strong>Joy-Con drift</strong> is by far the most common problem on Nintendo Switch. Instead of spending money on expensive replacements that will drift again, upgrade your Joy-Cons at <strong>mkFix in Malmö</strong> with magnetic <strong>TMR sensors</strong>!',
  },
  benefits: {
    title: 'Benefits of a TMR Joy-Con Upgrade & Repair:',
    items: [
      '✅ <strong>Never drift again:</strong> TMR (Tunneling Magnetoresistance) uses contact-free magnetic sensing with zero friction wear.',
      '✅ <strong>Save money:</strong> A professional repair costs a fraction of buying a new pair of Joy-Cons.',
      '✅ <strong>Pinpoint accuracy:</strong> Provides crisp, instant response and tight stick recentering across all games.',
      '✅ <strong>Ultra-low battery draw:</strong> TMR consumes less power than older Hall-effect designs.',
      '✅ <strong>Metal Latches:</strong> We can also replace the worn plastic buckles that cause Joy-Cons to slide off the console with durable metal latches.',
    ],
  },
  cards: [
    {
      tag: '⚡ Approx. 30–45 min',
      tagClass: 'service-tag time',
      title: 'TMR Joy-Con Upgrade (Single)',
      desc: 'Replacement with a magnetic TMR joystick module on either left or right Joy-Con. Includes micro-calibration.',
      price: '299 SEK each',
    },
    {
      tag: '✓ Bundle Deal',
      tagClass: 'service-tag save-tag',
      title: 'TMR Joy-Con Upgrade (Pair - L+R)',
      desc: 'Upgrade both your Joy-Cons at the same time to magnetic TMR sensors and enjoy bundle savings.',
      price: '399 SEK for both',
    },
    {
      title: 'Metal Latch & Rail Repair',
      desc: 'Do your Joy-Cons slide right off the console without pressing the release button? We replace the worn plastic tabs with durable metal latches.',
      price: '199 SEK / pair',
    },
  ],
  ctaBtn: 'BOOK JOY-CON REPAIR HERE',
  sellNoticeHtml: 'Would you rather sell your broken Joy-Cons? <a href="{link}" style="color: var(--accent); font-weight: 700;">We buy them – check our cash offers here →</a>',
  promo: {
    badge: '🔧 DIY REPAIR PARTS',
    title: 'Buy Nintendo Switch TMR Modules in Our Shop',
    subtitle: 'Prefer to swap joysticks yourself at home? We sell the exact same tested K-Silver TMR modules that we install in our workshop. Easy to install and 100% drift-proof!',
    ctaText: 'BUY TMR JOY-CON MODULES HERE →',
  },
};

export function getJoyconContent(lang: Locale = 'sv'): JoyconContent {
  return lang === 'en' ? contentEn : contentSv;
}
