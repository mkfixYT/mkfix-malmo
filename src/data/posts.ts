// src/data/posts.ts
import type { ImageMetadata } from 'astro';
import { resolveImage } from '../utils/images';
import { getLocalizedPath, type Locale } from '../i18n/config';

export interface PostImage {
  src: string | ImageMetadata;
  alt?: string;
  caption?: string;
}

export interface PostSection {
  title?: string;
  content?: string | string[]; // Can be a string or string[] (supports HTML tags like <strong>, <em>, <a>)
  expertTip?: string;           // Highlighted expert tip box
  bullets?: string[];           // Bullet points list
  images?: (string | PostImage)[]; // Image URLs or objects with custom alt text
}

export interface PostSectionI18n {
  title?: string;
  content?: string | string[];
  expertTip?: string;
  bullets?: string[];
}

export interface RawBlogPost {
  slug: string;
  title: string;
  description: string;
  pubDate: string;              // e.g. "05 Maj, 2026"
  isoDate?: string;             // e.g. "2026-05-05" for ISO sorting & Intl formatting
  badge?: string;               // e.g. "Case study #2", "Guide"
  categories?: string;          // e.g. "case study, guider, tmr uppgradering" (filters: all, tmr, retro, guide, tips)
  isLatest?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  keywords?: string;
  canonicalUrl?: string;
  intro?: string | string[];    // Lead intro text before sections
  sections: PostSection[];
  i18n?: {
    en?: {
      title?: string;
      description?: string;
      ogTitle?: string;
      ogDescription?: string;
      badge?: string;
      intro?: string | string[];
      sections?: PostSectionI18n[];
    };
  };
}

export interface ResolvedPostImage {
  src: ImageMetadata | string;
  alt: string;
  caption?: string;
}

export interface ResolvedPostSection {
  title?: string;
  content?: string[];
  expertTip?: string;
  bullets?: string[];
  images?: ResolvedPostImage[];
}

export interface BlogPost extends Omit<RawBlogPost, 'sections' | 'intro'> {
  intro?: string[];
  sections: ResolvedPostSection[];
  heroImage?: ImageMetadata | string;
  displayDate?: string;
}

function resolveSectionImages(
  images?: (string | PostImage)[],
  defaultAlt?: string
): ResolvedPostImage[] | undefined {
  if (!images || images.length === 0) return undefined;
  return images.map((img, idx) => {
    if (typeof img === 'string') {
      return {
        src: resolveImage(img),
        alt: defaultAlt ? `${defaultAlt} bild ${idx + 1}` : `Bild ${idx + 1}`,
      };
    }
    return {
      src: resolveImage(img.src),
      alt: img.alt || (defaultAlt ? `${defaultAlt} bild ${idx + 1}` : `Bild ${idx + 1}`),
      caption: img.caption,
    };
  });
}

// ============================================================================
// ALL BLOG POSTS ARE DEFINED HERE
// To add a new post, just add a new object to this array with text & image URLs!
// ============================================================================
export const rawPosts: RawBlogPost[] = [
  // --- Case Study #2: TMR, Game Gear, Mac, etc. ---
  {
    slug: 'tmr-gamegear-mm',
    title: 'Case Study: TMR-sticks, game gear, game cube, mac, nintendo switch och blu ray | mkFix Malmö',
    description: 'Se våra reparationer denna veckan!',
    ogTitle: 'Case Study: TMR-sticks, game gear, game cube, mac, nintendo switch och blu ray | mkFix Malmö',
    ogDescription: 'Vi visar hur vi räddar kontroller och konsoler i verkstaden. Kolla in TMR och switch reparationerna!',
    keywords: 'TMR sticks case study, game gear recap, Nintendo switch laddar ej joycons, laga handkontroll Malmö, K-Silver TMR, blu ray reparation',
    canonicalUrl: 'https://mkfix.se/blog/tmr-gamegear-mm/',
    badge: 'Case study #2',
    categories: 'case study, guider, tmr uppgradering',
    pubDate: '05 Maj, 2026',
    isoDate: '2026-05-05',
    isLatest: false,
    intro: 'Nu har jag inte varit så superbra på att hålla bloggen uppdaterad ofta, men detta har hänt sedan sist!',
    sections: [
      {
        title: '🕹️ TMR-Uppgradering: K-Silver',
        content: 'Vi bytte ut slitna, driftande joysticks till splitternya <strong>K-Silver TMR sticks</strong>. Det här är den ultimata lösningen för dig som vill slippa stick drift permanent! 🧲✨. Som ni ser så var det en del kontroller som blev fixade',
        images: [
          { src: '/img/2026/0505/tmr 1.jpg', alt: 'Gamla joysticks och nya Malmö' },
          { src: '/img/2026/0505/tmr 2.jpg', alt: 'TMR uppgradering Malmö' },
          { src: '/img/2026/0505/tmr 3.jpg', alt: 'Två lagade playstation 5 kontroller Malmö' },
          { src: '/img/2026/0505/tmr 4.jpg', alt: 'Tre lagade PS5 kontroller Malmö' },
          { src: '/img/2026/0505/tmr 5.jpg', alt: 'Närbild nya TMR sticks Malmö' },
        ],
      },
      {
        title: 'Mac som inte startade',
        content: 'Vi gav oss på en lite äldre macbook air som inte alls ville starta, visade sig vara touchpaden som spökade och nu är den tillbaka till sitt vanliga jag.',
        images: [
          { src: '/img/2026/0505/mac.jpg', alt: 'Reparation av Macbook air Malmö' },
        ],
      },
      {
        title: 'Glömsk Nintendo Gamecube',
        content: 'Denna Nintendo Gamecube glömde hela tiden sina inställningar. Visade sig att den behövde ett nytt batteri och nu kommer den ihåg allt!',
        images: [
          { src: '/img/2026/0505/gamecube.jpg', alt: 'Reparation av Nintendo Game cube Malmö' },
        ],
      },
      {
        title: 'Blu ray spelare med dålig lucka',
        content: 'En blu ray spelare som inte kan öppna sin lucka är inget att ha. Vi fixade den genom att ersätta ett gummiband vid motorn samt ge den nytt plastfett.',
        images: [
          { src: '/img/2026/0505/bluray.jpg', alt: 'Reparation av Blu ray spelare Malmö' },
        ],
      },
      {
        title: '🕹️ Fishy Sega Game gear!',
        content: 'Detta var ett projekt. En Game gear som hade kommit in. Problemet? Samma som vanligt. Alla kondensatorer hade läckt och luktade fisk, skärmen startade inte alls. Vi tog av dem gamla, rensade kretskortet som lyckligtvis nog inte hade blivit skadat och installerade nya kondensatorer. Nu funkar den exakt som ny!',
        images: [
          { src: '/img/2026/0505/gamegear1.jpg', alt: 'Game gear som inte fungerade Malmö' },
          { src: '/img/2026/0505/gamegear2.jpg', alt: 'Gamegear fungerar igen Malmö' },
        ],
      },
      {
        title: '🕹️ Nintendo switch som inte laddade joycons',
        content: 'Visade sig att en diod hade dött och blev ersatt. Kunden ville också ha service så den fick konsolen rengjord samt ny kylarpasta.',
        images: [
          { src: '/img/2026/0505/switch1.jpg', alt: 'Gammal kylarpasta Malmö' },
          { src: '/img/2026/0505/switch2.jpg', alt: 'nintendo switch reparation Malmö' },
          { src: '/img/2026/0505/switch3.jpg', alt: 'Nintendo switch ny kylarpasta Malmö' },
        ],
      },
    ],
    i18n: {
      en: {
        title: 'Case Study: TMR Sticks, Game Gear Recap, GameCube, Mac, Nintendo Switch & Blu-ray | mkFix Malmö',
        description: 'See our workshop repairs this week! TMR joystick upgrades, Sega Game Gear capacitor recap, GameCube and Switch fixes.',
        ogTitle: 'Case Study: TMR Sticks, Game Gear, GameCube, Mac & Switch | mkFix Malmö',
        ogDescription: 'A look inside our Malmö workshop fixing controllers, classic retro handhelds, and electronics.',
        badge: 'Case Study #2',
        intro: 'We haven\'t always been the quickest at updating the blog, but here is an exciting look at what\'s been happening in the workshop lately!',
        sections: [
          {
            title: '🕹️ TMR Upgrade: K-Silver',
            content: 'We replaced worn, drifting potentiometers with brand-new <strong>K-Silver TMR magnetic sticks</strong>. This is the ultimate permanent cure for stick drift! 🧲✨ As you can see, quite a few controllers were treated to this upgrade.',
          },
          {
            title: 'MacBook Air No-Power Repair',
            content: 'We tackled an older MacBook Air that refused to boot. It turned out to be a shorted trackpad preventing power-on. With that resolved, it is back in daily action.',
          },
          {
            title: 'Forgetful Nintendo GameCube',
            content: 'This Nintendo GameCube kept forgetting its system time and calendar settings on every shutdown. A fresh tabbed coin battery was soldered in, and now its memory is restored!',
          },
          {
            title: 'Blu-ray Player Tray Fix',
            content: 'A Blu-ray player that can\'t open its disc drive isn\'t very useful. We fixed it by replacing the aged drive motor belt and applying fresh synthetic grease to the gears.',
          },
          {
            title: '🕹️ Fishy Sega Game Gear!',
            content: 'This was quite the project. A Sega Game Gear arrived in the shop. The problem? The usual suspect. All surface-mount electrolytic capacitors had ruptured, giving off that telltale fishy smell, and the screen wouldn\'t turn on at all. We desoldered the old cans, washed the PCB clean (luckily no severe trace damage had set in), and soldered in high-grade modern capacitors. Now it plays like factory new!',
          },
          {
            title: '🕹️ Nintendo Switch Not Charging Joy-Cons',
            content: 'It turned out a blown SMD diode on the rail power delivery circuit was the culprit. We replaced the faulty diode, and because the owner also requested general maintenance, we treated the console to an internal cleaning and fresh thermal paste.',
          },
        ],
      },
    },
  },

  // --- Case Study #1: TMR & Shell Swap ---
  {
    slug: 'tmr-och-shellswap',
    title: 'Case Study: TMR-sticks & Nintendo DS Renovering | mkFix Malmö',
    description: 'Se hur vi åtgärdade stick drift permanent med K-Silver TMR-sticks och utförde ett komplett skärm- och skalbyte på en klassisk Nintendo DS. Läs vår case study!',
    ogTitle: 'Case Study: Från Stick Drift till TMR-precision | mkFix',
    ogDescription: 'Vi visar hur vi räddar kontroller och konsoler i verkstaden. Kolla in gårdagens jobb på TMR-sticks och Nintendo DS!',
    keywords: 'TMR sticks case study, Nintendo DS skärmbyte, Nintendo DS shell swap, laga handkontroll Malmö, K-Silver TMR, reparera Nintendo DS',
    canonicalUrl: 'https://mkfix.se/blog/tmr-och-shellswap/',
    badge: 'Case study #1',
    categories: 'case study',
    pubDate: '01 April, 2026',
    isoDate: '2026-04-01',
    isLatest: false,
    intro: 'Igår var en produktiv dag i verkstaden! Vi fick in både moderna pro-kontroller och en riktig Nintendo-klassiker för lite välbehövlig kärlek.',
    sections: [
      {
        title: '🕹️ TMR-Uppgradering: K-Silver',
        content: 'Vi bytte ut slitna, driftande joysticks till splitternya <strong>K-Silver TMR sticks</strong>. Det här är den ultimata lösningen för dig som vill slippa stick drift permanent! 🧲✨',
        images: [
          { src: '/img/2026/0405/joystick swap.webp', alt: 'kontrollreparation Malmö' },
          { src: '/img/2026/0405/tmr upgradering.webp', alt: 'TMR uppgradering Malmö' },
        ],
      },
      {
        title: '👾 Nintendo DS: Skärmbyte & Shell Swap',
        content: 'Vi gav också en klassisk Nintendo DS nytt liv med en ny skärm och en fräsch "shell swap". Det är alltid tillfredsställande att se en gammal trotjänare se ut som ny igen. Blev ganska snyggt, eller vad tycker ni? 💎',
        images: [
          { src: '/img/2026/0405/skalbyte.jpg', alt: 'Reparation av Nintendo DS Malmö' },
        ],
      },
    ],
    i18n: {
      en: {
        title: 'Case Study: TMR Sticks & Nintendo DS Restoration | mkFix Malmö',
        description: 'See how we cured stick drift permanently with K-Silver TMR sticks and completed a full shell and screen swap on a classic Nintendo DS!',
        ogTitle: 'Case Study: From Stick Drift to TMR Precision | mkFix',
        ogDescription: 'Inside our workshop restoring controllers and vintage handhelds. Check out yesterday\'s TMR upgrade and Nintendo DS project!',
        badge: 'Case Study #1',
        intro: 'Yesterday was a busy, productive day in the workshop! We welcomed both modern competitive controllers and a genuine Nintendo classic in need of some TLC.',
        sections: [
          {
            title: '🕹️ TMR Upgrade: K-Silver',
            content: 'We replaced worn, drifting analog sticks with brand-new <strong>K-Silver TMR sticks</strong>. This is the definitive permanent solution to eliminate stick drift forever! 🧲✨',
          },
          {
            title: '👾 Nintendo DS: Screen Replacement & Shell Swap',
            content: 'We also gave a beloved classic Nintendo DS a whole new lease on life with a pristine replacement screen and a fresh shell swap. There is nothing more satisfying than seeing an old favorite look factory fresh again. Turned out sharp, don\'t you think? 💎',
          },
        ],
      },
    },
  },

  // --- Guide: Undvik Stick Drift ---
  {
    slug: 'undvik-stickdrift',
    title: '3 tips för att undvika Stick Drift',
    description: 'Små enkla knep som gör att din handkontroll håller betydligt längre...',
    ogTitle: 'Slipp Stick Drift: 3 tips som faktiskt fungerar | mkFix',
    ogDescription: 'Vi delar med oss av våra bästa expertknep för att hålla dina analoga spakar i toppskick.',
    keywords: 'stick drift, förebygga stick drift, laga handkontroll Malmö, DualSense reparation, Xbox Elite drift, rengöra joystick, hall effect, mkFix',
    canonicalUrl: 'https://mkfix.se/blog/undvik-stickdrift/',
    badge: 'Guide',
    categories: 'guide tips underhåll',
    pubDate: '05 April, 2026',
    isoDate: '2026-04-05',
    isLatest: false,
    intro: 'Det finns inget mer frustrerande än en joystick som lever sitt eget liv mitt i en intensiv match. <strong>Stick drift</strong> är det vanligaste problemet för moderna kontroller som DualSense och Xbox Elite, men med rätt skötsel kan du faktiskt fördröja (och ibland helt undvika) att problemet uppstår. Här är våra tre bästa tips från verkstaden!',
    sections: [
      {
        title: '1. Förvara din kontroll rätt 📦',
        content: 'Många låter handkontrollen ligga löst i soffan eller nerklämd i en låda. Om joysticken ligger under press åt ett håll under lång tid tröttas de interna fjädrarna ut, vilket leder till att spaken inte återgår till nollpunkten.',
        expertTip: 'Investera i ett <em>hard case</em> eller ett snyggt ställ där spakarna får vila helt fritt när de inte används.',
      },
      {
        title: '2. Håll rent från "plast-damm" 🧼',
        content: 'Har du märkt det där fina vita pulvret runt joystickens hals? Det är plast som skavs av när du rör spaken. Detta damm faller ner i <strong>potentiometern</strong> (sensorn) och stör de elektriska signalerna, vilket orsakar drift.',
        expertTip: 'Torka av spakens hals regelbundet med en mikrofiberduk. Om du vill gå steget längre kan "precision rings" minska friktionen och hindra skräp från att falla ner i kontrollen.',
      },
      {
        title: '3. Skippa huskurer – Använd rätt kemikalier ⚠️',
        content: 'Vi ser ofta kontroller som förstörts av WD-40 eller matolja. Det kan fungera i fem minuter, men det lämnar rester som förstör kretskortet på sikt. Om du absolut vill rengöra själv, använd endast tryckluft eller 99% Isopropanol.',
        expertTip: 'Kom ihåg att rengöring bara är en tillfällig fix om spaken redan börjat drifta. Den enda permanenta lösningen mot mekaniskt slitage är att uppgradera till magnetiska <strong>TMR Sticks</strong>.',
      },
    ],
    i18n: {
      en: {
        title: '3 Tips to Avoid Stick Drift on Your Controllers',
        description: 'Simple, practical habits that help your gamepad thumbsticks last significantly longer...',
        ogTitle: 'Stop Stick Drift: 3 Tips That Actually Work | mkFix',
        ogDescription: 'Expert bench tips from our repair workshop to keep your analog sticks in peak condition.',
        badge: 'Guide',
        intro: 'Nothing is more frustrating than a joystick that wanders on its own during a clutch gaming moment. <strong>Stick drift</strong> is the most rampant problem for modern controllers like the PS5 DualSense and Xbox Elite, but with proper handling, you can significantly postpone – and sometimes completely prevent – premature failure. Here are our top three tips straight from the workshop bench!',
        sections: [
          {
            title: '1. Store your controller properly 📦',
            content: 'Many gamers toss their controllers loosely on the sofa or cram them into packed drawers. When a thumbstick is held under continuous pressure in one direction, the internal centering springs experience mechanical fatigue, preventing the stick from snapping back to neutral center.',
            expertTip: 'Invest in a <em>hard travel case</em> or a dedicated display stand where joysticks rest completely uncompressed when not in use.',
          },
          {
            title: '2. Keep plastic friction dust away 🧼',
            content: 'Ever noticed that fine white powdery residue around the neck of the thumbstick shaft? That is plastic shaved off as the stick grinds against the outer ring. This abrasive dust drops straight into the <strong>potentiometer</strong> wiper tracks, causing signal noise and drift.',
            expertTip: 'Wipe down the thumbstick neck regularly with a clean microfiber cloth. To go one step further, "precision rings" can dampen friction and physically block debris from falling into the sensor housing.',
          },
          {
            title: '3. Skip the kitchen hacks – Use proper chemicals ⚠️',
            content: 'We frequently see controllers ruined by WD-40, cooking oil, or contact cleaners that dissolve plastics. While they might appear to work for five minutes, they leave sticky residues that destroy internal traces over time. If you want to clean contacts yourself, use only compressed air or 99% electronic-grade Isopropyl Alcohol (IPA).',
            expertTip: 'Remember that cleaning is only a temporary band-aid if a resistive wiper track is already mechanically ground down. The only permanent solution against friction wear is upgrading to contactless magnetic <strong>TMR Sticks</strong>.',
          },
        ],
      },
    },
  },
];

// Resolved posts exported for pages & components to consume
export const posts: BlogPost[] = rawPosts.map((post) => {
  const resolvedSections: ResolvedPostSection[] = post.sections.map((section) => ({
    ...section,
    content: Array.isArray(section.content)
      ? section.content
      : section.content
        ? [section.content]
        : undefined,
    images: resolveSectionImages(section.images, section.title || post.title),
  }));

  const firstImg = resolvedSections.find((s) => s.images && s.images.length > 0)?.images?.[0]?.src;

  return {
    ...post,
    intro: Array.isArray(post.intro) ? post.intro : post.intro ? [post.intro] : undefined,
    sections: resolvedSections,
    heroImage: firstImg,
  };
});

// Helper functions (mirrors products.ts)
export function getAllPosts(): BlogPost[] {
  return posts;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return posts.filter((p) => p.categories && p.categories.includes(category));
}

/**
 * Returns a localized BlogPost for the given locale (default 'sv').
 * If lang === 'en', uses the i18n.en translations while falling back gracefully.
 * Formats the displayed date using Intl.DateTimeFormat based on locale and isoDate.
 */
export function getLocalizedPost(post: BlogPost, lang: Locale = 'sv'): BlogPost {
  let displayDate = post.pubDate;
  if (post.isoDate) {
    try {
      const parsedDate = new Date(`${post.isoDate}T12:00:00Z`);
      displayDate = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'sv-SE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(parsedDate);
    } catch {
      displayDate = post.pubDate;
    }
  }

  if (lang !== 'en' || !post.i18n?.en) {
    return {
      ...post,
      canonicalUrl: `https://mkfix.se${getLocalizedPath(`/blog/${post.slug}/`, lang)}`,
      displayDate,
    };
  }

  const en = post.i18n.en;

  const localizedSections: ResolvedPostSection[] = post.sections.map((sec, idx) => {
    const enSec = en.sections?.[idx];
    if (!enSec) return sec;

    const enContent = enSec.content
      ? Array.isArray(enSec.content)
        ? enSec.content
        : [enSec.content]
      : sec.content;

    return {
      ...sec,
      title: enSec.title ?? sec.title,
      content: enContent,
      expertTip: enSec.expertTip ?? sec.expertTip,
      bullets: enSec.bullets ?? sec.bullets,
    };
  });

  const enIntro = en.intro
    ? Array.isArray(en.intro)
      ? en.intro
      : [en.intro]
    : post.intro;

  return {
    ...post,
    title: en.title || post.title,
    description: en.description || post.description,
    ogTitle: en.ogTitle || post.ogTitle || post.title,
    ogDescription: en.ogDescription || post.ogDescription || post.description,
    badge: en.badge || post.badge,
    intro: enIntro,
    sections: localizedSections,
    canonicalUrl: `https://mkfix.se${getLocalizedPath(`/blog/${post.slug}/`, 'en')}`,
    displayDate,
  };
}
