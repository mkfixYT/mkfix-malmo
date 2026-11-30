// src/i18n/pages/services/xbox360.ts
import type { Locale } from '../../config';

export interface Xbox360Content {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
  };
  hero: {
    titleHtml: string;
    p1Html: string;
    h2: string;
    p2: string;
  };
  benefits: {
    title: string;
    items: string[];
  };
  techExplained: {
    title: string;
    text: string;
  };
  when: {
    title: string;
    intro: string;
    items: string[];
  };
  ctaBtn: string;
  promo: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
}

const contentSv: Xbox360Content = {
  meta: {
    title: 'Xbox 360 Hall Effect Uppgradering & Kalibrering | mkFix',
    description: 'Gör din Xbox 360-kontroll permanent driftfri! Vi uppgraderar till magnetiska Hall Effect-joysticks och kalibrerar spakarna för perfekt centrering.',
    keywords: 'Xbox 360 kontroll, Hall Effect Xbox 360, stick drift, laga Xbox 360 spak, kalibrering handkontroll, magnetisk joystick Malmö',
    ogTitle: 'Xbox 360 Hall Effect & Kalibrering | mkFix',
    ogDescription: 'Permanent lösning mot stick drift för din Xbox 360. Magnetisk precision kombinerat med exakt mjukvarukalibrering.',
  },
  hero: {
    titleHtml: 'Permanent lösning mot stick drift: <span>Xbox 360</span> Hall Effect &amp; Kalibrering',
    p1Html: 'Spara dina bästa Xbox 360-kontroller inför framtiden!<br/>Med vår <strong>Hall Effect-uppgradering</strong> byter vi ut de gamla analoga mekanismerna mot avancerade magnetiska sensorer. Men vi stannar inte där – varje kontroll genomgår en noggrann, professionell <strong>mjukvaru- och hårdvarukalibrering</strong> för att garantera en perfekt balanserad mittpunkt utan döda zoner.',
    h2: 'Varför är kalibrering helt avgörande för Hall Effect?',
    p2: 'När man monterar magnetiska Hall Effect-spakar på äldre kretskort som Xbox 360, reagerar de väldigt känsligt på mikroskopiska spänningsskillnader. Utan professionell kalibrering kan spaken hamna snett i viloläget. Vi kalibrerar kontrollen på chip-nivå så att den presterar bättre än när den lämnade fabriken.',
  },
  benefits: {
    title: 'Fördelar med Xbox 360 Hall Effect:',
    items: [
      '✅ <strong>Aldrig mer stick drift</strong> – helt kontaktlös magnetisk avläsning',
      '✅ <strong>Exakt kalibrerad</strong> mittpunkt (0% felmarginal i viloläge)',
      '✅ <strong>Perfekt runda cirkel-tester</strong> med minimal felmarginal (Error rate)',
      '✅ <strong>Ultimat hållbarhet</strong> för intensiva spelsessioner och långvarigt ägande',
    ],
  },
  techExplained: {
    title: 'Hall Effect-tekniken förklarad',
    text: 'Istället för de traditionella kolspåren som slits mekaniskt varje gång du rör spaken, använder Hall Effect starka små magneter och sensorer. Det finns ingen fysisk kontakt som kan slitas ner, vilket innebär att spakens precision förblir linjär och exakt år efter år. Det är den perfekta uppgraderingen för dina favoritkontroller (t.ex. till Xbox 360 sällsynta specialutgåvor).',
  },
  when: {
    title: 'När passar denna uppgradering?',
    intro: 'Välj Hall Effect till din Xbox 360-kontroll om du:',
    items: [
      '✅ Vill framtidssäkra en handkontroll du håller kärt',
      '✅ Redan upplever att siktet eller karaktären "lever sitt eget liv"',
      '✅ Vill spela bakåtkompatibla spel på Xbox One / Series X med maximal precision',
      '✅ Vill ha en kontroll kalibrerad helt utan kompromisser',
    ],
  },
  ctaBtn: 'STARTA DIN BOKNING HÄR',
  promo: {
    badge: '⚡ FÄRDIGBYGGDA RETROKONTROLLER',
    title: 'Köp våra modifierade Xbox 360-kontroller med Hall Effect',
    subtitle: 'Vill du spela direkt utan att vänta på reparation? Vi har helrenoverade och kalibrerade Xbox 360-kontroller med magnetiska sensorer i lager från 399 kr – levereras med 6 månaders garanti!',
    ctaText: 'KÖP EN MODIFIERAD XBOX 360-KONTROLL HÄR →',
  },
};

const contentEn: Xbox360Content = {
  meta: {
    title: 'Xbox 360 Hall Effect Upgrade & Calibration | mkFix',
    description: 'Make your Xbox 360 controller permanently drift-free! We upgrade to magnetic Hall Effect joysticks and calibrate sticks for pinpoint center accuracy.',
    keywords: 'Xbox 360 controller, Hall Effect Xbox 360, stick drift, fix Xbox 360 stick, controller calibration, magnetic joystick Malmo',
    ogTitle: 'Xbox 360 Hall Effect & Calibration | mkFix',
    ogDescription: 'Permanent cure for stick drift on your Xbox 360. Magnetic precision combined with chip-level calibration.',
  },
  hero: {
    titleHtml: 'Permanent Cure for Stick Drift: <span>Xbox 360</span> Hall Effect &amp; Calibration',
    p1Html: 'Preserve your favorite Xbox 360 controllers for years to come!<br/>With our <strong>Hall Effect upgrade</strong>, we replace mechanical potentiometers with advanced magnetic sensor modules. We don\'t stop there – every single controller receives meticulous <strong>hardware and software calibration</strong> to guarantee zero center-point offset with razor-sharp response.',
    h2: 'Why is calibration vital for Hall Effect?',
    p2: 'When retrofitting magnetic Hall Effect sticks to legacy boards like the Xbox 360, the sensors react to minute voltage variances. Without micro-calibration, the stick resting position can drift off-center. We calibrate each stick at the circuit level so it outperforms factory new controllers.',
  },
  benefits: {
    title: 'Benefits of Xbox 360 Hall Effect:',
    items: [
      '✅ <strong>Never drift again</strong> – 100% contactless magnetic sensing',
      '✅ <strong>Precision-calibrated</strong> center point (0% resting position bias)',
      '✅ <strong>Perfect circularity tests</strong> with minimal circular error rate',
      '✅ <strong>Unmatched longevity</strong> for competitive sessions and collector preservation',
    ],
  },
  techExplained: {
    title: 'Hall Effect Technology Explained',
    text: 'Rather than running metal wiper arms across abrasive carbon tracks, Hall Effect uses neodymium magnets and Hall-voltage sensors. Zero physical friction means linearity and dead-zone responsiveness never degrade over time. It is the premier upgrade for special edition Xbox 360 controllers.',
  },
  when: {
    title: 'When should you choose this upgrade?',
    intro: 'Choose Hall Effect for your Xbox 360 controller if you:',
    items: [
      '✅ Want to future-proof a treasured limited-edition gamepad',
      '✅ Notice your crosshair or character wandering on its own',
      '✅ Play backwards-compatible titles on Xbox One / Series X with maximum control',
      '✅ Want an uncompromisingly tuned controller for precision gaming',
    ],
  },
  ctaBtn: 'START YOUR BOOKING HERE',
  promo: {
    badge: '⚡ READY-TO-PLAY RETRO CONTROLLERS',
    title: 'Buy Our Modded Xbox 360 Controllers with Hall Effect',
    subtitle: 'Want to jump in immediately without waiting for repairs? We have fully restored, calibrated Xbox 360 controllers fitted with magnetic sensors in stock starting from 399 SEK – with a 6-month warranty!',
    ctaText: 'BUY MODDED XBOX 360 CONTROLLER HERE →',
  },
};

export function getXbox360Content(lang: Locale = 'sv'): Xbox360Content {
  return lang === 'en' ? contentEn : contentSv;
}
