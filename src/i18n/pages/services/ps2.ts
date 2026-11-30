// src/i18n/pages/services/ps2.ts
import type { Locale } from '../../config';

export interface Ps2Content {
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
    borderAccent?: boolean;
    title: string;
    desc: string;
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

const contentSv: Ps2Content = {
  meta: {
    title: 'PlayStation 2 Flex-PCB & Alps Joystick Swap Malmö | mkFix',
    description: 'Fungerar inte knapparna på din PS2-kontroll eller driftar spakarna? Vi utför Flex-PCB-byte för knappar och löder in nya original Alps joysticks i Malmö.',
    keywords: 'ps2 kontroll reparation malmö, flex pcb byte playstation 2, dualshock 2 knappar fungerar inte, alps joystick byte ps2, laga ps2 kontroll malmö, mkfix',
    ogTitle: 'Laga PS2 DualShock 2 Kontroll | Flex-PCB & Alps Swap | mkFix',
    ogDescription: 'Ge din klassiska PS2-kontroll nytt liv! Byte av knappfilm (Flex-PCB) och original Alps joysticks i Malmö.',
    serviceName: 'PlayStation 2 DualShock 2 Flex-PCB & Alps Joystick Reparation Malmö',
    serviceDesc: 'Laga din PS2 DualShock 2-kontroll i Malmö. Vi byter ut trasiga Flex-PCB mönsterkort för knappar samt löder in nya original Alps joysticks.',
  },
  hero: {
    trustBadge: 'DUALSHOCK 2 EXPERT',
    trustText: 'Specialist-service i Malmö',
    titleHtml: 'PlayStation 2 <span>Flex-PCB</span> &amp; Alps Joystick Swap',
    leadHtml: 'Slutat knappar att svara när du trycker på din PS2 DualShock 2-kontroll, eller har analoga spakarna blivit slappa och driftiga? DualShock 2 är en av historiens mest ikoniska handkontroller, men med åren oxiderar de interna ledningsfilmerna (Flex-PCB) och spakarna slits ner. Hos <strong>mkFix i Malmö</strong> renoverar vi din PS2-kontroll till nyskick med fräscha <strong>Flex-PCB kretskort</strong> och äkta <strong>Alps analoga joysticks</strong>!',
  },
  benefits: {
    title: 'Fördelar med Flex-PCB Byte & Alps Joystick Swap:',
    items: [
      '✅ <strong>Laga trasiga knappar:</strong> Återställer D-pad, kryss/cirkel/fyrkant/triangel och L1/R1/L2/R2 som slutat svara pga oxiderad ledningsfilm.',
      '✅ <strong>100% Original känsla:</strong> Vi använder genuina Alps-potentiometrar med exakt rätt mekaniska motstånd för Gran Turismo, Tekken och Metal Gear Solid.',
      '✅ <strong>Slipp billiga kopior:</strong> Tredjepartskontroller har ofta usel precision. Genom att reparera din original DualShock 2 behåller du den äkta Sony-kvaliteten.',
      '✅ <strong>Prisvärt paketerbjudande:</strong> Byt både Flex-PCB och båda joysticks samtidigt till paketpris och spara pengar.',
      '✅ <strong>Miljövänlig renovering:</strong> Rädda dina klassiska originalkontroller från att bli elavfall.',
    ],
  },
  cards: [
    {
      title: 'Flex-PCB Byte (Knappfilm)',
      desc: 'Vi öppnar kontrollen och byter ut det interna flexibla mönsterkortet. Gör att knappar som inte reagerar börjar fungera direkt igen.',
      price: '199 kr',
    },
    {
      title: 'Alps Joystick Swap',
      desc: 'Lödning och byte av båda analoga joysticks till helt nya Alps-spakar. Eliminera stick drift och återfå fast centrering.',
      price: '199 kr',
    },
    {
      title: 'Fullständig service & rengöring',
      desc: 'Demontering, invändig och utvändig djuprengöring av kontaktytor, knappar och skal så att din DualShock 2 känns som ny.',
      price: '149 kr',
    },
    {
      title: 'Thumbcap-byte (Spakhattar)',
      desc: 'Vi byter ut slitna, spruckna eller klibbiga spakhattar på din DualShock 2 till fabriksnya med perfekt retrokänsla och grepp.',
      price: '99 kr',
    },
    {
      tag: '✓ Paketpris (Spara 49 kr)',
      tagClass: 'service-tag save-tag',
      borderAccent: true,
      title: 'Flex-PCB + Alps Joystick Swap',
      desc: 'Komplett renovering! Vi byter både knappfilmen (Flex-PCB) och båda analoga Alps-joysticks så kontrollen blir som ny.',
      price: '349 kr',
    },
  ],
  ctaBtn: 'BOKA PS2-REPARATION HÄR',
  promo: {
    badge: '🎮 FÄRDIGRENOVERADE RETRO-ORIGINAL',
    title: 'Köp en helrenoverad PS2 DualShock 2 i butiken',
    subtitle: 'Vill du hellre ha en extra originalkontroll i toppskick direkt? Vi har helrenoverade PlayStation 2-originalkontroller och reservdelar i butiken – noga testade med 6 månaders garanti!',
    ctaText: 'KÖP RENOVERADE PS2-KONTROLLER HÄR →',
  },
};

const contentEn: Ps2Content = {
  meta: {
    title: 'PlayStation 2 Flex-PCB & Alps Joystick Swap Malmö | mkFix',
    description: 'Buttons unresponsive on your PS2 controller or sticks drifting? We replace conductive Flex-PCB button films and solder fresh OEM Alps joysticks in Malmö.',
    keywords: 'ps2 controller repair malmo, flex pcb replacement playstation 2, dualshock 2 buttons not working, alps joystick swap ps2, fix ps2 controller malmo, mkfix',
    ogTitle: 'Repair PS2 DualShock 2 Controller | Flex-PCB & Alps Swap | mkFix',
    ogDescription: 'Restore your classic PS2 controller! Flex-PCB button film replacement and genuine Alps joystick upgrades in Malmö.',
    serviceName: 'PlayStation 2 DualShock 2 Flex-PCB & Alps Joystick Repair Malmö',
    serviceDesc: 'Repair your PS2 DualShock 2 controller in Malmö. We replace oxidized Flex-PCB button films and solder fresh original Alps joysticks with warranty.',
  },
  hero: {
    trustBadge: 'DUALSHOCK 2 EXPERT',
    trustText: 'Specialist service in Malmö',
    titleHtml: 'PlayStation 2 <span>Flex-PCB</span> &amp; Alps Joystick Swap',
    leadHtml: 'Have buttons stopped responding when pressed on your PS2 DualShock 2, or have analog sticks grown loose and drifty? The DualShock 2 is one of gaming history\'s finest gamepads, but aging flexible membrane circuits (Flex-PCB) oxidize and joystick tracks wear down. At <strong>mkFix in Malmö</strong>, we refurbish your PS2 controller to mint condition with fresh <strong>Flex-PCB membranes</strong> and genuine <strong>Alps analog joysticks</strong>!',
  },
  benefits: {
    title: 'Benefits of Flex-PCB Membrane Replacement & Alps Swap:',
    items: [
      '✅ <strong>Fix unresponsive buttons:</strong> Restores D-pad, shapes (Cross/Circle/Square/Triangle), and L1/R1/L2/R2 shoulder triggers suffering from oxidized traces.',
      '✅ <strong>100% Genuine response:</strong> We solder authentic Alps potentiometers delivering exact mechanical resistance for Gran Turismo, Tekken, and Metal Gear Solid.',
      '✅ <strong>Avoid cheap counterfeit pads:</strong> Third-party clones lack pressure-sensitivity and linearity. Repairing your original DualShock 2 preserves Sony\'s build quality.',
      '✅ <strong>Cost-effective bundle:</strong> Swap both the Flex-PCB and both analog sticks at the same time for bundled savings.',
      '✅ <strong>Sustainable restoration:</strong> Save classic heritage controllers from becoming electronic waste.',
    ],
  },
  cards: [
    {
      title: 'Flex-PCB Membrane Replacement',
      desc: 'We open the controller and install a fresh internal flexible circuit sheet, instantly restoring dead or intermittent buttons.',
      price: '199 SEK',
    },
    {
      title: 'Alps Joystick Swap',
      desc: 'Desoldering and replacement of both analog joysticks with brand-new Alps modules, eliminating stick drift and restoring tight centering.',
      price: '199 SEK',
    },
    {
      title: 'Full Service & Deep Cleaning',
      desc: 'Complete teardown, internal and cosmetic ultrasonic cleaning of shells, button pads, and casing so your DualShock 2 looks and feels refreshed.',
      price: '149 SEK',
    },
    {
      title: 'Thumbcap Replacement',
      desc: 'We replace worn, gouged, or sticky rubber thumbstick caps with fresh OEM-spec caps for authentic grip and appearance.',
      price: '99 SEK',
    },
    {
      tag: '✓ Bundle Deal (Save 49 SEK)',
      tagClass: 'service-tag save-tag',
      borderAccent: true,
      title: 'Flex-PCB + Alps Joystick Swap',
      desc: 'Total restoration! We replace both the button membrane film (Flex-PCB) and both analog Alps sticks to return your pad to factory performance.',
      price: '349 SEK',
    },
  ],
  ctaBtn: 'BOOK PS2 REPAIR HERE',
  promo: {
    badge: '🎮 REFURBISHED RETRO ORIGINALS',
    title: 'Buy a Fully Refurbished PS2 DualShock 2 in Our Shop',
    subtitle: 'Need an extra original controller in pristine condition right away? We stock refurbished PlayStation 2 Sony original controllers and replacement parts – tested with a 6-month warranty!',
    ctaText: 'SHOP REFURBISHED PS2 CONTROLLERS HERE →',
  },
};

export function getPs2Content(lang: Locale = 'sv'): Ps2Content {
  return lang === 'en' ? contentEn : contentSv;
}
