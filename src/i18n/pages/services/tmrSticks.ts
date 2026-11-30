// src/i18n/pages/services/tmrSticks.ts
import type { Locale } from '../../config';

export interface TmrSticksContent {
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
  vsHall: {
    title: string;
    textHtml: string;
  };
  when: {
    title: string;
    intro: string;
    items: string[];
  };
  video: {
    title: string;
    alpsTitle: string;
    alpsDesc: string;
    tmrTitle: string;
    tmrDesc: string;
  };
  ctaBtn: string;
  promo: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
}

const contentSv: TmrSticksContent = {
  meta: {
    title: 'TMR Sticks vs Vanliga | Sluta med Stick Drift | mkFix',
    description: 'Uppgradera din handkontroll till TMR Sticks (Tunnel Magnetoresistance). Den permanenta lösningen mot stick drift med magnetisk precision. Läs mer här!',
    keywords: 'TMR sticks, Hall Effect, stick drift, laga handkontroll, magnetisk joystick, DualSense reparation, Xbox Elite fix',
    ogTitle: 'TMR Sticks: Framtidens Joystick-teknik | mkFix',
    ogDescription: 'Säg hejdå till stick drift med TMR-teknik. Bättre precision och längre hållbarhet.',
  },
  hero: {
    titleHtml: 'TMR: Framtidens <span>Joysticks</span> för precision och hållbarhet',
    p1Html: 'Varför laga med samma typ av joysticks som går sönder igen?<br/>Med en <strong>TMR-uppgradering</strong> byter vi ut traditionella komponenter mot modern magnetisk sensorteknik som ger en mer stabil och exakt styrning, samtidigt som slitaget minskar över tid.<br/>TMR (Tunneling Magnetoresistance) är en vidareutveckling av Hall-effect-teknik och används i moderna premiumlösningar för handkontroller där precision och hållbarhet är i fokus.',
    h2: 'Varför välja TMR istället för vanliga sticks?',
    p2: 'Till skillnad från traditionella analoga joysticks som slits mekaniskt över tid, använder TMR magnetisk avläsning utan fysisk kontakt. Det gör att risken för stick drift minskar kraftigt.',
  },
  benefits: {
    title: 'Fördelar med TMR-uppgradering:',
    items: [
      '✅ <strong>Mer</strong> exakt och stabil styrning',
      '✅ <strong>Ingen</strong> risk för stick drift',
      '✅ <strong>Jämnare</strong> och mer responsiv känsla i siktet',
      '✅ <strong>Mindre</strong> energiförbrukning i vissa kontroller',
      '✅ <strong>Förbättrad</strong> precision vid små rörelser',
    ],
  },
  vsHall: {
    title: 'TMR vs Hall-effect, vad är skillnaden?',
    textHtml: 'Hall-effect har länge varit standarden för driftfria joysticks, men TMR är en vidareutveckling som erbjuder ännu finare avläsning av rörelser.<br/>Där Hall-effect redan eliminerar många av problemen med traditionella joysticks, tar TMR ett steg vidare genom att ge ännu mer exakt input och en mer <strong>naturlig</strong> känsla i styrningen.',
  },
  when: {
    title: 'När passar en TMR-uppgradering?',
    intro: 'En TMR-reparation eller uppgradering passar dig som:',
    items: [
      '✅ Vill slippa återkommande stick drift för alltid',
      '✅ Vill ha bättre precision i spel',
      '✅ Spelar FPS eller spel där små rörelser spelar stor roll',
      '✅ Vill förlänga livslängden på din handkontroll',
    ],
  },
  video: {
    title: 'Videojämförelse: Vanliga ALPS vs TMR – därför uppstår drift',
    alpsTitle: 'Vanliga Spakar (ALPS)',
    alpsDesc: 'Använder kolspår som slits ner mekaniskt varje gång du rör spaken. Förr eller senare börjar de "drifta".',
    tmrTitle: 'TMR (Tunnel Magnetoresistance)',
    tmrDesc: 'Ingen fysisk kontakt. Sensorerna läser av magnetism. De slits aldrig ut och har extremt låg strömförbrukning.',
  },
  ctaBtn: 'BOKA REPARATION AV DIN KONTROLL HÄR',
  promo: {
    badge: '⚡ SLIPP VÄNTA PÅ REPARATION',
    title: 'Köp våra modifierade kontroller – Driftfria för evigt!',
    subtitle: 'Vill du ha en ny handkontroll direkt utan att behöva skicka in din gamla? Vi har fabriksnya och proffsrenoverade kontroller för PS5 och Xbox med magnetiska TMR-sensorer i butiken!',
    ctaText: 'KÖP VÅRA MODIFIERADE KONTROLLER HÄR →',
  },
};

const contentEn: TmrSticksContent = {
  meta: {
    title: 'TMR Sticks vs Standard | Stop Stick Drift Forever | mkFix',
    description: 'Upgrade your controller to TMR Sticks (Tunneling Magnetoresistance). The permanent solution to stick drift with magnetic precision. Learn more here!',
    keywords: 'TMR sticks, Hall Effect, stick drift, controller repair, magnetic joystick, DualSense repair, Xbox Elite fix',
    ogTitle: 'TMR Sticks: The Future of Joystick Technology | mkFix',
    ogDescription: 'Say goodbye to stick drift with TMR technology. Superior precision and longer durability.',
  },
  hero: {
    titleHtml: 'TMR: The Future of <span>Joysticks</span> for Precision and Durability',
    p1Html: 'Why repair with the same type of joysticks that break down again?<br/>With a <strong>TMR upgrade</strong>, we replace traditional components with modern magnetic sensor technology that delivers smoother, more pinpoint steering while eliminating mechanical wear over time.<br/>TMR (Tunneling Magnetoresistance) is the next evolution of Hall-effect technology, featured in premium controller builds where precision and durability come first.',
    h2: 'Why choose TMR over regular sticks?',
    p2: 'Unlike traditional analog joysticks that wear down mechanically with every touch, TMR utilizes magnetic sensing with zero physical contact. This virtually eliminates the risk of stick drift permanently.',
  },
  benefits: {
    title: 'Benefits of a TMR Upgrade:',
    items: [
      '✅ <strong>More</strong> precise and stable aiming',
      '✅ <strong>Zero</strong> risk of stick drift',
      '✅ <strong>Smoother</strong> and more responsive stick feel',
      '✅ <strong>Lower</strong> power consumption in wireless controllers',
      '✅ <strong>Enhanced</strong> micro-movement accuracy',
    ],
  },
  vsHall: {
    title: 'TMR vs Hall-effect: What is the difference?',
    textHtml: 'Hall-effect has long been the gold standard for drift-free sticks, but TMR is a newer evolution offering even finer sensor resolution.<br/>While Hall-effect solves the wear problems of traditional sticks, TMR goes a step further by providing ultra-crisp input fidelity and a more <strong>natural</strong> resistance feel.',
  },
  when: {
    title: 'Who is a TMR upgrade for?',
    intro: 'A TMR upgrade or repair is ideal if you:',
    items: [
      '✅ Want to eliminate recurring stick drift once and for all',
      '✅ Demand tournament-grade precision in competitive gaming',
      '✅ Play FPS games where micro-adjustments decide the match',
      '✅ Want to future-proof your favorite controller for years to come',
    ],
  },
  video: {
    title: 'Video Comparison: Standard ALPS vs TMR – Why Drift Happens',
    alpsTitle: 'Standard Sticks (ALPS)',
    alpsDesc: 'Rely on carbon potentiometers that grind down mechanically with each movement. Sooner or later, they start drifting.',
    tmrTitle: 'TMR (Tunneling Magnetoresistance)',
    tmrDesc: 'No physical contact. Sensors measure magnetic flux. They never wear down and consume minimal battery power.',
  },
  ctaBtn: 'BOOK YOUR CONTROLLER REPAIR HERE',
  promo: {
    badge: '⚡ SKIP THE REPAIR WAIT',
    title: 'Buy Our Modded Controllers – Drift-Free Forever!',
    subtitle: 'Need a ready-to-play controller right away without sending yours in? We carry brand-new and professionally refurbished PS5 & Xbox controllers upgraded with magnetic TMR sticks in stock!',
    ctaText: 'SHOP MODDED CONTROLLERS HERE →',
  },
};

export function getTmrSticksContent(lang: Locale = 'sv'): TmrSticksContent {
  return lang === 'en' ? contentEn : contentSv;
}
