// src/i18n/pages/services/elektronik.ts
import type { Locale } from '../../config';

export interface ElektronikContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
  };
  hero: {
    trustBadge: string;
    trustText: string;
    titleHtml: string;
    p1Html: string;
    p2Html: string;
  };
  cards: {
    icon: string;
    title: string;
    desc: string;
  }[];
  whyUs: {
    title: string;
    introHtml: string;
    items: string[];
  };
  bottom: {
    title: string;
    desc: string;
    ctaBtn: string;
  };
}

const contentSv: ElektronikContent = {
  meta: {
    title: 'Elektronikreparation & Precisionslödning Malmö | mkFix',
    description: 'Laga din elektronik i Malmö hos mkFix. Vi utför avancerad precisionslödning, lagar kretskort, byter kontakter och ger dina prylar nytt liv istället för att slänga dem.',
    keywords: 'elektronikreparation malmö, laga kretskort, lödning malmö, laga hörlurar, reparation hushållsmaskiner, mikrolödning, mkfix',
    ogTitle: 'Elektronikreparation & Mikrolödning Malmö | mkFix',
    ogDescription: 'Vi lagar kretskort, hörlurar, hushållsmaskiner och elektronik på komponentnivå i Malmö.',
  },
  hero: {
    trustBadge: 'PRECISIONSLÖDNING',
    trustText: 'Vi lagar det andra slänger',
    titleHtml: 'Tekniken har stannat – <span>mkFix</span> får den att rulla igen',
    p1Html: 'Har din favoritmaskin slutat fungera? Ofta handlar det om en liten komponent, en lös lödning eller en trasig kontakt. Istället för att köpa nytt och belasta miljön (och plånboken), kan vi på <strong>mkFix i Malmö</strong> ofta laga enheten på komponentnivå.',
    p2Html: 'Vi specialiserar oss på <strong>mikrolödning</strong> och avancerad felsökning som vanliga verkstäder ofta säger nej till.',
  },
  cards: [
    {
      icon: '🎸',
      title: 'Ljud & Hi-Fi',
      desc: 'Sprakande reglage, döda kanaler eller trasiga hörlursuttag? Vi lagar förstärkare, hörlurar och annan ljudutrustning.',
    },
    {
      icon: '☕',
      title: 'Småmaskiner',
      desc: 'Kaffemaskiner, köksutrustning eller robotdammsugare. Om det finns ett kretskort i den, finns det en chans att den går att rädda.',
    },
    {
      icon: '🔌',
      title: 'Kontakter & Portar',
      desc: 'Trasiga USB-portar, strömkontakter (DC-jacks) eller HDMI-anslutningar på allt från bärbara datorer till skärmar.',
    },
    {
      icon: '🔋',
      title: 'Batteribyten',
      desc: 'Gäller mer än bara handkontroller! Vi byter batterier i allt från rakapparater till eltandborstar och bärbar elektronik.',
    },
  ],
  whyUs: {
    title: 'Varför mkFix?',
    introHtml: 'Många väljer oss för att vi faktiskt jobbar <em>i mikroskop</em>. Det betyder att vi kan se sprickor i lödningar som inte syns med blotta ögat.',
    items: [
      '🔍 <strong>Felsökning på komponentnivå:</strong> Vi byter hellre ut ett motstånd för 5 kr än ett helt kretskort för 2000 kr.',
      '🎥 <strong>Transparens:</strong> Precis som med våra kontroller kan vi dokumentera reparationen så du ser exakt vad som gjorts.',
      '♻️ <strong>Hållbarhet:</strong> Vi brinner för "Right to Repair". Att laga är alltid bättre än att slänga.',
    ],
  },
  bottom: {
    title: 'Har du ett projekt åt oss?',
    desc: 'Ingen uppgift är för märklig. Vi har lagat allt från fjärrkontroller till bilnycklar och smarta hem-hubbar.',
    ctaBtn: 'FÅ ETT PRISFÖRSLAG',
  },
};

const contentEn: ElektronikContent = {
  meta: {
    title: 'Electronics Repair & Precision Microsoldering Malmö | mkFix',
    description: 'Repair your electronics in Malmö at mkFix. We perform component-level microsoldering, repair circuit boards, replace damaged ports, and restore devices instead of discarding them.',
    keywords: 'electronics repair malmo, circuit board repair, soldering malmo, headphone repair, appliance repair, microsoldering, mkfix',
    ogTitle: 'Electronics Repair & Microsoldering Malmö | mkFix',
    ogDescription: 'We repair circuit boards, audio gear, small appliances, and electronics at the component level in Malmö.',
  },
  hero: {
    trustBadge: 'PRECISION MICROSOLDERING',
    trustText: 'We fix what others discard',
    titleHtml: 'Device stopped working? <span>mkFix</span> gets it running again',
    p1Html: 'Has your favorite gadget or appliance given up? Often the culprit is a single burned capacitor, a cracked solder joint, or a stripped power jack. Instead of replacing the device and producing electronic waste, <strong>mkFix in Malmö</strong> repairs hardware at the component level.',
    p2Html: 'We specialize in <strong>microsoldering</strong> and deep-circuit diagnostics that conventional repair shops refuse to touch.',
  },
  cards: [
    {
      icon: '🎸',
      title: 'Audio & Hi-Fi',
      desc: 'Crackling potentiometers, dead audio channels, or damaged 3.5mm/quarter-inch jacks? We repair amplifiers, headphones, and audio synthesizers.',
    },
    {
      icon: '☕',
      title: 'Small Appliances',
      desc: 'Espresso machines, kitchen gadgets, or robotic vacuums. If it has a printed circuit board inside, there is an excellent chance it can be rescued.',
    },
    {
      icon: '🔌',
      title: 'Connectors & Ports',
      desc: 'Snapped USB-C ports, loose DC power barrels, or torn HDMI connectors across laptops, displays, and consumer electronics.',
    },
    {
      icon: '🔋',
      title: 'Battery Replacements',
      desc: 'More than just gamepads! We desolder and replace rechargeable Li-ion and NiMH batteries in shavers, toothbrushes, and handheld electronics.',
    },
  ],
  whyUs: {
    title: 'Why choose mkFix?',
    introHtml: 'Customers trust us because our benchwork is performed <em>under high-power optical microscopes</em>. We detect hair-thin PCB micro-fractures invisible to the naked eye.',
    items: [
      '🔍 <strong>Component-level repairs:</strong> We prefer replacing a 5 SEK surface-mount resistor over forcing a 2,000 SEK full PCB swap.',
      '🎥 <strong>Transparency:</strong> We document microscope repairs with crisp photos so you see exactly what was restored.',
      '♻️ <strong>Sustainability:</strong> We believe in the Right to Repair. Fixing what you own is always better for the planet.',
    ],
  },
  bottom: {
    title: 'Have a repair project for us?',
    desc: 'No challenge is too unusual. We have restored everything from key fobs and vintage remote controls to smart home zigbee hubs.',
    ctaBtn: 'GET A REPAIR QUOTE',
  },
};

export function getElektronikContent(lang: Locale = 'sv'): ElektronikContent {
  return lang === 'en' ? contentEn : contentSv;
}
