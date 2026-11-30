// src/i18n/pages/services/gamecube.ts
import type { Locale } from '../../config';

export interface GamecubeContent {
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
  soldering: {
    title: string;
    textHtml: string;
  };
  packageSection: {
    title: string;
    intro: string;
    items: string[];
  };
  ctaBtn: string;
}

const contentSv: GamecubeContent = {
  meta: {
    title: 'GameCube PicoBoot Mod - Spela från SD-kort | mkFix',
    description: 'Uppgradera din GameCube med PicoBoot. Spela dina spel direkt från SD-kort, lås upp regionsfrihet och få bättre bildkvalitet. Professionell installation i Malmö.',
    keywords: 'GameCube, PicoBoot, Swiss, SD2SP2, GameCube mod, reparation, retrospel, Malmö, mkFix',
    ogTitle: 'GameCube PicoBoot Mod - Den ultimata retro-uppgraderingen | mkFix',
    ogDescription: 'Slipp repiga skivor och trötta lasrar. Med PicoBoot startar din GameCube direkt från SD-kort med Swiss.',
  },
  hero: {
    titleHtml: 'GameCube <span>PicoBoot</span>: Framtidens sätt att spela retro',
    p1Html: 'Har din GameCube svårt att läsa skivor, eller vill du bara slippa hantera fysisk media?<br/><strong>PicoBoot</strong> är en modern "hardmod" som använder en Raspberry Pi Pico för att låta din konsol starta direkt in i <strong>Swiss</strong>, det ultimata gränssnittet för GameCube.<br/>Detta möjliggör att du kan köra hela ditt spelbibliotek digitalt från ett SD-kort, samtidigt som du bevarar konsolens originalutseende.',
    h2: 'Varför välja PicoBoot?',
    p2: 'Till skillnad från gamla tiders chippningar är PicoBoot snabbt, pålitligt och extremt kraftfullt. Det ersätter inte din skivläsare, men gör den i princip överflödig. Det är den mest prisvärda och stabila lösningen för att framtidssäkra din GameCube.',
  },
  benefits: {
    title: 'Fördelar med PicoBoot & Swiss:',
    items: [
      '✅ <strong>Spela backup</strong> av dina egna spel direkt från SD-kort',
      '✅ <strong>Regionsfritt:</strong> Spela spel från USA, Japan och Europa på samma konsol',
      '✅ <strong>Forcerad upplösning:</strong> Få 480p i spel som ursprungligen bara stödde 480i',
      '✅ <strong>Ingen slitning</strong> på den känsliga lasern eller motorn',
      '✅ <strong>Bevarar</strong> originalutseendet – ingen synlig modd på utsidan',
    ],
  },
  soldering: {
    title: 'Mikrolödning med precision',
    textHtml: 'Installationen av PicoBoot kräver att man löder extremt tunna kablar direkt på benen till konsolens IPL-chip. Det är ett jobb där marginalerna är små och ett darrigt finger kan leda till kortslutning.<br/>Vi utför alla installationer under <strong>mikroskop</strong> för att garantera perfekta lödpunkter och använder högkvalitativa, korta kablar för att minimera störningar och säkerställa snabbast möjliga boot-tid.',
  },
  packageSection: {
    title: 'Vad ingår i moddningen?',
    intro: 'Vi erbjuder ett komplett paket för att du ska komma igång direkt:',
    items: [
      '✅ Montering av Raspberry Pi Pico med senaste PicoBoot-mjukvaran',
      '✅ SD2SP2-adapter (för smidig lagring under konsolen)',
      '✅ Installation av Swiss på ditt minneskort',
      '✅ Grundlig invändig rengöring och byte av kylpasta vid behov',
    ],
  },
  ctaBtn: 'BOKA DIN PICOBOOT-INSTALLATION HÄR',
};

const contentEn: GamecubeContent = {
  meta: {
    title: 'GameCube PicoBoot Mod - Play from SD Card | mkFix',
    description: 'Upgrade your Nintendo GameCube with PicoBoot. Play backups directly from an SD card, unlock region-free gaming and improve video fidelity. Professional installation in Malmö.',
    keywords: 'GameCube, PicoBoot, Swiss, SD2SP2, GameCube mod, repair, retro games, Malmö, mkFix',
    ogTitle: 'GameCube PicoBoot Mod - The Ultimate Retro Upgrade | mkFix',
    ogDescription: 'Forget scratched discs and tired optical lasers. With PicoBoot, your GameCube boots instantly into Swiss right from an SD card.',
  },
  hero: {
    titleHtml: 'GameCube <span>PicoBoot</span>: The Modern Way to Play Retro',
    p1Html: 'Is your GameCube struggling to read discs, or do you simply want to preserve fragile optical media?<br/><strong>PicoBoot</strong> is a modern hardware modification using a Raspberry Pi Pico that boots your console directly into <strong>Swiss</strong>, the definitive GameCube homebrew interface.<br/>This allows you to load your entire library digitally from an SD card while keeping the console aesthetic completely original.',
    h2: 'Why choose PicoBoot?',
    p2: 'Unlike legacy modchips, PicoBoot is ultra-fast, robust, and versatile. It does not replace or disable your optical drive, but makes it virtually redundant. It is the most reliable and cost-effective method to future-proof your GameCube.',
  },
  benefits: {
    title: 'Benefits of PicoBoot & Swiss:',
    items: [
      '✅ <strong>Play backups</strong> of your game collection directly from MicroSD',
      '✅ <strong>100% Region-Free:</strong> Enjoy NTSC-U, NTSC-J, and PAL games on one system',
      '✅ <strong>Forced progressive scan:</strong> Output 480p on titles that originally only rendered at 480i',
      '✅ <strong>Zero laser wear:</strong> Eliminates strain on fragile optical lasers and spindle motors',
      '✅ <strong>Preserves OEM appearance:</strong> Zero exterior shell cuts or visible alterations',
    ],
  },
  soldering: {
    title: 'Precision Microsoldering',
    textHtml: 'Installing PicoBoot requires soldering microscopic wires directly onto the tiny legs of the motherboard IPL chip. Tolerances are paper-thin and a slip can bridge power rails.<br/>We perform every installation under a <strong>high-magnification stereo microscope</strong> using premium silicone-insulated ultra-short wires to minimize RF interference and ensure lightning-fast boot times.',
  },
  packageSection: {
    title: 'What is included in the mod?',
    intro: 'We provide an all-inclusive turnaround so you can jump right in:',
    items: [
      '✅ Raspberry Pi Pico installation flashed with the latest PicoBoot firmware',
      '✅ SD2SP2 adapter (tucks flush underneath the console in serial port 2)',
      '✅ Swiss software configuration on your memory card',
      '✅ Thorough internal de-dusting and thermal compound inspection',
    ],
  },
  ctaBtn: 'BOOK YOUR PICOBOOT INSTALLATION HERE',
};

export function getGamecubeContent(lang: Locale = 'sv'): GamecubeContent {
  return lang === 'en' ? contentEn : contentSv;
}
