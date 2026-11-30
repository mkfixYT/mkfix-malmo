// src/i18n/pages/blog.ts
import type { Locale } from '../config';

export interface BlogPageContent {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  hero: {
    titleHtml: string;
    subtitle: string;
  };
  filters: {
    all: string;
    tmr: string;
    retro: string;
    guide: string;
    tips: string;
  };
  card: {
    latestTag: string;
    defaultBadge: string;
    readMore: string;
    defaultTitle: string;
    defaultDesc: string;
  };
  post: {
    expertTipBadge: string;
    publishedLabel: string;
    locationLabel: string;
  };
}

const contentSv: BlogPageContent = {
  meta: {
    title: 'mkFix Case Studies & Nyheter | Verkstadsblogg',
    description: 'Häng med bakom kulisserna i mkFix-verkstaden i Malmö. Vi lagar och modifierar kontroller, konsoler och elektronik och delar med oss av guider och case studies.',
    ogTitle: 'mkFix Case Studies & Nyheter | Verkstadsblogg',
    ogDescription: 'Häng med bakom kulisserna i mkFix-verkstaden i Malmö. Reparationer, uppgraderingar och guider.',
  },
  hero: {
    titleHtml: 'mkFix <span>Case Studies</span> &amp; Nyheter',
    subtitle: 'Häng med bakom kulisserna i verkstaden. Här delar vi med oss av lagningar, uppgraderingar och guider.',
  },
  filters: {
    all: 'Visa alla',
    tmr: 'TMR Uppgradering',
    retro: 'Retro-fix',
    guide: 'Guider',
    tips: 'Tips',
  },
  card: {
    latestTag: 'Senaste',
    defaultBadge: 'Case Study',
    readMore: 'Läs hela inlägget',
    defaultTitle: 'Titel saknas',
    defaultDesc: 'Beskrivning saknas...',
  },
  post: {
    expertTipBadge: '💡 Expert-tips:',
    publishedLabel: 'Publicerat:',
    locationLabel: 'Plats: Malmö',
  },
};

const contentEn: BlogPageContent = {
  meta: {
    title: 'mkFix Case Studies & News | Workshop Blog',
    description: 'Follow along behind the scenes at the mkFix workshop in Malmö. We repair and mod controllers, game consoles, and electronics while sharing repair guides and case studies.',
    ogTitle: 'mkFix Case Studies & News | Workshop Blog',
    ogDescription: 'Follow along behind the scenes at the mkFix workshop in Malmö. Repairs, upgrades, and guides.',
  },
  hero: {
    titleHtml: 'mkFix <span>Case Studies</span> &amp; News',
    subtitle: 'Follow along behind the scenes in our workshop. Here we share repairs, hardware upgrades, and expert tips.',
  },
  filters: {
    all: 'Show all',
    tmr: 'TMR Upgrades',
    retro: 'Retro Repairs',
    guide: 'Guides',
    tips: 'Tips',
  },
  card: {
    latestTag: 'Latest',
    defaultBadge: 'Case Study',
    readMore: 'Read full article',
    defaultTitle: 'Title missing',
    defaultDesc: 'Description missing...',
  },
  post: {
    expertTipBadge: '💡 Expert tip:',
    publishedLabel: 'Published:',
    locationLabel: 'Location: Malmö',
  },
};

export function getBlogContent(lang: Locale = 'sv'): BlogPageContent {
  return lang === 'en' ? contentEn : contentSv;
}
