// src/i18n/pages/services/gratisReparation.ts
import type { Locale } from '../../config';

export interface GratisReparationContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
  };
  hero: {
    titleHtml: string;
    leadHtml: string;
  };
  howItWorks: {
    title: string;
    items: string[];
  };
  lookingFor: {
    title: string;
    cards: { title: string; desc: string }[];
  };
  form: {
    title: string;
    subtitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    categoryPlaceholder: string;
    categoryOptions: { value: string; label: string }[];
    openedPlaceholder: string;
    openedYes: string;
    openedNo: string;
    messagePlaceholder: string;
    streamingLabel: string;
    photoLabel: string;
    submitBtn: string;
    sendingText: string;
    errorText: string;
  };
}

const contentSv: GratisReparationContent = {
  meta: {
    title: 'Gratis Reparation för YouTube | mkFix Malmö',
    description: 'Har du en unik, retro eller ovanlig pryl som behöver lagas? mkFix erbjuder gratis reparationer för intressanta objekt som visas på vår YouTube-kanal.',
    keywords: 'gratis reparation, YouTube lagning, laga retrokonsol gratis, mkFix Malmö, elektronikreparation, YouTube projekt',
    ogTitle: 'Laga din pryl gratis på YouTube | mkFix',
    ogDescription: 'Vi söker unika projekt! Vi bjuder på arbetskostnaden om vi får streama reparationen.',
  },
  hero: {
    titleHtml: 'Gratis reparation – om den är <span>intressant</span> nog!',
    leadHtml: 'Har du en pryl som samlar damm för att den är trasig, men som är för cool för att slängas? Jag letar ständigt efter spännande utmaningar till min <strong>YouTube-kanal</strong>. Om ditt objekt är unikt, nostalgiskt eller mekaniskt intressant bjuder jag på arbetskostnaden!',
  },
  howItWorks: {
    title: 'Hur fungerar det?',
    items: [
      '📺 <strong>Du får:</strong> Gratis arbetskostnad (du betalar endast eventuella reservdelar och frakt).',
      '🎥 <strong>Jag får:</strong> Tillåtelse att filma/streama hela processen till min YouTube-kanal.',
      '🛠️ <strong>Kravet:</strong> Det ska vara något utöver det vanliga. Inga vanliga handkontroller med stick drift (se våra ordinarie priser för det).',
    ],
  },
  lookingFor: {
    title: 'Vad letar jag efter?',
    cards: [
      {
        title: 'Retroleksaker & Spel',
        desc: 'Klassiska mekaniska/elektroniska spel som Tomy Tricky Traps, Kongman eller Atomic Pinball. Ju mer kugghjul och fjädrar, desto bättre!',
      },
      {
        title: 'Udda Handkontroller',
        desc: 'Har du en Resident Evil Chainsaw-kontroller, en Steel Battalion-panel eller något annat märkligt tillbehör som slutat fungera?',
      },
      {
        title: 'Sällsynta Konsoler',
        desc: 'Limited Edition-enheter, gamla handhållna LCD-spel (Game & Watch) eller prototyper.',
      },
      {
        title: '"Hopplösa" fall',
        desc: 'Enheter med svåra vattenskador eller trasiga kretskort som andra verkstäder har sagt nej till.',
      },
      {
        title: 'Sentimentala saker',
        desc: 'Har enheten en bra historia bakom sig? Berätta gärna. En bra historia är minst lika intressant.',
      },
      {
        title: 'Något unikt',
        desc: 'Är din enhet något gammalt eller sällsynt? Sånt är alltid superintressant att öppna upp och få att fungera igen.',
      },
    ],
  },
  form: {
    title: 'Skicka din projektförfrågan',
    subtitle: 'Beskriv vad du har för pryl. Om jag nappar på utmaningen hör jag av mig!',
    namePlaceholder: 'Ditt namn*',
    emailPlaceholder: 'Din e-post*',
    categoryPlaceholder: 'Typ av objekt',
    categoryOptions: [
      { value: 'retro-leksak', label: 'Mekanisk Retroleksak (t.ex. Tomy)' },
      { value: 'udda-kontroll', label: 'Udda/Sällsynt Handkontroll' },
      { value: 'retro-konsol', label: 'Gammal Konsol/Handhållen' },
      { value: 'annat-unikt', label: 'Annat unikt (beskriv nedan)' },
    ],
    openedPlaceholder: 'Har du öppnat upp enheten själv eller en annan reparatör?*',
    openedYes: 'Ja',
    openedNo: 'Nej',
    messagePlaceholder: 'Berätta om prylen! Vad är det för något, vad är felet och varför tror du den skulle bli bra på YouTube?',
    streamingLabel: 'Jag godkänner att reparationen filmas och publiceras på sociala medier.*',
    photoLabel: 'Bifoga bild (viktigt för att jag ska kunna bedöma objektet):',
    submitBtn: 'SKICKA PROJEKTFÖRSLAG',
    sendingText: 'Skickar ditt förslag...',
    errorText: 'Något gick fel: ',
  },
};

const contentEn: GratisReparationContent = {
  meta: {
    title: 'Free Repair for YouTube Projects | mkFix Malmö',
    description: 'Do you own a unique, retro, or rare gadget in need of repair? mkFix offers free labor repairs for interesting items featured on our YouTube channel.',
    keywords: 'free repair, YouTube repair video, free retro console repair, mkFix Malmo, electronics repair, YouTube tech project',
    ogTitle: 'Get Your Device Repaired for Free on YouTube | mkFix',
    ogDescription: 'Seeking unique restoration projects! We cover all labor fees if we can feature the repair on our channel.',
  },
  hero: {
    titleHtml: 'Free Repair – If It Is <span>Interesting</span> Enough!',
    leadHtml: 'Do you have an unusual vintage gadget gathering dust because it\'s broken, but simply too cool to throw away? I am constantly hunting for captivating hardware challenges for my <strong>YouTube channel</strong>. If your item is nostalgic, rare, or mechanically intriguing, labor is completely free!',
  },
  howItWorks: {
    title: 'How does it work?',
    items: [
      '📺 <strong>You get:</strong> 100% free repair labor (you only cover any replacement parts and return postage).',
      '🎥 <strong>I get:</strong> Permission to film/stream the entire teardown and soldering process for my YouTube channel.',
      '🛠️ <strong>The catch:</strong> It must be genuinely unique. Standard controllers with typical stick drift do not qualify (check our standard repair rates for those).',
    ],
  },
  lookingFor: {
    title: 'What kinds of projects am I looking for?',
    cards: [
      {
        title: 'Retro Toys & Mechanical Games',
        desc: 'Classic electromechanical arcade toys like Tomy Tricky Traps, Kongman, or Atomic Pinball. Gears, solenoids, and springs are welcome!',
      },
      {
        title: 'Weird & Exotic Controllers',
        desc: 'Resident Evil Chainsaw controllers, Steel Battalion cockpit panels, or bizarre regional peripherals that ceased working.',
      },
      {
        title: 'Rare Vintage Consoles',
        desc: 'Limited Edition variants, vintage LCD handhelds (Game & Watch), devkits, or unreleased prototypes.',
      },
      {
        title: '"Hopeless" Complex Cases',
        desc: 'Severely corroded circuit boards, battery acid catastrophes, or boards rejected by other commercial shops.',
      },
      {
        title: 'Sentimental Keepsakes',
        desc: 'Does your gadget have a heartfelt backstory? Tell me about it – great stories make compelling YouTube episodes.',
      },
      {
        title: 'Obscure Oddities',
        desc: 'Something historic, weird, or seldom seen in modern times? Restoring curious technology to life is my passion.',
      },
    ],
  },
  form: {
    title: 'Submit Your Project Proposal',
    subtitle: 'Describe your device below. If it fits the channel\'s upcoming episodes, I will reach out to you!',
    namePlaceholder: 'Your name*',
    emailPlaceholder: 'Your email*',
    categoryPlaceholder: 'Object type',
    categoryOptions: [
      { value: 'retro-leksak', label: 'Electromechanical Retro Toy (e.g. Tomy)' },
      { value: 'udda-kontroll', label: 'Rare/Unusual Controller' },
      { value: 'retro-konsol', label: 'Vintage Console / Handheld' },
      { value: 'annat-unikt', label: 'Other unique item (describe below)' },
    ],
    openedPlaceholder: 'Have you or another repairer opened the device?*',
    openedYes: 'Yes',
    openedNo: 'No',
    messagePlaceholder: 'Tell me about the item! What is it, what is broken, and why would it make a great YouTube teardown?',
    streamingLabel: 'I agree that this repair may be filmed and shared on social media and YouTube.*',
    photoLabel: 'Attach a photo (essential for evaluating project feasibility):',
    submitBtn: 'SUBMIT PROJECT PROPOSAL',
    sendingText: 'Submitting your proposal...',
    errorText: 'Something went wrong: ',
  },
};

export function getGratisReparationContent(lang: Locale = 'sv'): GratisReparationContent {
  return lang === 'en' ? contentEn : contentSv;
}
