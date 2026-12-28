// src/i18n/pages/home.ts
import { getLocalizedPath, type Locale } from "../config";

export interface ServiceTag {
  label: string;
  variant: "time" | "bundle-tag" | "save-tag" | "new-tag";
}

export interface ServiceCardItem {
  name: string;
  price?: string;
  priceUnit?: string;
  priceText?: string;
  priceStyle?: string;
  cardClass?: string;
  cardStyle?: string;
  tags?: ServiceTag[];
  descHtml: string;
}

export interface PlatformGroup {
  icon: string;
  title: string;
  subtitle: string;
  cards: ServiceCardItem[];
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export interface HomePageContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    canonicalUrl: string;
    websiteDescription: string;
    faqSchemaItems: FaqSchemaItem[];
  };
  hero: {
    badge: string;
    subBadge: string;
    h1: string;
    leadHtml: string;
    ctaBook: string;
    ctaShop: string;
    mailInLead: string;
    mailInLinkText: string;
  };
  b2b: {
    badge: string;
    title: string;
    descHtml: string;
    perks: string[];
    ctaBtn: string;
    subCta: string;
  };
  servicesTitle: string;
  servicesSubtitle: string;
  platformGroups: PlatformGroup[];
  buyback: {
    badge: string;
    title: string;
    descHtml: string;
    perks: string[];
    ctaBtn: string;
    subCta: string;
  };
  youtube: {
    title: string;
    desc: string;
    liveBtn: string;
    liveCaption: string;
    popularTitle: string;
    video1Title: string;
    video1Caption: string;
    video2Title: string;
    video2Caption: string;
  };
  booking: {
    title: string;
    subtitle: string;
    dropoffLabel: string;
    dropoffTextHtml: string;
    workshopLabel: string;
    workshopText: string;
    expeditedBadge: string;
    expeditedNote: string;
    expeditedTitle: string;
    expeditedPrice: string;
    expeditedDesc: string;
    expeditedCheckboxValue: string;
    namePlaceholder: string;
    nameAria: string;
    emailPlaceholder: string;
    emailAria: string;
    phonePlaceholder: string;
    phoneAria: string;
    deviceAria: string;
    devicePlaceholder: string;
    deviceOptions: { value: string; label: string }[];
    openedAria: string;
    openedPlaceholder: string;
    openedYes: string;
    openedNo: string;
    messagePlaceholder: string;
    messageAria: string;
    contactPrefAria: string;
    contactPrefPlaceholder: string;
    contactPrefOptions: { value: string; label: string }[];
    photoLabel: string;
    submitBtn: string;
    directContactLead: string;
    directHoursNote: string;
  };
  expeditedBanner: {
    badge: string;
    title: string;
    price: string;
    desc: string;
    cta: string;
  };
  discord: {
    title: string;
    desc: string;
  };
  faq: {
    title: string;
    qTurnaround: string;
    aTurnaround: string;
    q1: string;
    a1: string;
    q2: string;
    a2: string;
    moreWarranty: string;
    q3: string;
    a3: string;
    q4: string;
    a4: string;
    warrantyIntro: string;
    coveredTitle: string;
    coveredItems: { label: string; text: string }[];
    notCoveredTitle: string;
    notCoveredItems: { label: string; text: string }[];
  };
  terms: {
    summary: string;
    clickToRead: string;
    intro: string;
    sections: { title: string; html: string }[];
    contact: { title: string; html: string };
  };
}

export function getHomeContent(lang: Locale): HomePageContent {
  const l = (path: string) => getLocalizedPath(path, lang);

  if (lang === "en") {
    return {
      meta: {
        title: "Repair & Mod Controllers, Consoles & Electronics | Malmö & PostNord | mkFix",
        description:
          "We repair and mod controllers, consoles, and electronics. From permanent TMR joysticks and HDMI replacements to micro-soldering. Workshop in Malmö & mail-in via PostNord across Sweden!",
        keywords:
          "controller repair malmö, console repair malmö, electronics repair malmö, stick drift repair malmö, TMR sensor upgrade, PS5 repair malmö, xbox repair malmö, micro-soldering malmö, nintendo switch repair, retro repair sweden, mail-in controller repair",
        ogTitle: "mkFix - Repair & Mod Controllers, Consoles & Electronics",
        ogDescription:
          "We repair and mod controllers, consoles, and electronics in Malmö or via mail-in across Sweden. Fixed prices and a 6-month warranty.",
        canonicalUrl: "https://mkfix.se/en/",
        websiteDescription:
          "Repair, mods, and upgrades for controllers, consoles, and electronics in Malmö and across Sweden via PostNord.",
        faqSchemaItems: [
          {
            question: "How fast is turnaround, and can I get priority / expedited service?",
            answer:
              "Repairs are typically completed within 24–48 hours. If you're in a rush or need it ready for a specific deadline, select Expedited / Priority Service (+149 SEK) in the booking form to jump to the front of the workbench queue.",
          },
          {
            question: "How can I be sure the repair was done properly?",
            answer:
              "I record all of my repairs or livestream them on YouTube. Customers always receive a link to the repair video if they want to watch it for maximum trust and transparency.",
          },
          {
            question: "Why use TMR sticks and what are they?",
            answer:
              "TMR sticks (Tunneling Magnetoresistance) use contactless magnetic sensors that never wear out mechanically, eliminating stick drift permanently. Traditional analog sticks wear down over time as the carbon track scrapes away.",
          },
          {
            question: "What does the mkFix warranty cover?",
            answer:
              "mkFix always includes a 6-month functional warranty on all replacement parts and work performed (such as TMR sensors, soldering, and battery replacements) under normal use.",
          },
          {
            question: "Can I mail in my controller if I don't live in Malmö?",
            answer:
              "Yes! We receive controllers by mail from all over Sweden every week. Send it tracked via PostNord, and we will repair and return it quickly and safely.",
          },
        ],
      },
      hero: {
        badge: "6 MO WARRANTY",
        subBadge: "Workshop in Malmö & PostNord across Sweden",
        h1: "Repair & mod controllers, consoles & electronics in Malmö",
        leadHtml:
          'Is your controller suffering from <strong>stick drift</strong>, is your console refusing to boot, or do you have <strong>electronics with broken ports or circuit boards</strong>?<br />At <strong>mkFix</strong>, we both <strong>repair and modify controllers, consoles, and electronics</strong>.<br />From permanent <strong>TMR joysticks</strong> and <strong>custom mods</strong> to <strong>HDMI port replacements, console cleaning</strong>, and <strong>advanced micro-soldering</strong>, we make your gear feel like new again.',
        ctaBook: "BOOK YOUR REPAIR",
        ctaShop: "🛒 Buy pre-modded TMR controller →",
        mailInLead: "Don't live in Malmö?",
        mailInLinkText: "Mail in via PostNord from anywhere in Sweden →",
      },
      b2b: {
        badge: "🏢 FOR GAME STORES & BUSINESSES",
        title: "Running a game store or retro shop? We repair your trade-in stock in bulk!",
        descHtml:
          "Got a crate of drifting controllers (PS1–PS5, Xbox, Switch), consoles that won't read discs, or Pokémon cartridges with dead save batteries? We offer <strong>discounted bulk pricing</strong>, fast workshop turnaround, and a <strong>6-month warranty</strong> for stores like <em>Spelgalaxen</em>, <em>Nostalgibutiken</em>, and game retailers across Sweden.",
        perks: [
          "📦 Volume discount at 5+ units",
          "⚡ Fast turnaround",
          "🛡️ 6 mo warranty",
          "🧾 Invoicing (F-skatt)",
        ],
        ctaBtn: "SEE BULK PRICING & OFFERS →",
        subCta: "Or text 079-032 06 05 directly",
      },
      servicesTitle: "REPAIR SERVICES & PRICING",
      servicesSubtitle:
        "Specialist Console & Controller Repairs | Fast Turnaround | 6-Month Warranty",
      platformGroups: [
        {
          icon: "🎮",
          title: "PlayStation 5 & Xbox Series X/S",
          subtitle: "Modern controllers — fast repairs",
          cards: [
            {
              cardClass: "service-card featured",
              tags: [{ label: "⚡ Approx. 1 hour", variant: "time" }],
              name: "TMR Sensor Upgrade",
              price: "449",
              priceUnit: "SEK",
              descHtml: `We replace your analog sticks with magnetic TMR sensors — a permanent solution that never gets stick drift. <br><br><a href="${l("/tjanster/tmr-sticks/")}" style="color: var(--accent); font-weight: bold;">What is TMR? Read more here →</a>`,
            },
            {
              cardClass: "service-card bundle",
              tags: [
                { label: "📦 Bundle", variant: "bundle-tag" },
                { label: "✓ Save 99 SEK", variant: "save-tag" },
              ],
              name: "TMR Upgrade + Full Service",
              price: "599",
              priceUnit: "SEK",
              descHtml:
                "Combine permanent magnetic TMR sensors with a complete teardown and deep cleaning to restore factory-fresh feel. (Reg. 698 SEK)",
            },
            {
              cardClass: "service-card",
              name: "Full Service & Deep Cleaning",
              price: "249",
              priceUnit: "SEK",
              descHtml:
                "Complete disassembly, internal and external deep cleaning of buttons, shell, and membranes, plus lubrication and full functional testing.",
            },
            {
              cardClass: "service-card",
              tags: [{ label: "🛠️ Custom & Mods", variant: "bundle-tag" }],
              name: "Shell Swaps & Clicky Mods",
              priceText: "Price on request",
              priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
              descHtml:
                "We install mods (such as clicky button mods, smart triggers, and paddles) as well as shell swaps if you order the parts online. Not sure what fits? We offer free consultation!",
            },
            {
              cardClass: "service-card",
              name: "USB-C Charging Port",
              price: "399",
              priceUnit: "SEK",
              descHtml:
                "Is the USB-C port on your PS5 controller loose or broken? We replace it for you!",
            },
            {
              cardClass: "service-card featured",
              tags: [
                { label: "✨ NEW", variant: "new-tag" },
                { label: "⚡ 24–48 hrs", variant: "time" },
              ],
              name: "HDMI Port Replacement (PS5 & Xbox Series)",
              price: "1 199",
              priceUnit: "SEK",
              descHtml: `Black screen or bent pins? We micro-solder a brand-new genuine HDMI 2.1 port with reinforced anchor pins and a 6-month warranty. <br><br><a href="${l("/tjanster/hdmi-port-byte/")}" style="color: var(--accent); font-weight: bold;">Read more about HDMI replacement →</a>`,
            },
            {
              cardClass: "service-card",
              tags: [{ label: "⚡ Approx. 2 hours", variant: "time" }],
              name: "TMR Upgrade — Scuf / Aim",
              price: "700",
              priceUnit: "SEK",
              descHtml:
                "Got a Scuf or Aim controller? These are more complex internally, and we upgrade them with TMR joysticks too.",
            },
            {
              cardClass: "service-card",
              name: "Thumbcap Replacement (PS5 & Xbox Series)",
              price: "99",
              priceUnit: "SEK",
              descHtml:
                "Worn, slick, or torn thumbsticks? We replace both thumbcaps with brand-new OEM-quality caps for PS5 DualSense or Xbox Series.",
            },
            {
              cardClass: "service-card featured",
              tags: [
                { label: "✨ CONSOLE SERVICE", variant: "new-tag" },
                { label: "⚡ 24–48 hrs", variant: "time" },
              ],
              name: "Service, Cleaning & Liquid Metal (PS5)",
              price: "649",
              priceUnit: "SEK",
              descHtml: `Deep cleaning of dust traps, fan, and heatsink, plus inspection and fresh Liquid Metal application for optimal cooling and a quiet console. <br><br><a href="${l("/tjanster/konsolrengoring/")}" style="color: var(--accent); font-weight: bold;">Read more about console cleaning →</a>`,
            },
            {
              cardClass: "service-card featured",
              tags: [
                { label: "✨ CONSOLE SERVICE", variant: "new-tag" },
                { label: "⚡ 24–48 hrs", variant: "time" },
              ],
              name: "Service, Cleaning & Thermal Paste (Xbox Series)",
              price: "649",
              priceUnit: "SEK",
              descHtml: `Complete teardown, deep cleaning of the massive heatsink and fan, and fresh high-performance thermal paste for Xbox Series X &amp; Series S. <br><br><a href="${l("/tjanster/konsolrengoring/")}" style="color: var(--accent); font-weight: bold;">Read more about console cleaning →</a>`,
            },
          ],
        },
        {
          icon: "🕹️",
          title: "PlayStation 4 & Xbox One",
          subtitle: "Older controllers deserve love too",
          cards: [
            {
              cardClass: "service-card featured",
              tags: [{ label: "⚡ Approx. 1 hour", variant: "time" }],
              name: "TMR Sensor Upgrade",
              price: "399",
              priceUnit: "SEK",
              descHtml: `We replace your analog sticks with magnetic TMR sensors — a permanent drift-free fix. <br><br><a href="${l("/tjanster/tmr-sticks/")}" style="color: var(--accent); font-weight: bold;">What is TMR? Read more here →</a>`,
            },
            {
              cardClass: "service-card bundle",
              tags: [
                { label: "📦 Bundle", variant: "bundle-tag" },
                { label: "✓ Save 99 SEK", variant: "save-tag" },
              ],
              name: "TMR Upgrade + Full Service",
              price: "549",
              priceUnit: "SEK",
              descHtml:
                "Eliminate stick drift with magnetic TMR sensors and get the controller thoroughly serviced and cleaned in the same bundle. (Reg. 648 SEK)",
            },
            {
              cardClass: "service-card",
              name: "Full Service & Deep Cleaning",
              price: "249",
              priceUnit: "SEK",
              descHtml:
                "Complete disassembly and deep cleaning of shell, buttons, D-pad, and PCB for DualShock 4 or Xbox One controllers.",
            },
            {
              cardClass: "service-card",
              tags: [{ label: "🛠️ Custom & Mods", variant: "bundle-tag" }],
              name: "Shell Swaps & Clicky Mods",
              priceText: "Price on request",
              priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
              descHtml:
                "Want clicky buttons, paddles, or a shell swap on your PS4 or Xbox One? Order the parts online and we'll handle the installation. We also advise on part compatibility.",
            },
            {
              cardClass: "service-card",
              tags: [{ label: "⚡ Modernization", variant: "new-tag" }],
              name: "USB-C Charging Port Mod (PS4)",
              price: "299",
              priceUnit: "SEK",
              descHtml:
                "Upgrade your DualShock 4 from a worn-out Micro-USB port to a modern, reversible, and durable USB-C charging port.",
            },
            {
              cardClass: "service-card featured",
              tags: [
                { label: "✨ NEW", variant: "new-tag" },
                { label: "⚡ 24–48 hrs", variant: "time" },
              ],
              name: "HDMI Port Replacement (PS4 & Xbox One)",
              price: "1 199",
              priceUnit: "SEK",
              descHtml: `Console powers on with no picture on TV? We micro-solder a reinforced genuine HDMI port with a 6-month warranty. <br><br><a href="${l("/tjanster/hdmi-port-byte/")}" style="color: var(--accent); font-weight: bold;">Read more about HDMI replacement →</a>`,
            },
            {
              cardClass: "service-card",
              name: "High-Capacity Battery (PS4)",
              price: "199",
              priceUnit: "SEK",
              descHtml:
                "We replace your aging battery with a brand-new 2600 mAh battery for much longer gaming sessions.",
            },
            {
              cardClass: "service-card",
              name: "Thumbcap Replacement (PS4 & Xbox One)",
              price: "99",
              priceUnit: "SEK",
              descHtml:
                "Common issue where rubber peels or cracks. We swap your thumbcaps for durable new OEM thumbcaps on PS4 DualShock 4 or Xbox One.",
            },
            {
              cardClass: "service-card featured",
              tags: [
                { label: "✨ CONSOLE SERVICE", variant: "new-tag" },
                { label: "⚡ 24–48 hrs", variant: "time" },
              ],
              name: "Service, Cleaning & Thermal Paste (PS4 & Xbox One)",
              price: "649",
              priceUnit: "SEK",
              descHtml: `Does your console sound like a jet engine? We perform a full teardown, deep clean the fan and heatsink, and apply fresh premium thermal paste. <br><br><a href="${l("/tjanster/konsolrengoring/")}" style="color: var(--accent); font-weight: bold;">Read more about console cleaning →</a>`,
            },
          ],
        },
        {
          icon: "🔴",
          title: "Nintendo Switch & GameCube",
          subtitle: "Joy-Con drift and classic controller fixes",
          cards: [
            {
              cardClass: "service-card featured",
              name: "TMR Joy-Con Upgrade",
              price: "299",
              priceUnit: "SEK / stick",
              descHtml: `Joy-Cons are notorious for drifting. We fix it permanently with TMR sensors! Both sticks for 399 SEK. <br><br><a href="${l("/tjanster/joycon-reparation/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
            {
              cardClass: "service-card",
              name: "Full Service & Cleaning",
              price: "149",
              priceUnit: "SEK",
              descHtml:
                "Deep cleaning and servicing of Switch Pro Controllers, Joy-Cons, or GameCube controllers.",
            },
            {
              cardClass: "service-card",
              name: "GameCube — Joystick Replacement",
              price: "349",
              priceUnit: "SEK",
              descHtml:
                "Is your stick drifting on its own? We replace the joystick with a new one. C-stick + main stick? Bundle pricing available!",
            },
            {
              cardClass: "service-card",
              name: "GameCube — PicoBoot Mod",
              price: "949",
              priceUnit: "SEK",
              descHtml: `We mod your GameCube with PicoBoot. Play backups and manage saves via micro-SD. Everything except the SD card is included. <br><br><a href="${l("/tjanster/gamecube-picoboot/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
          ],
        },
        {
          icon: "💾",
          title: "PlayStation 2 & PlayStation 3",
          subtitle: "DualShock 2 & DualShock 3 — Service, repair & mods",
          cards: [
            {
              cardClass: "service-card",
              name: "Flex-PCB Replacement (PS2)",
              price: "199",
              priceUnit: "SEK",
              descHtml: `Buttons stopped responding? We replace the flexible ribbon PCB that controls the button matrix so everything works again. <br><br><a href="${l("/tjanster/ps2-reparation/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
            {
              cardClass: "service-card",
              name: "Joystick Swap to Original Alps (PS2)",
              price: "199",
              priceUnit: "SEK",
              descHtml: `We replace drifting sticks with genuine Alps joysticks to restore that classic factory feel. <br><br><a href="${l("/tjanster/ps2-reparation/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
            {
              cardClass: "service-card",
              name: "Full Service & Cleaning",
              price: "149",
              priceUnit: "SEK",
              descHtml:
                "Disassembly and cleaning of contacts, buttons, and internal grime for DualShock 2 and DualShock 3.",
            },
            {
              cardClass: "service-card bundle",
              tags: [
                { label: "📦 Bundle", variant: "bundle-tag" },
                { label: "✓ Save 49 SEK", variant: "save-tag" },
              ],
              name: "Flex-PCB + Joystick Swap (PS2)",
              price: "349",
              priceUnit: "SEK",
              descHtml: `Combine both repairs at a bundle price — the best way to bring your classic PS2 controller back to life. <br><br><a href="${l("/tjanster/ps2-reparation/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
            {
              cardClass: "service-card",
              tags: [{ label: "🛠️ Custom & Mods", variant: "bundle-tag" }],
              name: "Shell Swaps & Modifications",
              priceText: "Price on request",
              priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
              descHtml:
                "Shell swaps and mods on PS2 and PS3 controllers are performed if you order the parts online. Reach out if you're unsure and we'll gladly consult before you buy!",
            },
            {
              cardClass: "service-card",
              name: "Thumbcap Replacement (PS2 & PS3)",
              price: "99",
              priceUnit: "SEK",
              descHtml:
                "Sticky, discolored, or worn-down analog sticks on DualShock 2 or DualShock 3? We fit fresh thumbcaps with OEM fit and grip.",
            },
          ],
        },
        {
          icon: "🟢",
          title: "Xbox 360",
          subtitle: "Hall Effect upgrade for the classic",
          cards: [
            {
              cardClass: "service-card featured",
              name: "Hall Effect Upgrade",
              price: "349",
              priceUnit: "SEK",
              descHtml: `We upgrade your Xbox 360 controller with Hall Effect joysticks and calibrate it for pinpoint accuracy again. <br><br><a href="${l("/tjanster/xbox-360-hall-effect/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
            {
              cardClass: "service-card",
              name: "Full Service & Cleaning",
              price: "149",
              priceUnit: "SEK",
              descHtml:
                "Deep cleaning of shell, D-pad, buttons, and internal dust for your Xbox 360 controller.",
            },
            {
              cardClass: "service-card",
              tags: [{ label: "🛠️ Custom & Mods", variant: "bundle-tag" }],
              name: "Shell Swaps & Modifications",
              priceText: "Price on request",
              priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
              descHtml:
                "Want to refresh your Xbox 360 controller with a new shell or custom buttons? Order the parts online and we'll install them. Free consultation on compatible parts.",
            },
            {
              cardClass: "service-card",
              name: "Thumbcap Replacement (Xbox 360)",
              price: "99",
              priceUnit: "SEK",
              descHtml:
                "Have the four tactile grip dots worn smooth? We install new black or classic light-gray Xbox 360 thumbcaps with a tight fit.",
            },
            {
              cardClass: "service-card featured",
              tags: [
                { label: "✨ CONSOLE SERVICE", variant: "new-tag" },
                { label: "⚡ 24–48 hrs", variant: "time" },
              ],
              name: "Service, Cleaning & Thermal Paste (Xbox 360)",
              price: "499",
              priceUnit: "SEK",
              descHtml: `Thorough internal service, dust removal from heatsink and fan, and fresh thermal paste. Protects against overheating and reduces fan noise. <br><br><a href="${l("/tjanster/konsolrengoring/")}" style="color: var(--accent); font-weight: bold;">Read more about console cleaning →</a>`,
            },
          ],
        },
        {
          icon: "📺",
          title: "Retro — SEGA Game Gear & PlayStation 1",
          subtitle: "Bringing old favorites back to life",
          cards: [
            {
              cardClass: "service-card",
              name: "Game Gear — Recap",
              price: "from 749",
              priceUnit: "SEK",
              descHtml: `Game Gear capacitors are notorious for leaking. We recap the board with modern non-leaking capacitors! <br><br><a href="${l("/tjanster/game-gear/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
            {
              cardClass: "service-card",
              name: "PS1 Joystick Replacement",
              price: "299",
              priceUnit: "SEK",
              descHtml: `Drifting PlayStation 1 controller? We replace your joysticks with new ones. <br><br><a href="${l("/tjanster/ps1-ps2-reparation/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
            {
              cardClass: "service-card",
              name: "Full Service & Cleaning",
              price: "149",
              priceUnit: "SEK",
              descHtml:
                "Gentle disassembly and cleaning of classic PS1 and DualShock 1 controllers.",
            },
            {
              cardClass: "service-card",
              tags: [{ label: "🛠️ Custom & Mods", variant: "bundle-tag" }],
              name: "Shell Swaps & Modifications (PS1)",
              priceText: "Price on request",
              priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
              descHtml:
                "We perform shell swaps and mods on PlayStation 1 controllers if you order the parts online. Free compatibility consultation included.",
            },
            {
              cardClass: "service-card",
              name: "Thumbcap Replacement (PS1)",
              price: "99",
              priceUnit: "SEK",
              descHtml:
                "Give your PlayStation 1 DualShock controller new thumbcaps with the classic convex retro profile and textured grip.",
            },
          ],
        },
        {
          icon: "🔧",
          title: "Other & General Services",
          subtitle: "Cartridges, consoles, custom mods & more",
          cards: [
            {
              cardClass: "service-card",
              name: "Console Service & Cleaning",
              price: "from 499",
              priceUnit: "SEK",
              descHtml: `Deep cleaning of fans and heatsinks plus thermal paste replacement (Liquid Metal on PS5). Xbox 360: 499 SEK. PS5, Xbox Series, PS4 &amp; Xbox One: 649 SEK. <br><br><a href="${l("/tjanster/overhettning/")}" style="color: #ef4444; font-weight: bold;">🔥 Beeping or overheating console? Read here →</a><br><a href="${l("/tjanster/konsolrengoring/")}" style="color: var(--accent); font-weight: bold;">Read more about cleaning →</a>`,
            },
            {
              cardClass: "service-card",
              name: "Cartridge — Battery Replacement",
              price: "199",
              priceUnit: "SEK",
              descHtml: `We replace the dead save battery in games like Pokémon Crystal so your saves work again! <br><br><a href="${l("/tjanster/cartridge-batteribyte/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
            {
              cardClass: "service-card",
              name: "Other Service",
              price: "from 199",
              priceUnit: "SEK",
              descHtml:
                "We help with charging ports, buttons, and battery swaps. Get in touch for a quote!",
            },
            {
              cardClass: "service-card",
              name: "Custom Mods",
              priceText: "Price on request",
              priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
              descHtml: `Back buttons, USB-C mods, and more. Personalize and upgrade your controller. <br><br><a href="${l("/tjanster/custom-mods/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
            {
              cardClass: "service-card featured",
              name: "Free Diagnostics",
              priceText: "Free",
              priceStyle: "color: #22c55e;",
              descHtml:
                "Not sure what's wrong? We diagnose it for free and tell you what needs fixing. If you choose not to proceed, you pay nothing.",
            },
            {
              cardClass: "service-card bundle",
              tags: [{ label: "✨ NEW", variant: "new-tag" }],
              name: "General Electronics",
              priceText: "Quoted after diagnostics",
              priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
              descHtml: `We fix more than just gaming gear! PCB soldering, headphone repairs, and household electronics. <br><br><a href="${l("/tjanster/elektronikreparation/")}" style="color: var(--accent); font-weight: bold;">Read more here →</a>`,
            },
            {
              cardClass: "service-card featured",
              cardStyle:
                "border-color: rgba(56, 189, 248, 0.6); background: linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(15, 23, 42, 0.9));",
              tags: [
                { label: "✨ NEW SERVICE", variant: "new-tag" },
                { label: "Micro-soldering", variant: "bundle-tag" },
              ],
              name: "Console HDMI Port Replacement",
              price: "1 199",
              priceUnit: "SEK",
              descHtml: `PlayStation 5, PS4, Xbox Series X/S &amp; Xbox One for 1 199 SEK. Also PS3, Xbox 360, Wii U, and Switch Dock from 499–999 SEK. 6 mo warranty. <br><br><a href="${l("/tjanster/hdmi-port-byte/")}" style="color: var(--accent); font-weight: bold;">See all prices &amp; read more →</a>`,
            },
            {
              cardClass: "service-card featured",
              cardStyle:
                "border-color: rgba(56, 189, 248, 0.6); background: linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(15, 23, 42, 0.9));",
              tags: [
                { label: "🏢 B2B & STORES", variant: "bundle-tag" },
                { label: "Bulk pricing", variant: "save-tag" },
              ],
              name: "Business & Game Stores (Bulk)",
              priceText: "Generous volume discount",
              priceStyle: "font-size: 1.25rem; letter-spacing: 0;",
              descHtml: `We service batches of controllers, consoles, and cartridges for shops like Spelgalaxen &amp; Nostalgibutiken. 6 mo warranty &amp; invoicing. <br><br><a href="${l("/foretag/")}" style="color: var(--accent); font-weight: bold;">See our B2B offer here →</a>`,
            },
          ],
        },
      ],
      buyback: {
        badge: "💰 WE BUY YOUR CONTROLLERS",
        title: "Don't want to repair your old controller? Sell it to us instead!",
        descHtml:
          "We buy controllers with stick drift, loose ports, or worn parts — as well as fully working units (PS5, Xbox, Switch, retro). Get <strong>paid via Swish</strong> or trade in for an <strong>extra discount</strong> on a new TMR-modded controller in our shop.",
        perks: [
          "⚡ Same-day Swish",
          "🔄 Extra trade-in value",
          "♻️ Reduce e-waste",
          "📍 Malmö & PostNord",
        ],
        ctaBtn: "SEE PRICE LIST & SELL HERE →",
        subCta: "Or text 079-032 06 05",
      },
      youtube: {
        title: "📺 mkFix on YouTube",
        desc: "Watch my repairs live or check out my guides on calibration and upgrades.",
        liveBtn: "WATCH LIVESTREAM HERE",
        liveCaption: "Click to see if I am live right now on YouTube",
        popularTitle: "My most popular guides",
        video1Title: "PS5 Controller TMR Upgrade guide",
        video1Caption: "PS5 Controller TMR Upgrade",
        video2Title: "Calibrate your Xbox controller guide",
        video2Caption: "Calibrate your Xbox controller",
      },
      booking: {
        title: "Book your repair",
        subtitle:
          "Describe the issue and I'll get back to you with a quote and available times. Drop off in Malmö or mail in via PostNord from anywhere in Sweden!",
        dropoffLabel: "Drop-off & Pick-up:",
        dropoffTextHtml: "08:00 – 22:00 <small>(by appointment)</small>",
        workshopLabel: "Workshop hours:",
        workshopText: "Usually between 14:00 – 22:00",
        expeditedBadge: "In a rush?",
        expeditedNote: "Select Priority (+149 SEK) in the booking form to jump to the front of the queue.",
        expeditedTitle: "Expedited / Priority Service",
        expeditedPrice: "+149 SEK",
        expeditedDesc: "In a hurry or need your device ready by a specific time? Your repair will be prioritized directly on the workbench ahead of the standard queue.",
        expeditedCheckboxValue: "Yes, priority (+149 SEK)",
        namePlaceholder: "Your name*",
        nameAria: "Your name",
        emailPlaceholder: "Your email*",
        emailAria: "Your email",
        phonePlaceholder: "Phone (e.g. 070-123 45 67 or +46...)",
        phoneAria: "Phone number",
        deviceAria: "Select device",
        devicePlaceholder: "Select device*",
        deviceOptions: [
          { value: "konsolservice", label: "Service, Cleaning & Thermal Paste / Liquid Metal (Console)" },
          { value: "hdmi-byte", label: "HDMI Port Replacement (PS5, PS4, Xbox, Console)" },
          { value: "ps5", label: "PlayStation 5" },
          { value: "ps4", label: "PlayStation 4" },
          { value: "ps3", label: "PlayStation 3" },
          { value: "xbox", label: "Xbox Series/One" },
          { value: "scuf-aim", label: "Scuf/Aim" },
          { value: "switch", label: "Nintendo Switch" },
          { value: "gamecube", label: "Nintendo GameCube" },
          { value: "xbox 360", label: "Xbox 360" },
          { value: "ps2", label: "PlayStation 2" },
          { value: "ps1", label: "PlayStation 1" },
          { value: "annat", label: "Other / Console" },
          { value: "ovrig-elektronik", label: "Other electronics (PCBs, soldering, etc.)" },
        ],
        openedAria: "Have you or another repair shop opened the device?",
        openedPlaceholder: "Have you or another repair shop opened the device?*",
        openedYes: "Yes",
        openedNo: "No",
        messagePlaceholder:
          "Describe the issue (e.g. console service/thermal paste, stick drift, thumbcap swap, broken HDMI port, or buttons)",
        messageAria: "Describe the issue",
        contactPrefAria: "Preferred contact method",
        contactPrefPlaceholder: "Preferred contact method",
        contactPrefOptions: [
          { value: "email", label: "Email" },
          { value: "sms", label: "SMS / Text" },
          { value: "call", label: "Phone call" },
        ],
        photoLabel: "Attach a photo of the device (optional):",
        submitBtn: "SEND REQUEST",
        directContactLead: "Prefer direct contact? Call or text:",
        directHoursNote:
          "Drop-off available 08:00 – 22:00 (every day by appointment). Workshop repairs are normally done 14:00 – 22:00.",
      },
      expeditedBanner: {
        badge: "⚡ Add-on Service",
        title: "Expedited & Priority Service",
        price: "+149 SEK",
        desc: "Need your gear fixed urgently for a tournament, tonight's gaming session, or the weekend? Add priority service to jump the queue and have your repair prioritized on the workbench.",
        cta: "Book with priority",
      },
      discord: {
        title: "JOIN OUR DISCORD",
        desc: "We talk tech, mods, and crack bad jokes. Also a great way to reach me directly. Everyone's welcome!",
      },
      faq: {
        title: "FAQ & Warranty",
        qTurnaround: "How fast is turnaround, and can I get priority / expedited service?",
        aTurnaround: "Repairs are typically completed within 24–48 hours. If you're in a rush or need it ready for a specific deadline, select Expedited / Priority Service (+149 SEK) in the booking form to jump to the front of the workbench queue.",
        q1: "How can I be sure the work was done properly?",
        a1: "I record all of my repairs or livestream them. The customer always gets a link to the repair video if they want to watch it. Documenting the work gives everyone peace of mind!",
        q2: "Why use TMR sticks and what are they?",
        a2: 'TMR sticks use magnetic TMR sensors. They never wear out mechanically and eliminate stick drift for good. Standard controllers usually ship with potentiometer-based joysticks that rely on metal wipers rubbing against a carbon track, which wears down over time and causes stick drift.',
        moreWarranty: "More about warranty",
        q3: "What is covered by the warranty?",
        a3: "I provide a 6-month warranty on all replacement parts and work performed. This covers technical faults that occur during normal use.",
        q4: "Does the warranty apply if I drop my gear on the floor?",
        a4: 'Unfortunately not! 😉 The warranty does not cover "gamer rage", drop damage, liquid damage, or devices opened by someone else after my service.',
        warrantyIntro:
          "When you choose mkFix in Malmö, I want you to feel confident. That is why I always provide a 6-month functional warranty on the work performed and the parts replaced (such as TMR sensors, HDMI ports, or batteries).",
        coveredTitle: "What the warranty covers:",
        coveredItems: [
          {
            label: "Technical faults:",
            text: "If stick drift returns on a replaced sensor or if a solder joint fails.",
          },
          {
            label: "Component failure:",
            text: "If a new battery stops holding a charge or a replaced charging port stops working under normal use.",
          },
        ],
        notCoveredTitle: "What the warranty does NOT cover (Exceptions):",
        notCoveredItems: [
          {
            label: "Physical impact:",
            text: "If the device has been thrown, dropped, or subjected to physical force.",
          },
          {
            label: "Liquid damage:",
            text: "If soda, coffee, or other liquids were spilled into the controller or device after the repair.",
          },
          {
            label: "Tampering:",
            text: "If you (or someone else) opened the device after I sealed it.",
          },
          {
            label: "Normal wear and tear:",
            text: "Glossy buttons or worn-down thumbstick rubber from everyday gaming.",
          },
        ],
      },
      terms: {
        summary: "Repair Terms & GDPR (mkFix)",
        clickToRead: "Click to read",
        intro:
          "By ordering a repair from mkFix, you agree to the terms below. Please read through them before shipping or dropping off your device.",
        sections: [
          {
            title: "1. Warranty",
            html: "<p>We provide a <strong>6-month functional warranty</strong> on the specific work we have performed, such as upgrading to TMR sensors or repairing a USB port.</p><p>The warranty covers material defects and installation defects related to the work performed.</p><p>The warranty does not cover faults caused by:</p><ul><li>Drop damage, impact, or other external force.</li><li>Liquid damage or corrosion occurring after the repair.</li><li>Improper use or abnormal wear and tear.</li><li>The device being opened, modified, or repaired by a third party after our work.</li><li>Other faults unrelated to the repair performed.</li></ul><p>This warranty does not affect your statutory rights under the Swedish Consumer Services Act (konsumenttjänstlagen). If you believe the work was improperly performed, you always have the right to file a complaint under applicable law.</p>",
          },
          {
            title: "2. Liability, Pre-existing Faults & Repair Risks",
            html: "<p>mkFix is responsible for the work ordered and shall perform repairs professionally.</p><p>Electronics repairs always involve certain risks, particularly with older, damaged, or previously repaired devices.</p><p>Examples of such risks include:</p><ul><li>Plastic clips, connectors, and mounts may be brittle and break during disassembly.</li><li>Corrosion and liquid damage can cause additional issues.</li><li>Previous repair attempts may have weakened circuit boards, solder joints, or components.</li><li>Pre-existing faults may turn out to be more extensive than initially detectable.</li><li>Additional defective components may be discovered during the repair.</li></ul><p>The customer is aware of these technical risks and accepts the risks associated with the device's existing condition and the agreed repair work.</p><p>This does not waive mkFix's liability for damage caused by negligence or improperly performed work.</p><p>We are not responsible for faults that already existed in the device and are unrelated to the work performed.</p><p>If we discover additional faults or if the repair risks costing more than agreed, we will contact the customer before proceeding.</p><p><strong>Data and Backups</strong></p><p>The customer is responsible for backing up important information before submitting the device.</p><p>We recommend protecting sensitive information and any accounts before shipping or dropping off the device.</p><p>mkFix is not responsible for data loss caused by pre-existing faults or circumstances beyond our control. This does not limit our liability under applicable law.</p>",
          },
          {
            title: "3. Diagnostics, Bench Fee & Repair Costs",
            html: "<p>A diagnostic fee of <strong>199 SEK (Bench Fee)</strong> is charged for troubleshooting and diagnostics.</p><p>This fee covers, among other things:</p><ul><li>Time spent on troubleshooting and diagnostics.</li><li>Measurements and electrical testing.</li><li>Inspection of components and circuit boards.</li><li>Disassembly required to identify the problem.</li></ul><p><strong>If the customer approves the repair, the 199 SEK fee is deducted from the agreed total price.</strong></p><p>If the customer chooses not to proceed with the repair, or if the device cannot be repaired, only the 199 SEK Bench Fee is charged, provided no other costs have been approved separately.</p><p>After diagnostics, the customer is informed about what needs to be done and the estimated cost of the repair.</p><p>Additional work, replacement parts, or costs not included in the original agreement require the customer's approval before being performed or ordered.</p><p>If a repair cannot be completed, already performed and billable diagnostic work is not refunded.</p>",
          },
          {
            title: "4. Drop-off & Shipping",
            html: "<p>For mail-in shipments, the customer is responsible for ensuring the device is properly packaged and protected during transit.</p><p>We always recommend <strong>tracked shipping</strong> and sufficient packaging to protect sensitive electronics.</p><p>mkFix is responsible for the device from the time it is received until it is handed over to the carrier for return shipping.</p><p>When the device is returned, mkFix is responsible for packaging it appropriately. Shipping damage is handled in accordance with applicable rules and the carrier's terms.</p><p>The customer is responsible for providing accurate contact and delivery details.</p>",
          },
          {
            title: "5. Unclaimed Items",
            html: "<p>The customer is responsible for picking up their device and paying agreed costs after being notified that the work is complete.</p><p>The customer is contacted via both SMS and email when the device is ready for pickup.</p><p>If the device is not collected, mkFix may, after complying with applicable legal requirements, have the right to sell it under:</p><p><strong>The Swedish Act on Traders' Right to Sell Unclaimed Goods — Lag (1985:982) om näringsidkares rätt att sälja saker som inte har hämtats.</strong></p><p>Among other things, this means the customer must receive a formal notice to collect the device and be informed that it may otherwise be sold.</p><p>The customer must be given a deadline of at least three months from the date of the notice.</p><p>The notice is sent by registered mail to the address provided by the customer or otherwise known to mkFix.</p><p>Any outstanding debts must be stated in the notice. If the device is sold for more than mkFix's claim and selling costs, any surplus is handled according to law.</p><p>The device does therefore not automatically become the property of mkFix after a certain period of time.</p>",
          },
          {
            title: "6. Extra Costs & Cleaning",
            html: "<p>If a device arrives in a very dirty or unhygienic condition, mkFix reserves the right to require cleaning before work begins.</p><p>This may apply, for example, to devices with:</p><ul><li>Heavy dirt or grease.</li><li>Food residue or other organic residue.</li><li>Hair, dust, or grime that hinders the work.</li><li>Other hygiene issues that make the device unsuitable to handle.</li></ul><p><strong>Extra cleaning fee: 99 SEK.</strong></p><p>The customer is always informed of the fee before cleaning begins.</p><p>If the customer does not approve the cleaning, no repair work is performed and the device is returned. The customer is then informed of any return shipping cost before the return is carried out.</p>",
          },
          {
            title: "7. Privacy Policy (GDPR)",
            html: "<p>mkFix processes personal data to handle orders, repairs, payments, and customer communications.</p><p>The information that may be collected includes, for example:</p><ul><li>Name.</li><li>Phone number.</li><li>Email address.</li><li>Postal address.</li><li>Information about orders and repair cases.</li><li>Payment and invoicing details when necessary.</li></ul><p>Data is used solely for purposes relevant to the business and is not shared with unauthorized parties.</p><p>Data may be shared with, for example, shipping carriers and payment providers when required to fulfill an order.</p><p>We retain personal data for as long as necessary for the respective purpose or as long as required by law, such as accounting regulations or for handling warranty claims and legal claims.</p><p>You have the right to request information about what personal data we process and to request rectification or erasure where the conditions for doing so are met.</p><p><strong>Streams and Video Recordings</strong></p><p>mkFix occasionally publishes repair work on YouTube and other streaming platforms.</p><p>Customer details, contact information, serial numbers, and other identifying information are kept confidential and shall not be shown or read aloud in streams or published videos.</p><p>Submitting a device does not mean the customer consents to appearing in a stream or video.</p>",
          },
          {
            title: "8. Cookies",
            html: "<p>mkFix uses Google Analytics to analyze how visitors use the website and to improve the user experience.</p><p>Analytics tools may collect information such as pages visited, visit duration, and how visitors navigate the website.</p><p>Non-essential cookies, including analytics cookies, are only used after the visitor has given their consent.</p><p>The visitor can change or withdraw their consent at any time via the website's cookie settings.</p><p>More information about how Google processes data can be found in Google's privacy policy.</p>",
          },
        ],
        contact: {
          title: "Contact",
          html: "<p>If you have any questions about a repair, warranty, or how we process your personal data, please contact mkFix using the contact details on our website.</p>",
        },
      },
    };
  }

  return {
    meta: {
      title: "Laga & Modifiera Kontroller, Konsoler & Elektronik | Malmö & PostNord | mkFix",
      description:
        "Vi lagar och modifierar kontroller, konsoler och elektronik. Från permanenta TMR-joysticks och HDMI-byten till mikrolödning. Verkstad i Malmö & PostNord i hela Sverige!",
      keywords:
        "laga kontroller malmö, laga konsol malmö, elektronikreparation malmö, stick drift repair malmö, TMR sensor upgrade, laga PS5 malmö, laga xbox malmö, mikrolödning malmö, nintendo switch lagning, reparation retrospel företag, skicka handkontroll lagning, postnord kontroll reparation",
      ogTitle: "mkFix - Laga & Modifiera Kontroller, Konsoler & Elektronik",
      ogDescription:
        "Vi lagar och modifierar kontroller, konsoler och elektronik i Malmö eller via post från hela Sverige. Fasta priser och 6 månaders garanti.",
      canonicalUrl: "https://mkfix.se/",
      websiteDescription:
        "Reparation, moddar och uppgradering av kontroller, konsoler och elektronik i Malmö och hela Sverige via PostNord.",
      faqSchemaItems: [
        {
          question: "Hur snabbt blir min reparation klar, och kan jag få förtur?",
          answer:
            "Normalt är reparationer klara inom 24–48 timmar. Har du bråttom eller behöver enheten klar till en specifik tidpunkt kan du välja till Förtur / Expresshantering (+149 kr) i bokningsformuläret så prioriteras din enhet direkt före den ordinarie kön på arbetsbänken.",
        },
        {
          question: "Hur kan jag vara säker på att jobbet blivit utfört korrekt?",
          answer:
            "Jag spelar in alla mina reparationer eller så livestreamar jag dem på YouTube. Kunden får alltid en länk till reparationen om de vill se den för maximal trygghet och transparens.",
        },
        {
          question: "Varför används TMR sticks och vad är det?",
          answer:
            "TMR sticks (Tunneling Magnetoresistance) har kontaktlösa magnetiska sensorer som aldrig slits ut mekaniskt och därmed eliminerar stick drift permanent. Traditionella analoga spakar slits ut med tiden när kolspåret skrapas bort.",
        },
        {
          question: "Vad ingår i garantin hos mkFix?",
          answer:
            "mkFix lämnar alltid 6 månaders funktionsgaranti på alla reservdelar och utfört arbete (t.ex. TMR-sensorer, lödningar och batteribyten) vid normal användning.",
        },
        {
          question: "Kan jag skicka in min handkontroll om jag inte bor i Malmö?",
          answer:
            "Ja! Vi tar emot kontroller via post från hela Sverige varje vecka. Skicka spårbart via PostNord, vi reparerar och returnerar snabbt och tryggt.",
        },
      ],
    },
    hero: {
      badge: "6 MÅN GARANTI",
      subBadge: "Verkstad i Malmö & PostNord från hela Sverige",
      h1: "Laga & modifiera kontroller, konsoler och elektronik i Malmö",
      leadHtml:
        'Har din handkontroll drabbats av <strong>stick drift</strong>, vägrar spelkonsolen starta eller har du <strong>elektronik med trasiga portar eller kretskort</strong>?<br />Hos <strong>mkFix</strong> både <strong>lagar och modifierar vi kontroller, konsoler och lagar elektronik</strong>.<br />Från permanenta <strong>TMR-joysticks</strong> och <strong>custom mods</strong> till <strong>HDMI-portbyten, konsolrengöring</strong> och <strong>avancerad mikrolödning</strong> ser vi till att din utrustning fungerar som ny igen.',
      ctaBook: "BOKA DIN REPARATION",
      ctaShop: "🛒 Köp färdig TMR-kontroll →",
      mailInLead: "Bor du inte i Malmö?",
      mailInLinkText: "Skicka in via PostNord från hela Sverige →",
    },
    b2b: {
      badge: "🏢 FÖR SPELBUTIKER & FÖRETAG",
      title: "Driver du spelbutik eller retroaffär? Vi lagar ert inbyteslager i bulk!",
      descHtml:
        "Har ni en låda med driftande kontroller (PS1–PS5, Xbox, Switch), konsoler som inte läser skivor eller Pokémon-kassetter med döda sparbatterier? Vi erbjuder <strong>förmånliga bulkpriser</strong>, snabb verkstadshantering och <strong>6 månaders garanti</strong> för butiker som <em>Spelgalaxen</em>, <em>Nostalgibutiken</em> och spelhandlare i hela Sverige.",
      perks: [
        "📦 Mängdrabatt vid 5+ enheter",
        "⚡ Snabb turnaround",
        "🛡️ 6 mån garanti",
        "🧾 Faktura med F-skatt",
      ],
      ctaBtn: "SE BULKPRISER & ERBJUDANDE →",
      subCta: "Eller SMS:a 079-032 06 05 direkt",
    },
    servicesTitle: "REPARATIONSTJÄNSTER & PRISER",
    servicesSubtitle:
      "Specialister på konsol- & kontrollreparationer | Snabb hantering | 6 månaders garanti",
    platformGroups: [
      {
        icon: "🎮",
        title: "PlayStation 5 & Xbox Series X/S",
        subtitle: "Moderna kontroller — snabba reparationer",
        cards: [
          {
            cardClass: "service-card featured",
            tags: [{ label: "⚡ Ca 1 timme", variant: "time" }],
            name: "TMR Sensor Upgrade",
            price: "449",
            priceUnit: "kr",
            descHtml: `Vi ersätter dina analoga spakar med magnetiska TMR-sensorer. En permanent lösning som aldrig får stick drift. <br><br><a href="${l("/tjanster/tmr-sticks/")}" style="color: var(--accent); font-weight: bold;">Vad är TMR? Läs mer här →</a>`,
          },
          {
            cardClass: "service-card bundle",
            tags: [
              { label: "📦 Paket", variant: "bundle-tag" },
              { label: "✓ Spara 99 kr", variant: "save-tag" },
            ],
            name: "TMR-uppgradering + Full service",
            price: "599",
            priceUnit: "kr",
            descHtml:
              "Kombinera permanenta magnetiska TMR-sensorer med en komplett demontering och djuprengöring av kontrollen för nyskick. (Ord. 698 kr)",
          },
          {
            cardClass: "service-card",
            name: "Fullständig service & rengöring",
            price: "249",
            priceUnit: "kr",
            descHtml:
              "Komplett demontering, invändig och utvändig djuprengöring av knappar, skal och membran samt smörjning och full funktionskontroll.",
          },
          {
            cardClass: "service-card",
            tags: [{ label: "🛠️ Custom & Mods", variant: "bundle-tag" }],
            name: "Skalbyten & Clicky Mods",
            priceText: "Pris på förfrågan",
            priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
            descHtml:
              "Vi utför modifikationer (så som clicky button mods, smart triggers och paddles) samt skalbyten om du beställer delarna från nätet. Är du osäker på vad som passar? Vi ger kostnadsfri konsultation!",
          },
          {
            cardClass: "service-card",
            name: "USB-C laddport",
            price: "399",
            priceUnit: "kr",
            descHtml:
              "Är USB-C porten på din PS5-kontroll lös eller sönder? Vi byter ut den åt dig!",
          },
          {
            cardClass: "service-card featured",
            tags: [
              { label: "✨ NYHET", variant: "new-tag" },
              { label: "⚡ 24–48 tim", variant: "time" },
            ],
            name: "HDMI-port Byte (PS5 & Xbox Series)",
            price: "1 199",
            priceUnit: "kr",
            descHtml: `Svart skärm eller böjda stift? Vi mikrolöder en splitterny original HDMI 2.1-kontakt med förstärkta fästen och 6 mån garanti. <br><br><a href="${l("/tjanster/hdmi-port-byte/")}" style="color: var(--accent); font-weight: bold;">Läs mer om HDMI-byte här →</a>`,
          },
          {
            cardClass: "service-card",
            tags: [{ label: "⚡ Ca 2 timmar", variant: "time" }],
            name: "TMR Uppgradering — Scuf / Aim",
            price: "700",
            priceUnit: "kr",
            descHtml:
              "Har du en Scuf eller Aim-kontroll? Dessa är mer avancerade men vi fixar även dessa med TMR joysticks.",
          },
          {
            cardClass: "service-card",
            name: "Thumbcap-byte (PS5 & Xbox Series)",
            price: "99",
            priceUnit: "kr",
            descHtml:
              "Slitna, glatta eller skadade spakhattar? Vi byter ut båda spakhattarna mot fabriksnya thumbcaps i OEM-kvalitet för PS5 DualSense eller Xbox Series.",
          },
          {
            cardClass: "service-card featured",
            tags: [
              { label: "✨ KONSOLSERVICE", variant: "new-tag" },
              { label: "⚡ 24–48 tim", variant: "time" },
            ],
            name: "Service, Rengöring & Liquid Metal (PS5)",
            price: "649",
            priceUnit: "kr",
            descHtml: `Djuprengöring av dammfällor, fläkt och kylfläns samt översyn och applicering av Liquid Metal (flytande metall) istället för kylpasta för optimal kyleffekt och tyst konsol. <br><br><a href="${l("/tjanster/konsolrengoring/")}" style="color: var(--accent); font-weight: bold;">Läs mer om konsolrengöring →</a>`,
          },
          {
            cardClass: "service-card featured",
            tags: [
              { label: "✨ KONSOLSERVICE", variant: "new-tag" },
              { label: "⚡ 24–48 tim", variant: "time" },
            ],
            name: "Service, Rengöring & Kylarpasta (Xbox Series)",
            price: "649",
            priceUnit: "kr",
            descHtml: `Fullständig demontering, djuprengöring av massiva kylflänsen och fläkten samt applicering av färsk högpresterande kylpasta för Xbox Series X &amp; Series S. <br><br><a href="${l("/tjanster/konsolrengoring/")}" style="color: var(--accent); font-weight: bold;">Läs mer om konsolrengöring →</a>`,
          },
        ],
      },
      {
        icon: "🕹️",
        title: "PlayStation 4 & Xbox One",
        subtitle: "Äldre kontroller förtjänar också kärlek",
        cards: [
          {
            cardClass: "service-card featured",
            tags: [{ label: "⚡ Ca 1 timme", variant: "time" }],
            name: "TMR Sensor Upgrade",
            price: "399",
            priceUnit: "kr",
            descHtml: `Vi ersätter dina analoga spakar med magnetiska TMR-sensorer — permanent fix utan drift. <br><br><a href="${l("/tjanster/tmr-sticks/")}" style="color: var(--accent); font-weight: bold;">Vad är TMR? Läs mer här →</a>`,
          },
          {
            cardClass: "service-card bundle",
            tags: [
              { label: "📦 Paket", variant: "bundle-tag" },
              { label: "✓ Spara 99 kr", variant: "save-tag" },
            ],
            name: "TMR-uppgradering + Full service",
            price: "549",
            priceUnit: "kr",
            descHtml:
              "Bli av med stick drift med magnetiska TMR-sensorer och få kontrollen grundligt servad och rengjord i samma paket. (Ord. 648 kr)",
          },
          {
            cardClass: "service-card",
            name: "Fullständig service & rengöring",
            price: "249",
            priceUnit: "kr",
            descHtml:
              "Komplett demontering och djuprengöring av skal, knappar, styrkors och kretskort för DualShock 4 eller Xbox One-kontroll.",
          },
          {
            cardClass: "service-card",
            tags: [{ label: "🛠️ Custom & Mods", variant: "bundle-tag" }],
            name: "Skalbyten & Clicky Mods",
            priceText: "Pris på förfrågan",
            priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
            descHtml:
              "Vill du ha clicky buttons, paddles eller byta skal på din PS4 eller Xbox One? Beställ delarna från nätet så sköter vi monteringen. Vi ger rådgivning och konsultation om du är osäker.",
          },
          {
            cardClass: "service-card",
            tags: [{ label: "⚡ Modernisering", variant: "new-tag" }],
            name: "USB-C Laddportsmodd (PS4)",
            price: "299",
            priceUnit: "kr",
            descHtml:
              "Uppgradera din DualShock 4 från sliten Micro-USB till modern, vändbar och tålig USB-C laddport.",
          },
          {
            cardClass: "service-card featured",
            tags: [
              { label: "✨ NYHET", variant: "new-tag" },
              { label: "⚡ 24–48 tim", variant: "time" },
            ],
            name: "HDMI-port Byte (PS4 & Xbox One)",
            price: "1 199",
            priceUnit: "kr",
            descHtml: `Lyser konsolen men ingen bild på TV:n? Vi mikrolöder dit en ny förstärkt originalkontakt med 6 månaders garanti. <br><br><a href="${l("/tjanster/hdmi-port-byte/")}" style="color: var(--accent); font-weight: bold;">Läs mer om HDMI-byte här →</a>`,
          },
          {
            cardClass: "service-card",
            name: "Högkapacitetsbatteri (PS4)",
            price: "199",
            priceUnit: "kr",
            descHtml:
              "Vi ersätter ditt gamla batteri med ett splitter nytt 2600 mAh-batteri för längre spelsessioner.",
          },
          {
            cardClass: "service-card",
            name: "Thumbcap-byte (PS4 & Xbox One)",
            price: "99",
            priceUnit: "kr",
            descHtml:
              "Mycket vanligt problem där gummit fläks av eller spricker. Vi byter ut dina spakhattar mot nya slitstarka OEM-thumbcaps på PS4 DualShock 4 eller Xbox One.",
          },
          {
            cardClass: "service-card featured",
            tags: [
              { label: "✨ KONSOLSERVICE", variant: "new-tag" },
              { label: "⚡ 24–48 tim", variant: "time" },
            ],
            name: "Service, Rengöring & Kylarpasta (PS4 & Xbox One)",
            price: "649",
            priceUnit: "kr",
            descHtml: `Låter din konsol som ett jetplan? Vi utför komplett isärtagning, djuprengöring av fläkt och kylfläns samt byter ut den uttorkade kylpastan mot ny premium-kylpasta. <br><br><a href="${l("/tjanster/konsolrengoring/")}" style="color: var(--accent); font-weight: bold;">Läs mer om konsolrengöring →</a>`,
          },
        ],
      },
      {
        icon: "🔴",
        title: "Nintendo Switch & GameCube",
        subtitle: "Joycon drift och classic controller-fix",
        cards: [
          {
            cardClass: "service-card featured",
            name: "TMR Joycon Upgrade",
            price: "299",
            priceUnit: "kr / st",
            descHtml: `Joycons är ökända för att drifta. Vi löser det permanent med TMR-sensorer! Båda för 399 kr. <br><br><a href="${l("/tjanster/joycon-reparation/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
          {
            cardClass: "service-card",
            name: "Fullständig service & rengöring",
            price: "149",
            priceUnit: "kr",
            descHtml:
              "Djuprengöring och service av Switch Pro Controller, Joy-Cons eller GameCube-kontroller.",
          },
          {
            cardClass: "service-card",
            name: "GameCube — Joystick byte",
            price: "349",
            priceUnit: "kr",
            descHtml:
              "Går kontrollen av sig själv? Vi byter joysticken mot en ny. C-sticka + joystick? Paketpris!",
          },
          {
            cardClass: "service-card",
            name: "GameCube — Picoboot mod",
            price: "949",
            priceUnit: "kr",
            descHtml: `Vi moddar din GameCube med Picoboot. Spela backups och hantera saves via micro-SD. Allt utom SD-kortet ingår. <br><br><a href="${l("/tjanster/gamecube-picoboot/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
        ],
      },
      {
        icon: "💾",
        title: "PlayStation 2 & PlayStation 3",
        subtitle: "DualShock 2 & DualShock 3 — Service, reparation och moddar",
        cards: [
          {
            cardClass: "service-card",
            name: "Flex-PCB byte (PS2)",
            price: "199",
            priceUnit: "kr",
            descHtml: `Slutar knappar att reagera? Vi byter Flex-PCB:n som styr knapplayouten så att allt fungerar igen. <br><br><a href="${l("/tjanster/ps2-reparation/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
          {
            cardClass: "service-card",
            name: "Joystick swap till original Alps (PS2)",
            price: "249",
            priceUnit: "kr",
            descHtml: `Vi byter ut dina driftiga joysticks mot originella Alps-spakar för att återfå den klassiska känslan. <br><br><a href="${l("/tjanster/ps2-reparation/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
          {
            cardClass: "service-card",
            name: "Fullständig service & rengöring",
            price: "149",
            priceUnit: "kr",
            descHtml:
              "Demontering, rengöring av kontaktytor, knappar och invändig smuts för DualShock 2 och DualShock 3.",
          },
          {
            cardClass: "service-card bundle",
            tags: [
              { label: "📦 Paket", variant: "bundle-tag" },
              { label: "✓ Spara 49 kr", variant: "save-tag" },
            ],
            name: "Flex-PCB + Joystick swap (PS2)",
            price: "349",
            priceUnit: "kr",
            descHtml: `Kombinera båda reparationerna till ett paketpris. Bästa sättet att ge din gamla PS2-kontroll nytt liv. <br><br><a href="${l("/tjanster/ps2-reparation/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
          {
            cardClass: "service-card",
            tags: [{ label: "🛠️ Custom & Mods", variant: "bundle-tag" }],
            name: "Skalbyten & Modifikationer",
            priceText: "Pris på förfrågan",
            priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
            descHtml:
              "Skalbyten och modifikationer på PS2- och PS3-kontroller utförs om du beställer delarna från nätet. Hör av dig om du är osäker så hjälper vi gärna med konsultation inför köp!",
          },
          {
            cardClass: "service-card",
            name: "Thumbcap-byte (PS2 & PS3)",
            price: "99",
            priceUnit: "kr",
            descHtml:
              "Klibbiga, missfärgade eller nedslitna analoga spakar på DualShock 2 eller DualShock 3? Vi byter till fräscha nya spakhattar med originalpassform och rätt motstånd.",
          },
        ],
      },
      {
        icon: "🟢",
        title: "Xbox 360",
        subtitle: "Hall effect upgrade för klassikern",
        cards: [
          {
            cardClass: "service-card featured",
            name: "Hall Effect Uppgradering",
            price: "349",
            priceUnit: "kr",
            descHtml: `Vi ger din Xbox 360-kontroll Hall effect joysticks och kalibrerar den för prickskjutning igen. <br><br><a href="${l("/tjanster/xbox-360-hall-effect/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
          {
            cardClass: "service-card",
            name: "Fullständig service & rengöring",
            price: "149",
            priceUnit: "kr",
            descHtml:
              "Djuprengöring av skal, D-pad, knappar och invändigt damm för din Xbox 360-kontroll.",
          },
          {
            cardClass: "service-card",
            tags: [{ label: "🛠️ Custom & Mods", variant: "bundle-tag" }],
            name: "Skalbyten & Modifikationer",
            priceText: "Pris på förfrågan",
            priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
            descHtml:
              "Vill du fräscha upp din Xbox 360-kontroll med ett nytt skal eller custom knappar? Beställ delarna från nätet så installerar vi dem. Vi erbjuder konsultation om du är osäker på delarna.",
          },
          {
            cardClass: "service-card",
            name: "Thumbcap-byte (Xbox 360)",
            price: "99",
            priceUnit: "kr",
            descHtml:
              "Har de fyra taktila grepprickarna nötts ner? Vi monterar nya svarta eller klassiskt ljusgrå Xbox 360-thumbcaps med perfekt fäste.",
          },
          {
            cardClass: "service-card featured",
            tags: [
              { label: "✨ KONSOLSERVICE", variant: "new-tag" },
              { label: "⚡ 24–48 tim", variant: "time" },
            ],
            name: "Service, Rengöring & Kylarpasta (Xbox 360)",
            price: "499",
            priceUnit: "kr",
            descHtml: `Grundlig invändig service och rengöring av damm från kylfläns och fläkt samt byte av uttorkad kylpasta. Skyddar mot överhettning och ger tystare drift. <br><br><a href="${l("/tjanster/konsolrengoring/")}" style="color: var(--accent); font-weight: bold;">Läs mer om konsolrengöring →</a>`,
          },
        ],
      },
      {
        icon: "📺",
        title: "Retro — SEGA Game Gear & PlayStation 1",
        subtitle: "Ger gamla favoriter nytt liv",
        cards: [
          {
            cardClass: "service-card",
            name: "Game Gear — Recap",
            price: "fr. 749",
            priceUnit: "kr",
            descHtml: `Game Gears kondensatorer är kända för att läcka. Vi recapar med kondensatorer som inte läcker! <br><br><a href="${l("/tjanster/game-gear/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
          {
            cardClass: "service-card",
            name: "PS1 Joystick byte",
            price: "249",
            priceUnit: "kr",
            descHtml: `Driftar din PlayStation 1-kontroll? Vi byter ut dina joysticks mot nya. <br><br><a href="${l("/tjanster/ps1-ps2-reparation/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
          {
            cardClass: "service-card",
            name: "Fullständig service & rengöring",
            price: "149",
            priceUnit: "kr",
            descHtml:
              "Skonsam demontering och rengöring av klassiska PS1- och DualShock 1-kontroller.",
          },
          {
            cardClass: "service-card",
            tags: [{ label: "🛠️ Custom & Mods", variant: "bundle-tag" }],
            name: "Skalbyten & Modifikationer (PS1)",
            priceText: "Pris på förfrågan",
            priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
            descHtml:
              "Vi utför skalbyten och modifikationer på PlayStation 1-kontroller om du beställer delarna från nätet. Kostnadsfri konsultation ges om du är osäker på kompatibilitet.",
          },
          {
            cardClass: "service-card",
            name: "Thumbcap-byte (PS1)",
            price: "99",
            priceUnit: "kr",
            descHtml:
              "Ge din PlayStation 1 DualShock-kontroll nya spakhattar med den klassiska konvexa retroprofilen och knottriga greppytan.",
          },
        ],
      },
      {
        icon: "🔧",
        title: "Övrigt & Generella tjänster",
        subtitle: "Cartridges, konsol, custom mods och mer",
        cards: [
          {
            cardClass: "service-card",
            name: "Konsolservice & Rengöring",
            price: "fr. 499",
            priceUnit: "kr",
            descHtml: `Djuprengöring av fläktar och kylflänsar samt byte av kylpasta (Liquid Metal på PS5). Xbox 360: 499 kr. PS5, Xbox Series, PS4 &amp; Xbox One: 649 kr. <br><br><a href="${l("/tjanster/overhettning/")}" style="color: #ef4444; font-weight: bold;">🔥 Piper eller överhettas konsolen? Läs här →</a><br><a href="${l("/tjanster/konsolrengoring/")}" style="color: var(--accent); font-weight: bold;">Läs mer om rengöring här →</a>`,
          },
          {
            cardClass: "service-card",
            name: "Cartridge — Batteribyte",
            price: "199",
            priceUnit: "kr",
            descHtml: `Vi byter ut ditt gamla batteri i t.ex. ditt Pokémon Crystal-spel så att du kan spara igen! <br><br><a href="${l("/tjanster/cartridge-batteribyte/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
          {
            cardClass: "service-card",
            name: "Övrig service",
            price: "fr. 199",
            priceUnit: "kr",
            descHtml:
              "Vi hjälper dig med laddportar, knappar och batteribyten. Hör av dig för prisförslag!",
          },
          {
            cardClass: "service-card",
            name: "Custom Mods",
            priceText: "Pris på förfrågan",
            priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
            descHtml: `Back buttons, USB-C moddar och mer. Gör din handkontroll personlig och bättre. <br><br><a href="${l("/tjanster/custom-mods/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
          {
            cardClass: "service-card bundle",
            tags: [{ label: "✨ NYHET", variant: "new-tag" }],
            name: "Allmän Elektronik",
            priceText: "Pris efter felsökning",
            priceStyle: "font-size: 1.3rem; letter-spacing: 0;",
            descHtml: `Vi lagar mer än bara spel! Lödning av kretskort, reparation av hörlurar och hushållsmaskiner. <br><br><a href="${l("/tjanster/elektronikreparation/")}" style="color: var(--accent); font-weight: bold;">Läs mer här →</a>`,
          },
          {
            cardClass: "service-card featured",
            cardStyle:
              "border-color: rgba(56, 189, 248, 0.6); background: linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(15, 23, 42, 0.9));",
            tags: [
              { label: "✨ NY TJÄNST", variant: "new-tag" },
              { label: "Mikrolödning", variant: "bundle-tag" },
            ],
            name: "HDMI-port Byte Konsoler",
            price: "1 199",
            priceUnit: "kr",
            descHtml: `PlayStation 5, PS4, Xbox Series X/S &amp; Xbox One för 1 199 kr. Även PS3, Xbox 360, Wii U och Switch Dock från 499–999 kr. 6 mån garanti. <br><br><a href="${l("/tjanster/hdmi-port-byte/")}" style="color: var(--accent); font-weight: bold;">Se alla priser &amp; läs mer →</a>`,
          },
          {
            cardClass: "service-card featured",
            cardStyle:
              "border-color: rgba(56, 189, 248, 0.6); background: linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(15, 23, 42, 0.9));",
            tags: [
              { label: "🏢 B2B & BUTIKER", variant: "bundle-tag" },
              { label: "Bulkpriser", variant: "save-tag" },
            ],
            name: "Företag & Spelbutiker (Bulk)",
            priceText: "Förmånlig mängdrabatt",
            priceStyle: "font-size: 1.25rem; letter-spacing: 0;",
            descHtml: `Vi servar partier av kontroller, konsoler och cartridges för butiker som Spelgalaxen &amp; Nostalgibutiken. 6 mån garanti &amp; faktura. <br><br><a href="${l("/foretag/")}" style="color: var(--accent); font-weight: bold;">Se B2B-erbjudandet här →</a>`,
          },
        ],
      },
    ],
    buyback: {
      badge: "💰 VI KÖPER DINA KONTROLLER",
      title: "Orkar du inte laga din gamla kontroll? Sälj den till oss istället!",
      descHtml:
        "Vi köper kontroller med stick drift, glapp eller slitna delar – samt fullt fungerande enheter (PS5, Xbox, Switch, retro). Få <strong>pengar direkt på Swish</strong> eller byt in mot <strong>extra rabatt</strong> på en ny TMR-moddad kontroll i vår butik.",
      perks: [
        "⚡ Swish samma dag",
        "🔄 Extra inbytesvärde",
        "♻️ Minska e-skrot",
        "📍 Malmö & PostNord",
      ],
      ctaBtn: "SE PRISLISTA & SÄLJ HÄR →",
      subCta: "Eller SMS:a 079-032 06 05",
    },
    youtube: {
      title: "📺 MKFix på YouTube",
      desc: "Följ mina reparationer live eller se mina guider för kalibrering och uppgradering.",
      liveBtn: "SE LIVE-STREAM HÄR",
      liveCaption: "Klicka för att se om jag är live just nu på YouTube",
      popularTitle: "Mina mest populära guider",
      video1Title: "PS5 Controller TMR Upgrade guide",
      video1Caption: "PS5 Controller TMR Upgrade",
      video2Title: "Kalibrera din Xbox-kontroll guide",
      video2Caption: "Kalibrera din Xbox-kontroll",
    },
    booking: {
      title: "Boka din reparation",
      subtitle:
        "Beskriv felet så återkommer jag med pris och tidsförslag. Lämna in i Malmö eller skicka via PostNord från hela Sverige!",
      dropoffLabel: "Inlämning & Avlämning:",
      dropoffTextHtml: "Kl. 08:00 – 22:00 <small>(efter överenskommelse)</small>",
      workshopLabel: "Verkstadsarbete:",
      workshopText: "Utförs normalt mellan kl. 14:00 – 22:00",
      expeditedBadge: "Har du bråttom?",
      expeditedNote: "Välj Förtur (+149 kr) i bokningsformuläret så prioriteras din enhet direkt i kön.",
      expeditedTitle: "Önskar Förtur / Expresshantering",
      expeditedPrice: "+149 kr",
      expeditedDesc: "Har du bråttom eller vill ha enheten klar till en specifik tid? Med förtur prioriteras din reparation direkt på arbetsbänken före den vanliga kön.",
      expeditedCheckboxValue: "Ja, förtur (+149 kr)",
      namePlaceholder: "Ditt namn*",
      nameAria: "Ditt namn",
      emailPlaceholder: "Din e-post*",
      emailAria: "Din e-post",
      phonePlaceholder: "Telefon (t.ex. 070-123 45 67 eller +46...)",
      phoneAria: "Telefonnummer",
      deviceAria: "Välj enhet",
      devicePlaceholder: "Välj enhet*",
      deviceOptions: [
        { value: "konsolservice", label: "Service, Rengöring & Kylpasta / Liquid Metal (Konsol)" },
        { value: "hdmi-byte", label: "HDMI-port Byte (PS5, PS4, Xbox, Konsol)" },
        { value: "ps5", label: "Playstation 5" },
        { value: "ps4", label: "Playstation 4" },
        { value: "ps3", label: "Playstation 3" },
        { value: "xbox", label: "Xbox Series/One" },
        { value: "scuf-aim", label: "Scuf/Aim" },
        { value: "switch", label: "Nintendo Switch" },
        { value: "gamecube", label: "Nintendo GameCube" },
        { value: "xbox 360", label: "Xbox 360" },
        { value: "ps2", label: "Playstation 2" },
        { value: "ps1", label: "Playstation 1" },
        { value: "annat", label: "Annat / Konsol" },
        { value: "ovrig-elektronik", label: "Övrig elektronik (Kretskort, lödning, etc)" },
      ],
      openedAria: "Har du öppnat upp enheten själv eller en annan reparatör?",
      openedPlaceholder: "Har du öppnat upp enheten själv eller en annan reparatör?*",
      openedYes: "Ja",
      openedNo: "Nej",
      messagePlaceholder:
        "Beskriv problemet (t.ex. konsolservice/kylarpasta, stick drift, thumbcap-byte, trasig HDMI-port eller knappar)",
      messageAria: "Beskriv problemet",
      contactPrefAria: "Kontakta mig helst genom",
      contactPrefPlaceholder: "Kontakta mig helst genom",
      contactPrefOptions: [
        { value: "email", label: "E-post" },
        { value: "sms", label: "Sms" },
        { value: "call", label: "Samtal" },
      ],
      photoLabel: "Bifoga bild på enheten (valfritt):",
      submitBtn: "SKICKA FÖRFRÅGAN",
      directContactLead: "Föredrar du direktkontakt? Ring eller SMS:a:",
      directHoursNote:
        "Avlämning kan ske kl. 08:00 – 22:00 (alla dagar efter överenskommelse). Verkstadsarbete utförs normalt kl. 14:00 – 22:00.",
    },
    expeditedBanner: {
      badge: "⚡ Tilläggstjänst",
      title: "Förtur & Expresshantering",
      price: "+149 kr",
      desc: "Behöver du din handkontroll eller konsol akut inför kvällens gaming, en turnering eller helgen? Välj till förtur så prioriteras din reparation direkt på arbetsbänken framför ordinarie kö.",
      cta: "Boka med förtur",
    },
    discord: {
      title: "GÅ MED I DISCORD",
      desc: "Här snackar vi teknik, mods och drar dåliga skämt. Också ett bra ställe att kontakta mig direkt. Högt i tak!",
    },
    faq: {
      title: "Vanliga frågor & Garanti",
      qTurnaround: "Hur snabbt blir min reparation klar, och kan jag få förtur?",
      aTurnaround: "Normalt är reparationer klara inom 24–48 timmar. Har du bråttom eller behöver enheten klar till en specifik tidpunkt kan du välja till Förtur / Expresshantering (+149 kr) i formuläret så prioriteras din enhet direkt före den ordinarie kön på arbetsbänken.",
      q1: "Hur kan jag vara säker på att jobbet blivit utfört korrekt?",
      a1: "jag spelar in alla mina reparationer eller så livestreamar jag dem. Kunden får alltid en länk på reparationen om dem vill se den. Att dokumentera vad man gör är bra för allas trygghet!",
      q2: "Varför används TMR sticks och vad är det?",
      a2: 'TMR sticks har magnetiska TMR-sensorer. De slits aldrig ut mekaniskt och eliminerar stick drift för gott. Kontroller kommer vanligtvis med potentiometerbaserade joysticks. Dessa har metal"washers" som trycker på ett kolspår. Detta sliter ut kolspåret med tiden och skapar stickdrift.',
      moreWarranty: "Mer om garanti",
      q3: "Vad ingår i garantin?",
      a3: "Jag lämnar 6 månaders garanti på alla reservdelar och utfört arbete. Det täcker tekniska fel som uppstår vid normal användning.",
      q4: "Gäller garantin om jag tappar prylen i golvet?",
      a4: 'Tyvärr inte! 😉 Garantin täcker inte "gamer rage", tappskador, vätskeskador eller om enheten öppnats av någon annan efter min service.',
      warrantyIntro:
        "När du anlitar mkFix i Malmö vill jag att du ska känna dig trygg. Därför lämnar jag alltid 6 månaders funktionsgaranti på det utförda arbetet och de delar som bytts ut (t.ex. TMR-sensorer, HDMI-portar eller batterier).",
      coveredTitle: "Vad garantin täcker:",
      coveredItems: [
        {
          label: "Tekniska fel:",
          text: "Om stick drift kommer tillbaka på den utbytta sensorn eller om en lödning släpper.",
        },
        {
          label: "Komponentfel:",
          text: "Om det nya batteriet slutar ta laddning eller om den utbytta laddporten slutar fungera under normal användning.",
        },
      ],
      notCoveredTitle: "Vad garantin INTE täcker (Undantag):",
      notCoveredItems: [
        {
          label: "Yttre åverkan:",
          text: "Om enheten har kastats, tappats i golvet eller utsatts för annat fysiskt våld.",
        },
        {
          label: "Vätskeskador:",
          text: "Om du råkat spilla läsk eller kaffe i kontrollen eller enheten efter reparationen.",
        },
        {
          label: "Eget ingrepp:",
          text: "Om du (eller någon annan) har öppnat enheten efter att jag förseglat den.",
        },
        {
          label: "Normalt slitage:",
          text: 'Garantin täcker inte att knapparna blir "blanka" eller gummit på spakarna slits ner av vanligt spelande.',
        },
      ],
    },
    terms: {
      summary: "Villkor för reparation & GDPR (mkFix)",
      clickToRead: "Klicka för att läsa",
      intro:
        "Genom att beställa en reparation hos mkFix godkänner du nedanstående villkor. Läs igenom dem innan du skickar eller lämnar in din enhet.",
      sections: [
        {
          title: "1. Garanti",
          html: "<p>Vi lämnar <strong>6 månaders funktionsgaranti</strong> på det specifika arbete vi utfört, exempelvis byte till TMR-sensorer eller reparation av en USB-port.</p><p>Garantin täcker materialfel och monteringsfel som är relaterade till det utförda arbetet.</p><p>Garantin täcker inte fel som uppstått genom:</p><ul><li>Tappskador, slag eller annan yttre påverkan.</li><li>Vätskeskador eller korrosion som uppstått efter reparationen.</li><li>Felaktig användning eller onormalt slitage.</li><li>Att enheten öppnats, modifierats eller reparerats av annan part efter vårt arbete.</li><li>Andra fel som inte har samband med den utförda reparationen.</li></ul><p>Garantin påverkar inte dina lagstadgade rättigheter enligt konsumenttjänstlagen. Om du anser att arbetet är felaktigt utfört har du alltid rätt att reklamera enligt gällande lagstiftning.</p>",
        },
        {
          title: "2. Ansvar, befintliga fel och reparationsrisker",
          html: "<p>mkFix ansvarar för det arbete som beställts och ska utföra reparationer fackmässigt.</p><p>Elektronikreparationer innebär alltid vissa risker, särskilt när det gäller äldre, skadade eller tidigare reparerade enheter.</p><p>Exempel på sådana risker:</p><ul><li>Plastclips, kontakter och fästen kan vara spröda och gå sönder vid demontering.</li><li>Korrosion och vätskeskador kan orsaka ytterligare problem.</li><li>Tidigare reparationsförsök kan ha försvagat kretskort, lödpunkter eller komponenter.</li><li>Befintliga fel kan visa sig vara mer omfattande än vad som först gick att upptäcka.</li><li>Ytterligare defekta komponenter kan upptäckas under arbetets gång.</li></ul><p>Kunden är medveten om dessa tekniska risker och accepterar riskerna som är förknippade med enhetens befintliga skick och det överenskomna reparationsarbetet.</p><p>Detta innebär inte att mkFix frånsäger sig ansvar för skador som orsakas genom vårdslöshet eller felaktigt utfört arbete.</p><p>Vi ansvarar inte för fel som redan fanns i enheten och som inte har samband med det utförda arbetet.</p><p>Om vi upptäcker ytterligare fel eller om reparationen riskerar att bli dyrare än överenskommet kontaktar vi kunden innan vi går vidare.</p><p><strong>Data och säkerhetskopiering</strong></p><p>Kunden ansvarar för att säkerhetskopiera viktig information innan enheten lämnas in.</p><p>Vi rekommenderar att känslig information och eventuella konton skyddas innan enheten skickas eller lämnas in.</p><p>mkFix ansvarar inte för dataförlust som beror på befintliga fel eller omständigheter utanför vår kontroll. Detta begränsar inte vårt ansvar enligt gällande lag.</p>",
        },
        {
          title: "3. Felsökning, Bench Fee och reparationskostnader",
          html: "<p>En undersökningsavgift på <strong>199 kr (Bench Fee)</strong> debiteras för felsökning och diagnostisering.</p><p>Avgiften täcker bland annat:</p><ul><li>Tid för felsökning och diagnostisering.</li><li>Mätningar och elektriska tester.</li><li>Undersökning av komponenter och kretskort.</li><li>Demontering som krävs för att identifiera problemet.</li></ul><p><strong>Om kunden godkänner reparationen dras de 199 kronorna av från det överenskomna totalpriset.</strong></p><p>Om kunden väljer att inte gå vidare med reparationen, eller om enheten inte går att reparera, debiteras endast Bench Fee på 199 kr, förutsatt att inga andra kostnader har godkänts separat.</p><p>Efter felsökning informeras kunden om vad som behöver göras och vad reparationen beräknas kosta.</p><p>Ytterligare arbete, reservdelar eller kostnader som inte ingår i den ursprungliga överenskommelsen kräver kundens godkännande innan de utförs eller beställs.</p><p>Om en reparation inte kan genomföras återbetalas inte redan utförd och debiterbar felsökning.</p>",
        },
        {
          title: "4. Inlämning och frakt",
          html: "<p>Vid postfrakt ansvarar kunden för att enheten är ordentligt emballerad och skyddad under transporten.</p><p>Vi rekommenderar alltid <strong>spårbar frakt</strong> och tillräckligt emballage för att skydda känslig elektronik.</p><p>mkFix ansvarar för enheten från det att den mottagits till dess att den lämnats över till transportören för returfrakt.</p><p>När enheten skickas tillbaka ansvarar mkFix för att den emballeras på ett lämpligt sätt. Transportskador hanteras enligt tillämpliga regler och transportörens villkor.</p><p>Kunden ansvarar för att ange korrekta kontakt- och leveransuppgifter.</p>",
        },
        {
          title: "5. Ej uthämtade varor",
          html: "<p>Kunden ansvarar för att hämta sin enhet och betala överenskomna kostnader efter att ha fått besked om att arbetet är färdigt.</p><p>Kunden kontaktas via både SMS och e-post när enheten är redo för uthämtning.</p><p>Om enheten inte hämtas kan mkFix, efter att ha följt tillämpliga lagkrav, ha rätt att sälja den enligt:</p><p><strong>Lag (1985:982) om näringsidkares rätt att sälja saker som inte har hämtats.</strong></p><p>Detta innebär bland annat att kunden ska få en formell anmaning att hämta enheten och informeras om att den annars kan komma att säljas.</p><p>Kunden ska ges en tidsfrist på minst tre månader från anmaningen.</p><p>Anmaningen skickas med rekommenderat brev till den adress kunden har uppgett eller som annars är känd för mkFix.</p><p>Eventuella utestående skulder ska anges i anmaningen. Om enheten säljs för mer än mkFix fordran och försäljningskostnaderna hanteras överskottet enligt lag.</p><p>Enheten tillfaller alltså inte automatiskt mkFix efter en viss tid.</p>",
        },
        {
          title: "6. Extra kostnader och rengöring",
          html: "<p>Om en enhet anländer i ett mycket smutsigt eller ohygieniskt skick förbehåller sig mkFix rätten att kräva rengöring innan arbetet påbörjas.</p><p>Detta kan exempelvis gälla enheter med:</p><ul><li>Kraftig smuts eller fett.</li><li>Matrester eller andra organiska rester.</li><li>Hår, damm eller smuts som försvårar arbetet.</li><li>Andra hygieniska problem som gör enheten olämplig att hantera.</li></ul><p><strong>Extra rengöringsavgift: 99 kr.</strong></p><p>Kunden informeras alltid om avgiften innan rengöringen påbörjas.</p><p>Om kunden inte godkänner rengöringen utförs inget reparationsarbete och enheten skickas tillbaka. Kunden informeras då om eventuell returfraktkostnad innan returen genomförs.</p>",
        },
        {
          title: "7. Integritetspolicy (GDPR)",
          html: "<p>mkFix behandlar personuppgifter för att kunna hantera beställningar, reparationer, betalningar och kundkontakt.</p><p>De uppgifter som kan samlas in är exempelvis:</p><ul><li>Namn.</li><li>Telefonnummer.</li><li>E-postadress.</li><li>Postadress.</li><li>Information om beställningar och reparationsärenden.</li><li>Betalnings- och fakturauppgifter när det behövs.</li></ul><p>Uppgifterna används endast för ändamål som är relevanta för verksamheten och delas inte med obehöriga.</p><p>Uppgifter kan delas med exempelvis transportörer och betaltjänster när det krävs för att genomföra beställningen.</p><p>Vi sparar personuppgifter så länge de behövs för respektive ändamål eller så länge vi är skyldiga att göra det enligt lag, exempelvis bokföringsregler eller för att hantera garantiärenden och rättsliga anspråk.</p><p>Du har rätt att begära information om vilka personuppgifter vi behandlar och att begära rättelse eller radering när förutsättningarna för detta är uppfyllda.</p><p><strong>Streams och videoinspelningar</strong></p><p>mkFix publicerar ibland reparationsarbete på YouTube och andra streamingplattformar.</p><p>Kunduppgifter, kontaktinformation, serienummer och annan identifierande information behandlas konfidentiellt och ska inte visas eller läsas upp i streams eller publicerade videor.</p><p>Att lämna in en enhet innebär inte att kunden samtycker till att medverka i en stream eller video.</p>",
        },
        {
          title: "8. Kakor (Cookies)",
          html: "<p>mkFix använder Google Analytics för att analysera hur besökare använder webbplatsen och för att förbättra användarupplevelsen.</p><p>Analysverktyg kan samla in information om exempelvis besökta sidor, besökstid och hur besökare navigerar på webbplatsen.</p><p>Icke nödvändiga kakor, inklusive analyskakor, används endast efter att besökaren har lämnat sitt samtycke.</p><p>Besökaren kan när som helst ändra eller återkalla sitt samtycke via webbplatsens cookieinställningar.</p><p>Mer information om Googles behandling av uppgifter finns i Googles integritetspolicy.</p>",
        },
      ],
      contact: {
        title: "Kontakt",
        html: "<p>Har du frågor om en reparation, garanti eller hur vi behandlar dina personuppgifter är du välkommen att kontakta mkFix via kontaktuppgifterna på vår webbplats.</p>",
      },
    },
  };
}
