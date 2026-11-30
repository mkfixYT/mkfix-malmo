// src/i18n/pages/services/cartridge.ts
import type { Locale } from '../../config';

export interface CartridgeContent {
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
    title: string;
    desc: string;
    price: string;
  }[];
  ctaBtn: string;
}

const contentSv: CartridgeContent = {
  meta: {
    title: 'Batteribyte Retro Cartridges Game Boy & SNES Malmö | mkFix',
    description: 'Kan du inte spara dina retrospel? Vi utför precisionslödning och batteribyte i Game Boy, GBA, SNES och N64 spelkassetter (Pokémon, Zelda, Metroid) i Malmö.',
    keywords: 'batteribyte gameboy spel malmö, cartridge batteri pokémon crystal, laga spara retrospel, snes batteribyte, n64 sparminne, gba rtc batteri, mkfix',
    ogTitle: 'Batteribyte för Game Boy & Retrospelkassetter i Malmö | mkFix',
    ogDescription: 'Rädda dina sparfiler! Professionellt byte av batterier i retrospelkassetter med mikrolödning.',
    serviceName: 'Cartridge Batteribyte Retrospel (Game Boy, SNES, N64) Malmö',
    serviceDesc: 'Professionellt batteribyte med mikrolödning i retrospel-kassetter (Pokémon, Zelda, Mario) för Game Boy, Game Boy Color, GBA, SNES och N64 i Malmö.',
  },
  hero: {
    trustBadge: 'SPARA DINA RETROSPEL',
    trustText: 'Precisionslödning i Malmö',
    titleHtml: 'Batteribyte i <span>Spelkassetter</span> (Game Boy, SNES, N64)',
    leadHtml: 'Möts du av meddelandet <em>"The internal battery has run dry"</em> i Pokémon Ruby, eller försvinner dina sparfiler varje gång du stänger av Game Boy- eller SNES-konsolen? Klassiska spelkassetter använder ett internt litiumbatteri för att hålla sparminnet och realtidsklockan (RTC) levande. Hos <strong>mkFix i Malmö</strong> ersätter vi ditt urladdade batteri med ett nytt, professionellt <strong>Batteri med fasta stift</strong>.',
  },
  benefits: {
    title: 'Fördelar med professionellt cartridge-batteribyte:',
    items: [
      '✅ <strong>Återställ sparningen:</strong> Spara dina framsteg i klassiker som Pokémon Gold/Silver/Crystal, Zelda Link\'s Awakening och Chrono Trigger.',
      '✅ <strong>Realtidsklocka (RTC):</strong> Aktivera tidsbaserade händelser, bärväxt och dag/natt-cykler i Pokémon-spelen igen.',
      '✅ <strong>Korrekt mikrolödning:</strong> Vi löder fast nya batterier med korrekta fabriksmonterade stift istället för farliga eltejp- eller limlösningar.',
      '✅ <strong>Lång hållbarhet:</strong> Nya färska kvalitetsbatterier (Maxell / Panasonic) håller i ytterligare 15-20+ år.',
      '✅ <strong>Rengöring av kontaktstiftet:</strong> Vi rengör samtidigt kassettskenan med isopropanol så spelet startar direkt på första försöket.',
    ],
  },
  cards: [
    {
      title: 'Game Boy & Game Boy Color',
      desc: 'Byte av CR2025/CR1616 batteri i spel som Pokémon Red, Blue, Yellow, Gold, Silver, Crystal och Zelda.',
      price: '199 kr',
    },
    {
      title: 'Game Boy Advance (GBA)',
      desc: 'Byte av RTC-klockbatteri i Pokémon Ruby, Sapphire och Emerald för att få tidshändelser att rulla igen.',
      price: '199 kr',
    },
    {
      title: 'SNES & Nintendo 64',
      desc: 'Byte av CR2032 minnesbatteri i Super Nintendo- och N64-spelkassetter (Zelda A Link to the Past, Super Mario World).',
      price: '199 kr',
    },
  ],
  ctaBtn: 'BOKA BATTERIBYTE HÄR',
};

const contentEn: CartridgeContent = {
  meta: {
    title: 'Retro Cartridge Battery Replacement Game Boy & SNES Malmö | mkFix',
    description: 'Can\'t save your retro games? We perform precision soldering and battery replacement for Game Boy, GBA, SNES, and N64 cartridges (Pokémon, Zelda, Metroid) in Malmö.',
    keywords: 'cartridge battery replacement gameboy malmo, save battery pokemon crystal, fix retro game save, snes battery replacement, n64 save battery, gba rtc battery, mkfix',
    ogTitle: 'Cartridge Battery Replacement for Game Boy & Retro Games in Malmö | mkFix',
    ogDescription: 'Save your retro game files! Professional tabbed battery replacement for retro game cartridges using precision soldering.',
    serviceName: 'Retro Game Cartridge Battery Replacement (Game Boy, SNES, N64) Malmö',
    serviceDesc: 'Professional battery replacement using precision soldering for retro game cartridges (Pokémon, Zelda, Mario) on Game Boy, Game Boy Color, GBA, SNES, and N64 in Malmö.',
  },
  hero: {
    trustBadge: 'SAVE YOUR RETRO GAMES',
    trustText: 'Precision soldering in Malmö',
    titleHtml: 'Battery Replacement in <span>Game Cartridges</span> (Game Boy, SNES, N64)',
    leadHtml: 'Are you getting the <em>"The internal battery has run dry"</em> notice in Pokémon Ruby, or are your save files vanishing every time you power off your Game Boy or SNES? Classic game cartridges use an internal coin-cell lithium battery to power SRAM and real-time clocks (RTC). At <strong>mkFix in Malmö</strong>, we replace dead cells with brand-new, factory-tabbed <strong>solder-in batteries</strong>.',
  },
  benefits: {
    title: 'Benefits of Professional Cartridge Battery Replacement:',
    items: [
      '✅ <strong>Restore your saves:</strong> Keep your game progress secure in classics like Pokémon Gold/Silver/Crystal, Zelda: Link\'s Awakening, and Chrono Trigger.',
      '✅ <strong>Real-Time Clock (RTC):</strong> Reactivate time-based events, berry growth, and day/night cycles in Pokémon GBA titles.',
      '✅ <strong>Genuine microsoldering:</strong> We solder genuine tabbed batteries directly to PCB pads instead of risky electrical tape or glue workarounds.',
      '✅ <strong>Long lifespan:</strong> Fresh high-grade cells (Maxell / Panasonic) will keep your saves safe for another 15–20+ years.',
      '✅ <strong>Contact pin cleaning:</strong> We thoroughly clean gold connector pins with isopropyl alcohol so games boot on the first insert.',
    ],
  },
  cards: [
    {
      title: 'Game Boy & Game Boy Color',
      desc: 'Replacement CR2025/CR1616 tabbed batteries for titles like Pokémon Red, Blue, Yellow, Gold, Silver, Crystal, and Zelda.',
      price: '199 SEK',
    },
    {
      title: 'Game Boy Advance (GBA)',
      desc: 'RTC clock battery replacement for Pokémon Ruby, Sapphire, and Emerald to restore in-game time events.',
      price: '199 SEK',
    },
    {
      title: 'SNES & Nintendo 64',
      desc: 'CR2032 SRAM battery replacement in Super Nintendo and N64 game paks (Zelda: A Link to the Past, Super Mario World).',
      price: '199 SEK',
    },
  ],
  ctaBtn: 'BOOK BATTERY REPLACEMENT HERE',
};

export function getCartridgeContent(lang: Locale = 'sv'): CartridgeContent {
  return lang === 'en' ? contentEn : contentSv;
}
