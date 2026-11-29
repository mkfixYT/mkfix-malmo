// src/i18n/pages/tack.ts
import type { Locale } from "../config";

export interface TackPageContent {
  meta: {
    title: string;
    description: string;
    canonicalUrl: string;
  };
  heading: string;
  body: string;
  backHomeBtn: string;
  browseShopBtn: string;
  promo: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
}

export function getTackContent(lang: Locale): TackPageContent {
  if (lang === "en") {
    return {
      meta: {
        title: "Thank You for Your Request | mkFix Malmö",
        description:
          "Thank you for your repair booking request with mkFix in Malmö. We will get back to you as soon as possible.",
        canonicalUrl: "https://mkfix.se/en/tack/",
      },
      heading: "Thank you for your request!",
      body: "We have received your message and will get back to you as soon as possible (usually within a few hours or by the next business day) with a quote and available times.",
      backHomeBtn: "← Back to home",
      browseShopBtn: "🛒 Explore the shop",
      promo: {
        badge: "🎮 PLAY RIGHT AWAY WITHOUT WAITING",
        title: "Would you rather get a ready-to-play controller straight away?",
        subtitle:
          "While you wait for a reply – did you know you can buy our professionally built controllers with magnetic TMR sensors straight from the shop? Shipped tracked same or next business day with a 6-month warranty!",
        ctaText: "SHOP OUR MODDED CONTROLLERS HERE →",
      },
    };
  }

  return {
    meta: {
      title: "Tack för din förfrågan | mkFix Malmö",
      description:
        "Tack för din bokningsförfrågan hos mkFix i Malmö. Vi återkommer till dig så snart som möjligt.",
      canonicalUrl: "https://mkfix.se/tack/",
    },
    heading: "Tack för din förfrågan!",
    body: "Vi har tagit emot ditt meddelande och återkommer till dig så snart vi kan (oftast inom några timmar eller senast nästa vardag) med pris och tidsförslag.",
    backHomeBtn: "← Tillbaka till startsidan",
    browseShopBtn: "🛒 Utforska butiken",
    promo: {
      badge: "🎮 SPELA DIREKT UTAN ATT VÄNTA",
      title: "Vill du hellre ha en ny handkontroll direkt?",
      subtitle:
        "Medan du väntar på svar – visste du att du kan köpa våra proffsbyggda kontroller med magnetiska TMR-sensorer direkt ur butiken? Skickas spårbart samma eller nästa vardag med 6 månaders garanti!",
      ctaText: "KÖP VÅRA MODIFIERADE KONTROLLER HÄR →",
    },
  };
}
