// src/i18n/pages/services/ps1ps2.ts
import type { Locale } from '../../config';

export interface Ps1Ps2Content {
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
  howOccurs: {
    title: string;
    text: string;
  };
  when: {
    title: string;
    intro: string;
    items: string[];
  };
  ctaBtn: string;
}

const contentSv: Ps1Ps2Content = {
  meta: {
    title: 'Laga PlayStation 1 & 2 Kontroll | Fixa Stick Drift | mkFix',
    description: 'Ge din PS1- eller PS2-kontroll nytt liv. Vi åtgärdar stick drift genom att byta till nya potentiometer-joysticks med perfekt originalkänsla. Läs mer här!',
    keywords: 'PlayStation 2 reparation, PS1 handkontroll, DualShock fix, stick drift PS2, laga analogspak, potentiometer joystick, retrospel Malmö',
    ogTitle: 'Laga PlayStation 1 & 2 Kontroll | mkFix',
    ogDescription: 'Säg hejdå till sega och drifttande spakar på din DualShock. Vi återställer retrokänslan med precision.',
  },
  hero: {
    titleHtml: 'Originalkänsla med nya analoga spakar för <span>PlayStation 1 & 2</span>',
    p1Html: 'Varför kasta bort en klassisk DualShock-kontroll när den går att göra som ny igen?<br/>Med vår <strong>PS1/PS2-reparation</strong> löder vi loss dina gamla, slitna analoga spakar och ersätter dem med helt nya potentiometerbaserade joysticks av högsta kvalitet.<br/>Vi bevarar originalets exakta motstånd och känsla så att dina favoritspel känns precis som de gjorde förr – fast utan irriterande stick drift.',
    h2: 'Varför använda potentiometer-spakar till retrokontroller?',
    p2: 'PlayStation 1 och 2 (DualShock 1 & 2) är designade kring traditionell potentiometerteknik. Genom att installera nya, fräscha originalkomponenter behåller du kontrollens autentiska egenskaper samtidigt som du helt eliminerar glapp och felaktiga rörelser.',
  },
  benefits: {
    title: 'Fördelar med nya analoga spakar:',
    items: [
      '✅ <strong>100% originalkänsla</strong> och rätt mekaniskt motstånd',
      '✅ <strong>Ingen stick drift</strong> eller irriterande dörrzoner',
      '✅ <strong>Perfekt precision</strong> för känsliga retrospel',
      '✅ <strong>Längre livslängd</strong> på dina sällsynta originalkontroller',
      '✅ <strong>Miljövänligt</strong> – reparera istället för att köpa billiga kopior',
    ],
  },
  howOccurs: {
    title: 'Hur uppstår stick drift på PS1 och PS2?',
    text: 'Traditionella spakar använder interna kolspår (potentiometrar) som mäter spakens position. När du spelar gnids en liten metallarm mot detta spår. Efter 20 år av intensivt spelande slits kolet ner, eller så samlas smuts och damm på banorna. Resultatet blir att kontrollen tror att du rör på spaken fast du inte gör det – så kallad stick drift.',
  },
  when: {
    title: 'När är det dags för ett byte?',
    intro: 'Denna service passar perfekt för dig vars kontroll:',
    items: [
      '✅ Har spakar som drar åt sidan av sig självt',
      '✅ Känns "slappa", lösa eller inte centrerar ordentligt',
      '✅ Missar eller hackar vid maximalt utslag i spel',
      '✅ Ska användas för speedruns eller highscore-försök',
    ],
  },
  ctaBtn: 'STARTA DIN BOKNING HÄR',
};

const contentEn: Ps1Ps2Content = {
  meta: {
    title: 'Repair PlayStation 1 & 2 Controllers | Fix Stick Drift | mkFix',
    description: 'Give your PS1 or PS2 DualShock new life. We cure stick drift by desoldering worn modules and installing fresh potentiometer joysticks with authentic OEM feel.',
    keywords: 'PlayStation 2 repair, PS1 controller, DualShock fix, stick drift PS2, repair analog stick, potentiometer joystick, retro gaming Malmö',
    ogTitle: 'Repair PlayStation 1 & 2 Controllers | mkFix',
    ogDescription: 'Say goodbye to sluggish, wandering sticks on your classic DualShock. We restore authentic retro precision.',
  },
  hero: {
    titleHtml: 'Authentic Feel with Fresh Analog Sticks for <span>PlayStation 1 & 2</span>',
    p1Html: 'Why discard an original Sony DualShock when it can be renewed to factory condition?<br/>With our <strong>PS1/PS2 controller repair</strong>, we desolder aged, grinding analog mechanisms and solder in brand-new high-quality potentiometer joysticks.<br/>We preserve original tension, dead-zones, and tactile feedback so classic titles handle exactly as you remember them – minus the annoying stick drift.',
    h2: 'Why use potentiometer joysticks on retro gamepads?',
    p2: 'PlayStation 1 and 2 (DualShock 1 & 2) controllers rely on potentiometer-based voltage calibration. Installing factory-spec components keeps resistance and linearity completely true to Sony\'s original engineering while eliminating worn wiper tracks and erratic drift.',
  },
  benefits: {
    title: 'Benefits of Fresh Analog Joystick Swaps:',
    items: [
      '✅ <strong>100% OEM response</strong> and proper mechanical resistance',
      '✅ <strong>Zero stick drift</strong> or annoying wandering dead-zones',
      '✅ <strong>Pinpoint accuracy</strong> in precision platformers and racing titles',
      '✅ <strong>Extended lifespan</strong> for collectible vintage hardware',
      '✅ <strong>Eco-friendly repair</strong> – preserve genuine Sony quality instead of buying cheap clones',
    ],
  },
  howOccurs: {
    title: 'Why does stick drift happen on PS1 and PS2?',
    text: 'Legacy joysticks use internal carbon wiper tracks (potentiometers) to detect stick position. Every time you pivot the thumbstick, a tiny metal contact wiper rubs across the resistive substrate. After 20+ years of gameplay, carbon wears thin and dust settles into the track. The microcontroller registers ghost movement even when the stick is resting at center.',
  },
  when: {
    title: 'When should you replace your joysticks?',
    intro: 'This restoration service is ideal if your controller:',
    items: [
      '✅ Has sticks that drift or pull to one side on their own',
      '✅ Feels floppy, loose, or fails to snap back to dead center',
      '✅ Skips or registers erratic values at full tilt',
      '✅ Is used for competitive speedruns, retro tournaments, or high scores',
    ],
  },
  ctaBtn: 'START YOUR BOOKING HERE',
};

export function getPs1Ps2Content(lang: Locale = 'sv'): Ps1Ps2Content {
  return lang === 'en' ? contentEn : contentSv;
}
