// src/i18n/pages/services/gameGear.ts
import type { Locale } from '../../config';

export interface GameGearContent {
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
  symptoms: {
    title: string;
    items: string[];
  };
  process: {
    title: string;
    textHtml: string;
  };
  packageSection: {
    title: string;
    intro: string;
    items: string[];
  };
  ctaBtn: string;
  cards: {
    card1: {
      title: string;
      desc: string;
      alt: string;
    };
    card2: {
      title: string;
      desc: string;
      alt: string;
    };
  };
}

const contentSv: GameGearContent = {
  meta: {
    title: 'Sega Game Gear Recap - Rädda din konsol | mkFix',
    description: 'Laga din Sega Game Gear. Vi utför fullständigt byte av kondensatorer (recap) för att fixa bild- och ljudproblem. Professionell service i Malmö.',
    keywords: 'Sega Game Gear, Recap, Kondensatorbyte, Reparation, Retrospel, Game Gear fix, Laga Game Gear',
    ogTitle: 'Sega Game Gear Recap - Ge din klassiker nytt liv | mkFix',
    ogDescription: 'Upplever du svag bild eller inget ljud på din Game Gear? Vi byter ut läckande kondensatorer mot nya av hög kvalitet.',
  },
  hero: {
    titleHtml: 'Sega Game Gear <span>Recap</span>: Rädda din konsol från syra-läckage',
    p1Html: 'Har din Game Gear börjat få svag bild, inget ljud eller vägrar den starta?<br />Nästan alla Game Gear-konsoler lider idag av <strong>läckande elektrolytkondensatorer</strong>. Syran från dessa fräter långsamt sönder moderkortet och förstör komponenterna inifrån.<br />Genom en professionell "recap" byter vi ut samtliga kondensatorer på huvudkortet, ljudkortet och strömkortet mot moderna komponenter som inte läcker.',
    h2: 'Varför är en recap nödvändig?',
    p2: 'De kondensatorer Sega använde vid tillverkningen på 90-talet har en begränsad livslängd. Idag har de flesta börjat läcka eller torka ut, vilket leder till att konsolen långsamt dör. En recap är inte bara en lagning, det är en livförsäkring för din konsol.',
  },
  symptoms: {
    title: 'Symptom på att din Game Gear behöver nya kondensatorer:',
    items: [
      '❌ <strong>Bilden</strong> syns bara om man vinklar konsolen extremt',
      '❌ <strong>Ljudet</strong> är mycket lågt eller helt borta',
      '❌ <strong>Skärmen</strong> är suddig eller har ränder',
      '❌ <strong>Konsolen</strong> stängs av direkt efter start',
      '❌ <strong>Dålig</strong> kontrast som inte går att justera',
    ],
  },
  process: {
    title: 'Vår arbetsprocess under mikroskop',
    textHtml: 'Vi går noggrant tillväga för att säkerställa att din konsol håller i många år till. Vi använder mikroskop för att upptäcka även de minsta frätskadorna.<br />Processen inkluderar: <strong>Avlägsning</strong> av gamla komponenter, <strong>djuprengöring</strong> av kretskortet för att neutralisera syra, samt <strong>precisionslödning</strong> av nya, högkvalitativa kondensatorer.',
  },
  packageSection: {
    title: 'Vad ingår i servicen?',
    intro: 'Vi utför en komplett genomgång av maskinen:',
    items: [
      '✅ Byte av samtliga kondensatorer (Main, Sound & Power board)',
      '✅ Rengöring av kretskort från läckt elektrolyt',
      '✅ Kontroll av banor och lagning vid lättare korrosion',
      '✅ Rengöring av knappar och interna kontakter',
    ],
  },
  ctaBtn: 'BOKA DIN GAME GEAR REPARATION HÄR',
  cards: {
    card1: {
      title: 'Original-kondensatorer',
      desc: 'Gamla elektrolytkondensatorer som läcker ut frätande vätska. Detta förstör kopparbanorna på moderkortet och ger sämre prestanda.',
      alt: 'Game gear reparation Malmö',
    },
    card2: {
      title: 'Original-kondensatorer',
      desc: 'Bild på en annan läckt kondensator under mikroskop.',
      alt: 'Laga läckta kondensatorer Malmö',
    },
  },
};

const contentEn: GameGearContent = {
  meta: {
    title: 'Sega Game Gear Recap - Rescue Your Console | mkFix',
    description: 'Repair your Sega Game Gear. We perform a complete capacitor replacement (recap) to fix video fade and audio loss. Professional service in Malmö.',
    keywords: 'Sega Game Gear, Recap, Capacitor replacement, Repair, Retro games, Game Gear fix, Repair Game Gear',
    ogTitle: 'Sega Game Gear Recap - Give Your Classic New Life | mkFix',
    ogDescription: 'Experiencing dim video, missing audio, or power-off issues on your Game Gear? We replace leaking capacitors with top-tier modern components.',
  },
  hero: {
    titleHtml: 'Sega Game Gear <span>Recap</span>: Rescue Your Console from Acid Leaks',
    p1Html: 'Has your Game Gear screen dimmed down, lost its speaker volume, or shut down seconds after power-on?<br />Virtually every Sega Game Gear unit today suffers from <strong>leaking electrolytic surface-mount capacitors</strong>. The corrosive electrolyte steadily eats away at copper traces and damages sub-components from within.<br />Through a professional "recap", we replace all capacitors on the main motherboard, sound board, and power regulation board with premium modern components that never leak.',
    h2: 'Why is a recap essential?',
    p2: 'The SMD capacitors Sega specified during 90s manufacturing had an expected lifespan of 15–20 years. Today, nearly all have ruptured or dried out. A full capacitor recap is not just a fix – it is a critical life extension for your handheld.',
  },
  symptoms: {
    title: 'Symptoms that your Game Gear needs a capacitor recap:',
    items: [
      '❌ <strong>Display</strong> is only visible when tilted at extreme viewing angles',
      '❌ <strong>Audio</strong> volume is faint through speakers or completely muted',
      '❌ <strong>Screen</strong> shows dim washed-out colors or vertical rolling lines',
      '❌ <strong>Console</strong> powers down immediately seconds after switching on',
      '❌ <strong>Contrast</strong> wheel produces little to no adjustment',
    ],
  },
  process: {
    title: 'Our Microscope Restoration Process',
    textHtml: 'We proceed methodically to guarantee your Game Gear will play for decades to come. We use stereo microscopes to detect the slightest trace corrosion.<br />Our process includes: <strong>Safe desoldering</strong> of old SMD cans, <strong>ultrasonic/chemical cleaning</strong> of the PCB to neutralize acid residue, and <strong>microsoldering</strong> of fresh high-grade radial/tantalum capacitors.',
  },
  packageSection: {
    title: 'What is included in the service?',
    intro: 'We perform a full overhaul of the system:',
    items: [
      '✅ Complete recap across all 3 PCBs (Mainboard, Sound board, and Power board)',
      '✅ Chemical wash to neutralize corrosive electrolyte fluids',
      '✅ Trace inspection and micro-jumper repairs for early-stage corrosion',
      '✅ Button membrane and internal power switch de-oxidation',
    ],
  },
  ctaBtn: 'BOOK YOUR GAME GEAR REPAIR HERE',
  cards: {
    card1: {
      title: 'Original Leaking Capacitors',
      desc: 'Aging SMD electrolytic capacitors leaking conductive, acidic fluid onto sensitive copper traces, degrading sound and display contrast.',
      alt: 'Game Gear capacitor repair in Malmö',
    },
    card2: {
      title: 'Corroded Solder Pads',
      desc: 'Microscope view of damaged pads and acid residue requiring chemical neutralizing and trace restoration.',
      alt: 'Fixing leaking capacitors in Malmö',
    },
  },
};

export function getGameGearContent(lang: Locale = 'sv'): GameGearContent {
  return lang === 'en' ? contentEn : contentSv;
}
