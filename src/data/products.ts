// src/data/products.ts
import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/config';
import { resolveImage } from '../utils/images';

export const resolveProductImage = resolveImage;

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductLocalization {
  title?: string;
  badge?: string;
  condition?: string;
  warranty?: string;
  shortDescription?: string;
  description?: string[];
  features?: string[];
  specs?: ProductSpec[];
}

export type ProductCategory = 'kontroller' | 'reservdelar' | 'konsoler' | 'tillbehor';

export type ProductStatus = 'in_stock' | 'few_left' | 'made_to_order' | 'sold_out';

export interface Product {
  slug: string;             // URL-slug, t.ex. "ps5-dualsense-white-tmr-174" -> /produkter/ps5-dualsense-white-tmr-174
  title: string;            // Produktens fulla namn
  price: number;            // Pris i SEK (t.ex. 699)
  originalPrice?: number;   // Ev. tidigare pris / ordinarie pris för att visa rabatt (t.ex. 899)
  category: ProductCategory;// Kategori för filtrering i butiken
  status: ProductStatus;    // Lagerstatus
  badge?: string;           // Visas som tagg över bilden, t.ex. "🧲 TMR Elektromagnetisk", "⚡ Retro med TMR"
  condition: string;        // T.ex. "Professionellt renoverad & TMR-uppgraderad"
  warranty: string;         // T.ex. "6 månaders full funktionsgaranti"
  shortDescription: string; // Kort ingress till produktkortet i galleriet
  description: string[];    // Stycken med utförlig beskrivning på produktsidan
  features: string[];       // Punktlista med egenskaper/vad som ingår
  specs: ProductSpec[];     // Specifikationstabell
  images: (string | ImageMetadata)[];         // Flera bilder stöds! Första bilden visas som huvudbild
  i18n?: {
    en?: ProductLocalization;
  };
}

const rawProducts: (Omit<Product, 'images'> & { images: (string | ImageMetadata)[] })[] = [
  // --- 159: Xbox 360 Wireless Controller White #159 ---
  {
    slug: 'xbox-360-wireless-black-HE-207',
    title: 'Xbox 360 Trådlös Handkontroll – Svart – TMR (#207)',
    price: 399,
    category: 'kontroller',
    status: 'in_stock',
    badge: '⚡ Retro med Hall Effect',
    condition: 'Professionellt renoverad & Hall Effect-uppgraderad',
    warranty: '6 månaders full funktionsgaranti från mkFix',
    shortDescription: 'Äkta retrokänsla med modern precision! Klassisk svart trådlös Xbox 360-kontroll (#207) helrenoverad och uppgraderad med Hall Effect-spakar. Perfekt cirkuläritet och noll stick drift.',
    description: [
      'Ge ditt Xbox 360-spelande nytt liv med en äkta originalkontroll som presterar bättre än när den rullade av fabriksbandet! Denna kontroll (#207) har fått båda sina analogspakar utbytta mot moderna Hall Effect-sensorer.',
      'Hall Effect-tekniken använder magnetfält istället för kolbanor vilket eliminerar slitage och ger överlägsen precision i klassiker som Halo 3, Gears of War och Forza Motorsport.',
      'Knappmembran har inspekterats och spakarna är hårdvarukalibrerade i testbänk.'
    ],
    features: [
      'Dubbla Hall Effect magnetiska sensorer installerade',
      'Inspektion av kretskort',
      'Perfekt taktil känsla i knappar, triggers och d-pad',
      'Kompatibel med alla Xbox 360-modeller och PC (via trådlös adapter)',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Plattform', value: 'Xbox 360, PC (kräver trådlös USB-adapter)' },
      { label: 'Sensor-teknik', value: 'Hall Effect' },
      { label: 'Modell', value: 'Microsoft Xbox 360 Wireless (#207)' },
      { label: 'Färg', value: 'Klassisk Svart' },
      { label: 'Kalibrerad', value: '✅ Ja' },
      { label: 'Batterifack', value: 'Original AA-batterihållare ingår' },
      { label: 'Skick', value: 'Renoverad originalkontroll / Hall Effect-uppgraderad' }
    ],
    images: [
      '/img/products/207/PXL_20261015_164353923.MP.jpg',
      '/img/products/207/PXL_20261015_163708027.MP.jpg',
      '/img/products/207/PXL_20261015_164405401.MP.jpg',
      '/img/products/207/PXL_20261015_164410080.MP.jpg',
      '/img/products/207/PXL_20261015_164415958.MP.jpg',
      '/img/products/207/Screenshot 2026-10-16 160153.png'
    ],
    i18n: {
      en: {
        title: 'Xbox 360 Wireless Controller – Black – Hall Effect (#207)',
        badge: '⚡ Retro with Hall Effect',
        condition: 'Professionally refurbished & Hall Effect upgraded',
        warranty: '6 months full warranty from mkFix',
        shortDescription: 'Authentic retro feel with modern precision! Classic black wireless Xbox 360 controller (#207) fully refurbished and upgraded with Hall Effect magnetic sticks. Zero stick drift forever.',
        description: [
          'Revitalize your Xbox 360 gaming with an authentic original controller that performs even better than when it left the factory! This controller (#207) has had both analog sticks replaced with modern Hall Effect sensors.',
          'Hall Effect technology relies on magnetic fields instead of physical carbon potentiometers, eliminating mechanical wear and delivering superior precision for classics like Halo 3, Gears of War, and Forza Motorsport.',
          'Button membranes have been inspected, contacts cleaned, and both joysticks hardware-calibrated on our test bench.'
        ],
        features: [
          'Dual Hall Effect magnetic stick sensors installed',
          'Motherboard and power rail inspection',
          'Crisp tactile feel on all buttons, triggers, and D-pad',
          'Compatible with all Xbox 360 consoles and PC (via wireless adapter)',
          '6 months full warranty from mkFix'
        ],
        specs: [
          { label: 'Platform', value: 'Xbox 360, PC (requires wireless USB adapter)' },
          { label: 'Sensor Tech', value: 'Hall Effect (Magnetic)' },
          { label: 'Model', value: 'Microsoft Xbox 360 Wireless (#207)' },
          { label: 'Color', value: 'Classic Black' },
          { label: 'Calibrated', value: '✅ Yes' },
          { label: 'Battery Compartment', value: 'Original AA battery pack included' },
          { label: 'Condition', value: 'Refurbished original / Hall Effect upgraded' },
          { label: 'Warranty', value: '6 months from mkFix' }
        ]
      }
    }
  },
  // --- 171: Xbox Series Wireless Controller (Model 1914) Carbon Black #171 ---
  {
    slug: 'xbox-series-controller-carbon-black-tmr-171',
    title: 'Xbox Series X/S Trådlös Handkontroll (Model 1914) – Carbon Black – TMR (#171)',
    price: 599,
    category: 'kontroller',
    status: 'in_stock',
    badge: '🧲 TMR Elektromagnetisk',
    condition: 'Professionellt renoverad & TMR-uppgraderad',
    warranty: '6 månaders full funktionsgaranti från mkFix',
    shortDescription: 'Senaste generationens Xbox Series X/S-kontroll (Modell 1914) i Carbon Black med USB-C, hybrid-styrkors och installerade TMR-joysticks. Driftfri för evigt!',
    description: [
      'Microsofts moderna flaggskeppskontroll för Xbox Series X|S och PC (Modell 1914, märkt #171 i vårt inventarium) uppgraderad i vår Malmö-verkstad med banbrytande TMR-joysticks.',
      'Utrustad med Microsofts hyllade hybrid-styrkors, texturerat grepp på triggers och baksida, USB-C-laddningsport och dedikerad Dela-knapp.',
      'Med TMR-teknik förvandlas denna moderna kontroll till ett precisionsverktyg som är 100% säkrat mot all framtida stick drift i FPS, racing och sportspel.'
    ],
    features: [
      'Splitternya TMR-joysticks installerade via mikrolödning',
      'Modell 1914 med USB-C, texturerade grepp och hybrid-D-pad',
      'Dedikerad Dela-knapp för snabba skärmdumpar och videoklipp',
      '3.5 mm stereoljudsuttag för gamingheadset',
      'Bluetooth Low Energy & Xbox Wireless för sömlös koppling',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Plattform', value: 'Xbox Series X/S, Xbox One, Windows PC, Android, iOS' },
      { label: 'Sensor-teknik', value: 'TMR (Tunneling Magnetoresistive)' },
      { label: 'Modell', value: 'Microsoft Model 1914 (#171)' },
      { label: 'Färg', value: 'Carbon Black (Svart)' },
      { label: 'Anslutning', value: 'USB-C, Bluetooth & Xbox Wireless' },
      { label: 'Headsetuttag', value: '3.5 mm stereojack' },
      { label: 'Skick', value: 'Mycket fint skick / Nyuppgraderad med TMR' }
    ],
    images: [
      '/img/products/171/PXL_20260925_160451227.MP.jpg',
      '/img/products/171/PXL_20260925_160504367.MP.jpg',
      '/img/products/171/PXL_20260925_160519071.MP.jpg',
      '/img/products/171/PXL_20260925_160526633.MP.jpg',
      '/img/products/171/PXL_20260925_154715435.MP.jpg'
    ],
    i18n: {
      en: {
        title: 'Xbox Series X/S Wireless Controller (Model 1914) – Carbon Black – TMR (#171)',
        badge: '🧲 TMR Electromagnetic',
        condition: 'Professionally refurbished & TMR upgraded',
        warranty: '6 months full functional warranty from mkFix',
        shortDescription: 'Latest generation Xbox Series X/S controller (Model 1914) in Carbon Black with USB-C, hybrid D-pad, and installed TMR joysticks. Drift-free forever!',
        description: [
          'Microsoft’s modern flagship controller for Xbox Series X|S and PC (Model 1914, #171 in our inventory), upgraded in our Malmö workshop with cutting-edge TMR joysticks.',
          'Equipped with Microsoft’s praised hybrid D-pad, textured grip on triggers and back case, USB-C charging port, and dedicated Share button.',
          'With TMR technology, this modern controller becomes a precision tool 100% protected against future stick drift in FPS, racing, and sports games.'
        ],
        features: [
          'Brand-new TMR joysticks installed via micro-soldering',
          'Model 1914 with USB-C, textured grips, and hybrid D-pad',
          'Dedicated Share button for quick screenshots and clips',
          '3.5 mm stereo headset jack',
          'Bluetooth Low Energy & Xbox Wireless for seamless pairing',
          '6 months full functional warranty from mkFix'
        ],
        specs: [
          { label: 'Platform', value: 'Xbox Series X/S, Xbox One, Windows PC, Android, iOS' },
          { label: 'Sensor Technology', value: 'TMR (Tunneling Magnetoresistive)' },
          { label: 'Model', value: 'Microsoft Model 1914 (#171)' },
          { label: 'Color', value: 'Carbon Black' },
          { label: 'Connectivity', value: 'USB-C, Bluetooth & Xbox Wireless' },
          { label: 'Headset Jack', value: '3.5 mm stereo jack' },
          { label: 'Condition', value: 'Excellent condition / Newly upgraded with TMR' }
        ]
      }
    }
  },

  // // --- 102: PS5 DualSense Cosmic Red #102 ---
  // {
  //   slug: 'ps5-dualsense-cosmic-red-tmr-102',
  //   title: 'Sony PS5 DualSense – Cosmic Red – TMR-Joysticks (#102)',
  //   price: 649,
  //   originalPrice: 849,
  //   category: 'kontroller',
  //   status: 'in_stock',
  //   badge: '🧲 TMR Elektromagnetisk',
  //   condition: 'Professionellt renoverad & TMR-uppgraderad',
  //   warranty: '6 månaders full funktionsgaranti från mkFix',
  //   shortDescription: 'Original PlayStation 5 DualSense i slående Cosmic Red (#102) uppgraderad i mkFix-verkstaden med elektromagnetiska TMR-joysticks. Glöm stick drift för gott!',
  //   description: [
  //     'Original Sony PlayStation 5 DualSense i slående Cosmic Red (tvåtonad röd och svart design, inventarienummer #102).',
  //     'Båda de analoga styrspakarna har uppgraderats i vår verkstad i Malmö till moderna K-Silver TMR-joysticks (Tunneling Magnetoresistive). TMR mäter spakrörelser kontaktlöst via magnetfält istället för mekaniska kolbanor som slits ut, vilket eliminerar stick drift för alltid och ger överlägsen precision.',
  //     'Hårdvarukalibrerad och kvalitetstestad i testrigg med perfekt centrering och jämn cirkuläritet. Full funktion i alla avancerade DualSense-funktioner: adaptiva triggers, haptisk feedback, inbyggd mikrofon och rörelsesensor.'
  //   ],
  //   features: [
  //     'K-Silver TMR elektromagnetiska sensorer installerade',
  //     'Permanent skydd mot stick drift och mekaniskt slitage',
  //     'Hårdvarukalibrerad för minimal felmarginal och maximal precision',
  //     'Full haptik, gyro, mikrofon och adaptiva triggers',
  //     'Kompatibel med PlayStation 5, PC, Mac, iOS och Android',
  //     '6 månaders full funktionsgaranti från mkFix'
  //   ],
  //   specs: [
  //     { label: 'Plattform', value: 'PlayStation 5, PC, Mac, iOS, Android' },
  //     { label: 'Sensor-teknik', value: 'K-Silver TMR (Tunneling Magnetoresistive)' },
  //     { label: 'Modell', value: 'Sony DualSense CFI-ZCT1W (#102)' },
  //     { label: 'Färg', value: 'Cosmic Red / Svart (#102)' },
  //     { label: 'Anslutning', value: 'USB-C & Bluetooth' },
  //     { label: 'Skick', value: 'Toppskick / TMR-uppgraderad' },
  //     { label: 'Garanti', value: '6 månader från mkFix' }
  //   ],
  //   images: [
  //     '/img/products/102/PXL_20261112_170817749.jpg',
  //     '/img/products/102/PXL_20261112_170824967.jpg',
  //     '/img/products/102/PXL_20261112_170832247.jpg',
  //     '/img/products/102/PXL_20261112_170835450.jpg'
  //   ]
  // },

  // --- 174: PS5 DualSense White #174 ---
  {
    slug: 'ps5-dualsense-white-tmr-clicky-mod-174',
    title: 'Sony PS5 DualSense – Original Vit – TMR-Joysticks och clicky button mod från extreme rate (#174)',
    price: 899,
    category: 'kontroller',
    status: 'in_stock',
    badge: '🧲 TMR Elektromagnetisk',
    condition: 'Professionellt renoverad & TMR-uppgraderad',
    warranty: '6 månaders full funktionsgaranti från mkFix',
    shortDescription: 'Klassisk vit PS5 DualSense (#174) med elektromagnetiska TMR-sensorer och utmärkt kalibrering (9.4% / 9.6%). Glöm stick drift för gott!',
    description: [
      'Original PlayStation 5 DualSense i klassiskt vit/svart tvåtonat utförande (inventarienummer #174).',
      'Uppgraderad med K-Silver TMR-joysticks som ger silkeslen styrning och garanterat skydd mot stick drift. Kalibrerad i testrigg till imponerande under 10% felmarginal på båda spakar.',
      'Extremerå rate clicky button mod har installerats i denna kontroll vilket innebär att X,O,Triangle,Square knapparna har en "clicky" mekanisk känsla istället för den orginala mjuka känslan. Gäller även L1, R1, L2, R2.',
      'Levereras helservad med perfekt motstånd i spakarna och full funktionalitet i alla adaptiva trigger-lägen.'
    ],
    features: [
      'TMR-teknik för evig hållbarhet och noll spakdrift',
      'Högkalibrerad till 9.40% / 9.61% felmarginal',
      'Full haptik, gyro, mikrofon och adaptiva triggers',
      'Nyrengjorda knappsatser och greppytor',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Plattform', value: 'PlayStation 5, PC, Mac, iOS, Android' },
      { label: 'Sensor-teknik', value: 'K-Silver TMR (Tunneling Magnetoresistive)' },
      { label: 'Button Mod', value: 'ExtremeRate Clicky Button Mod' },
      { label: 'Färg', value: 'Original Vit / Svart (#174)' },
      { label: 'Anslutning', value: 'USB-C & Bluetooth' },
      { label: 'Kalibrering', value: '9.40% vänster / 9.61% höger felmarginal' },
      { label: 'Skick', value: 'Toppskick / TMR-customiserad' }
    ],
    images: [
      '/img/products/174/PXL_20260926_185814334.MP.jpg',
      '/img/products/174/663186886_f8e3146a-865b-4b0b-83a0-356c72d93667.webp',
      '/img/products/174/663186886_abd45e11-77d2-446f-baa1-4756ee8bfc2a.webp',
      '/img/products/174/PXL_20260926_185823153.MP.jpg',
      '/img/products/174/PXL_20260926_185827923.MP.jpg',
      '/img/products/174/PXL_20260926_185835076.MP.jpg',
      '/img/products/174/PXL_20260926_185029564.jpg',
      '/img/products/174/Screenshot 2026-09-26 205945.png'
    ],
    i18n: {
      en: {
        title: 'Sony PS5 DualSense – Original White – TMR Joysticks & ExtremeRate Clicky Button Mod (#174)',
        badge: '🧲 TMR Electromagnetic',
        condition: 'Professionally refurbished & TMR upgraded',
        warranty: '6 months full functional warranty from mkFix',
        shortDescription: 'Classic white PS5 DualSense (#174) with electromagnetic TMR sensors, ExtremeRate clicky button mod, and tight calibration (9.4% / 9.6%). Forget stick drift for good!',
        description: [
          'Original PlayStation 5 DualSense in classic two-tone white and black (inventory #174).',
          'Upgraded with K-Silver TMR joysticks for silky-smooth control and guaranteed protection against stick drift. Bench-calibrated to under 10% circularity error on both sticks.',
          'An ExtremeRate clicky button mod has been installed, giving the face buttons (Cross, Circle, Triangle, Square) and shoulder/trigger buttons (L1, R1, L2, R2) a crisp, mechanical click feel.',
          'Delivered fully serviced with ideal stick tension and verified performance.'
        ],
        features: [
          'TMR technology for lasting durability and zero stick drift',
          'Precision calibrated to 9.40% / 9.61% error rate',
          'ExtremeRate clicky mod on face buttons and triggers',
          'Full haptics, gyro, and built-in microphone',
          'Freshly cleaned buttons and grip surfaces',
          '6 months full functional warranty from mkFix'
        ],
        specs: [
          { label: 'Platform', value: 'PlayStation 5, PC, Mac, iOS, Android' },
          { label: 'Sensor Technology', value: 'K-Silver TMR (Tunneling Magnetoresistive)' },
          { label: 'Button Mod', value: 'ExtremeRate Clicky Button Mod' },
          { label: 'Color', value: 'Original White / Black (#174)' },
          { label: 'Connectivity', value: 'USB-C & Bluetooth' },
          { label: 'Calibration', value: '9.40% left / 9.61% right error rate' },
          { label: 'Condition', value: 'Top condition / TMR customized' }
        ]
      }
    }
  },


  {
    slug: 'xbox-360-wireless-black-HE-205',
    title: 'Xbox 360 Trådlös Handkontroll – Svart – Hall Effect (#205)',
    price: 399,
    category: 'kontroller',
    status: 'in_stock',
    badge: '⚡ Retro med Hall Effect',
    condition: 'Professionellt renoverad & Hall Effect-uppgraderad',
    warranty: '6 månaders full funktionsgaranti från mkFix',
    shortDescription: 'Äkta retrokänsla med modern precision! Klassisk svart trådlös Xbox 360-kontroll (#205) helrenoverad och uppgraderad med Hall Effect-spakar. Perfekt cirkuläritet och noll stick drift.',
    description: [
      'Ge ditt Xbox 360-spelande nytt liv med en äkta originalkontroll som presterar bättre än när den rullade av fabriksbandet! Denna kontroll (#205) har fått båda sina analogspakar utbytta mot moderna Hall Effect-sensorer.',
      'Hall Effect-tekniken använder magnetfält istället för kolbanor vilket eliminerar slitage och ger överlägsen precision i klassiker som Halo 3, Gears of War och Forza Motorsport.',
      'Knappmembran har inspekterats och spakarna är hårdvarukalibrerade till enastående precision i testbänk.'
    ],
    features: [
      'Dubbla Hall Effect magnetiska sensorer installerade',
      'Hårdvarukalibrerad till 9.4% / 11.2% felmarginal',
      'Inspektion av kretskort',
      'Perfekt taktil känsla i knappar, triggers och d-pad',
      'Kompatibel med alla Xbox 360-modeller och PC (via trådlös adapter)',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Plattform', value: 'Xbox 360, PC (kräver trådlös USB-adapter)' },
      { label: 'Sensor-teknik', value: 'Hall Effect' },
      { label: 'Modell', value: 'Microsoft Xbox 360 Wireless (#205)' },
      { label: 'Färg', value: 'Klassisk Svart' },
      { label: 'Kalibrering', value: '9.4% vänster / 11.2% höger felmarginal' },
      { label: 'Batterifack', value: 'Original AA-batterihållare ingår' },
      { label: 'Skick', value: 'Renoverad originalkontroll / Hall Effect-uppgraderad' }
    ],
    images: [
      '/img/products/205/PXL_20261013_075713885.MP.jpg',
      '/img/products/205/PXL_20261013_075720125.MP.jpg',
      '/img/products/205/PXL_20261013_075725987.MP.jpg',
      '/img/products/205/PXL_20261013_075735445.MP.jpg',
      '/img/products/205/PXL_20261013_075852365.MP.jpg',
      '/img/products/205/PXL_20261012_192015532.MP.jpg',
      '/img/products/205/Screenshot 2026-10-13 100205.png'
    ],
    i18n: {
      en: {
        title: 'Xbox 360 Wireless Controller – Black – Hall Effect (#205)',
        badge: '⚡ Retro with Hall Effect',
        condition: 'Professionally refurbished & Hall Effect upgraded',
        warranty: '6 months full warranty from mkFix',
        shortDescription: 'Authentic retro feel with modern precision! Classic black wireless Xbox 360 controller (#205) fully refurbished and upgraded with Hall Effect magnetic sticks. Zero stick drift.',
        description: [
          'Revitalize your Xbox 360 gaming with an authentic original controller that performs even better than factory original! Both analog sticks on this controller (#205) have been replaced with modern Hall Effect sensors.',
          'Hall Effect technology relies on magnetic fields instead of physical carbon tracks, eliminating mechanical wear and delivering superior precision for classics like Halo 3, Gears of War, and Forza Motorsport.',
          'Button membranes have been inspected, contacts cleaned, and both joysticks hardware-calibrated to exceptional accuracy on our test bench.'
        ],
        features: [
          'Dual Hall Effect magnetic stick sensors installed',
          'Hardware-calibrated to 9.4% / 11.2% circularity error rate',
          'Motherboard and power rail inspection',
          'Crisp tactile feel on all buttons, triggers, and D-pad',
          'Compatible with all Xbox 360 consoles and PC (via wireless adapter)',
          '6 months full warranty from mkFix'
        ],
        specs: [
          { label: 'Platform', value: 'Xbox 360, PC (requires wireless USB adapter)' },
          { label: 'Sensor Tech', value: 'Hall Effect (Magnetic)' },
          { label: 'Model', value: 'Microsoft Xbox 360 Wireless (#205)' },
          { label: 'Color', value: 'Classic Black' },
          { label: 'Calibration', value: '9.4% left / 11.2% right error rate' },
          { label: 'Battery Compartment', value: 'Original AA battery pack included' },
          { label: 'Condition', value: 'Refurbished original / Hall Effect upgraded' },
          { label: 'Warranty', value: '6 months from mkFix' }
        ]
      }
    }
  },

  // --- 206: PS2 DualShock 2 Satin Silver #206 ---
  {
    slug: 'ps2-dualshock-2-satin-silver-206',
    title: 'Sony PlayStation 2 DualShock 2 – Satin Silver (#206)',
    price: 399,
    category: 'kontroller',
    status: 'in_stock',
    badge: '⚡ Helrenoverad Klassiker',
    condition: 'Professionellt helrenoverad med nya komponenter',
    warranty: '6 månaders full funktionsgaranti från mkFix',
    shortDescription: 'Äkta PlayStation 2 DualShock 2 i eftertraktat Satin Silver-utförande (#206). Helrenoverad i Malmö med splitternya analoga joysticks, nya spakhattar, nytt flex-kretskort och fullständig invändig samt utvändig rengöring.',
    description: [
      'En klassisk Sony DualShock 2 i stilrent Satin Silver-utförande (#206 i vårt inventarium), professionellt genomgången och återställd till toppskick.',
      'Kontrollen har fått båda analoga joysticks utbytta mot nya precisionsmoduler med perfekt motstånd och centreringsrespons. Samtidigt har slitna spakhattar ersatts av splitternya originalprofilhattar med rent och fräscht grepp.',
      'För att säkerställa 100% pålitlig kontakt i alla knappsatser och tryckkänsliga knappar har ett helt nytt flex-kretskort (Flex PCB) monterats. Hela kontrollen har dessutom plockats isär, rengjorts grundligt både in- och utvändigt samt hårdvarutestats inför försäljning.'
    ],
    features: [
      'Splitternya analoga joystickmoduler installerade',
      'Nytt flex-kretskort (Flex PCB) för garanterad knapprespons',
      'Nya fräscha spakhattar (thumbcaps) med optimalt grepp',
      'Total invändig och utvändig rengöring av skal och knappar',
      'Full vibrationsfeedback och tryckkänsliga analoga knappar',
      'Kompatibel med PlayStation 2 samt PlayStation 1',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Plattform', value: 'PlayStation 2, PlayStation 1' },
      { label: 'Modell', value: 'Sony DualShock 2 (SCPH-10010, #206)' },
      { label: 'Färg', value: 'Satin Silver' },
      { label: 'Anslutning', value: 'Kabel (original PS2-kontakt)' },
      { label: 'Åtgärder', value: 'Nya joysticks, nytt flex-PCB, nya spakhattar, helrengjord' },
      { label: 'Skick', value: 'Mycket fint skick / Nyrenoverad mekanik' }
    ],
    images: [
      '/img/products/206/PXL_20261014_195905995.MP.jpg',
      '/img/products/206/PXL_20261014_195914967.MP.jpg',
      '/img/products/206/PXL_20261014_195927599.MP.jpg',
      '/img/products/206/PXL_20261014_195934810.MP.jpg',
      '/img/products/206/PXL_20261014_194827173.MP.jpg',
      '/img/products/206/PXL_20261014_194608228.MP.jpg'
    ],
    i18n: {
      en: {
        title: 'Sony PlayStation 2 DualShock 2 – Satin Silver (#206)',
        badge: '⚡ Fully Refurbished Classic',
        condition: 'Professionally restored with brand new components',
        warranty: '6 months full warranty from mkFix',
        shortDescription: 'Authentic PlayStation 2 DualShock 2 in sought-after Satin Silver (#206). Fully restored in Malmö with brand-new analog joysticks, new thumbcaps, new flex PCB, and complete internal & external cleaning.',
        description: [
          'A classic Sony DualShock 2 in stylish Satin Silver (#206 in our inventory), professionally serviced and restored to mint condition.',
          'Both analog joysticks have been replaced with brand-new precision modules providing crisp centering and resistance. Worn thumbstick caps have also been replaced with fresh original-profile caps for optimal grip.',
          'To ensure 100% reliable contact across all pressure-sensitive face buttons, a brand-new Flex PCB circuit board has been installed. The entire controller has been disassembled, cleaned inside and out, and thoroughly tested.'
        ],
        features: [
          'Brand new analog joystick modules installed',
          'New Flex PCB circuit membrane for reliable button responsiveness',
          'Fresh new thumbcaps with clean tactile grip',
          'Complete internal and external ultrasonic cleaning',
          'Full vibration feedback and analog pressure sensitivity',
          'Compatible with PlayStation 2 and PlayStation 1',
          '6 months full warranty from mkFix'
        ],
        specs: [
          { label: 'Platform', value: 'PlayStation 2, PlayStation 1' },
          { label: 'Model', value: 'Sony DualShock 2 (SCPH-10010, #206)' },
          { label: 'Color', value: 'Satin Silver' },
          { label: 'Connection', value: 'Wired (original PS2 connector)' },
          { label: 'Work Done', value: 'New joysticks, new flex PCB, new thumbcaps, fully cleaned' },
          { label: 'Condition', value: 'Excellent condition / Fully overhauled mechanics' },
          { label: 'Warranty', value: '6 months from mkFix' }
        ]
      }
    }
  },

  // --- 190: PS4 DualShock 4 Jet Black – TMR #190 ---
  {
    slug: 'ps4-dualshock-4-jet-black-tmr-190',
    title: 'Sony PlayStation 4 DualShock 4 V2 – Jet Black – TMR (#190)',
    price: 499,
    category: 'kontroller',
    status: 'in_stock',
    badge: '🧲 TMR Elektromagnetisk',
    condition: 'Professionellt renoverad & TMR-uppgraderad',
    warranty: '6 månaders full funktionsgaranti från mkFix',
    shortDescription: 'Klassisk Sony PlayStation 4 DualShock 4 V2 i Jet Black (#190). Uppgraderad med elektromagnetiska K-Silver TMR-joysticks och hårdvarukalibrerad till fantastiska 5.1% / 5.6% felmarginal. Helt immun mot stick drift!',
    description: [
      'Original Sony PlayStation 4 DualShock 4 V2 i stilrent Jet Black-utförande (inventarienummer #190), professionellt genomgången och förädlad i vår Malmö-verkstad.',
      'Kontrollen har fått båda sina analoga spakar utbytta mot banbrytande K-Silver TMR-joysticks (Tunneling Magnetoresistive). TMR är marknadens mest avancerade sensorteknik som läser av spakrörelser kontaktlöst via magnetfält istället för fysiska kolbanor. Detta ger silkeslen precision och gör kontrollen fullständigt immun mot mekaniskt slitage och stick drift.',
      'Spakarna är hårdvarukalibrerade i testbänk till exceptionella 5.1% (vänster) och 5.6% (höger) cirkuläritetsfelmarginal med perfekt återgång till center (grön centrering). Kontrollen har genomgått full service, rengjorts grundligt och hårdvarutestats inför försäljning.'
    ],
    features: [
      'Splitternya elektromagnetiska K-Silver TMR-joysticks installerade via mikrolödning',
      'Helt immun mot framtida stick drift och mekaniskt slitage',
      'Hårdvarukalibrerad till enastående 5.1% / 5.6% felmarginal',
      'DualShock 4 V2-modell (CUH-ZCT2E) med ljuslist i touchplattan',
      'Full funktionalitet: Touchpad, gyro/rörelsesensor, 3.5 mm headsetuttag och vibration',
      'Total invändig och utvändig rengöring samt funktionskontroll',
      'Kompatibel med PlayStation 4, PC (Steam/Windows), Mac, iOS och Android',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Plattform', value: 'PlayStation 4, PC (Steam/Windows), Mac, iOS, Android' },
      { label: 'Sensor-teknik', value: 'K-Silver TMR (Tunneling Magnetoresistive)' },
      { label: 'Modell', value: 'Sony DualShock 4 V2 (CUH-ZCT2E, #190)' },
      { label: 'Färg', value: 'Jet Black (Svart)' },
      { label: 'Kalibrering', value: '5.1% vänster / 5.6% höger felmarginal' },
      { label: 'Anslutning', value: 'Bluetooth & Micro-USB' },
      { label: 'Headsetuttag', value: '3.5 mm stereojack' },
      { label: 'Skick', value: 'Mycket fint skick / Nyuppgraderad med TMR' }
    ],
    images: [
      '/img/products/190/PXL_20261020_170742833.MP.jpg',
      '/img/products/190/PXL_20261020_170750103.MP.jpg',
      '/img/products/190/PXL_20261020_170753761.MP.jpg',
      '/img/products/190/PXL_20261020_170758960.MP.jpg',
      '/img/products/190/PXL_20261020_164659906.MP.jpg',
      '/img/products/190/Screenshot 2026-10-20 190711.png'
    ],
    i18n: {
      en: {
        title: 'Sony PlayStation 4 DualShock 4 V2 – Jet Black – TMR (#190)',
        badge: '🧲 TMR Electromagnetic',
        condition: 'Professionally refurbished & TMR upgraded',
        warranty: '6 months full warranty from mkFix',
        shortDescription: 'Classic Sony PlayStation 4 DualShock 4 V2 in Jet Black (#190). Upgraded with electromagnetic K-Silver TMR joysticks and hardware-calibrated to an amazing 5.1% / 5.6% error rate. 100% immune to stick drift!',
        description: [
          'Original Sony PlayStation 4 DualShock 4 V2 in sleek Jet Black (inventory item #190), professionally inspected and refined in our Malmö workshop.',
          'Both analog sticks have been replaced with cutting-edge K-Silver TMR joysticks (Tunneling Magnetoresistive). TMR uses contactless magnetic field sensing rather than physical carbon tracks, providing silky smooth accuracy and completely eliminating mechanical wear and stick drift.',
          'Hardware-calibrated on our test bench to an exceptional 5.1% (left) and 5.6% (right) circularity error rate with perfect center return. Fully serviced, cleaned, and tested.'
        ],
        features: [
          'Brand new K-Silver TMR electromagnetic joysticks installed via micro-soldering',
          'Completely immune to future stick drift and mechanical wear',
          'Hardware-calibrated to outstanding 5.1% / 5.6% error rate',
          'DualShock 4 V2 model (CUH-ZCT2E) with lightbar in the touchpad',
          'Full functionality: Touchpad, gyro, 3.5mm headset jack, and vibration',
          'Complete internal and external cleaning and quality check',
          'Compatible with PlayStation 4, PC (Steam/Windows), Mac, iOS, and Android',
          '6 months full warranty from mkFix'
        ],
        specs: [
          { label: 'Platform', value: 'PlayStation 4, PC (Steam/Windows), Mac, iOS, Android' },
          { label: 'Sensor Tech', value: 'K-Silver TMR (Tunneling Magnetoresistive)' },
          { label: 'Model', value: 'Sony DualShock 4 V2 (CUH-ZCT2E, #190)' },
          { label: 'Color', value: 'Jet Black' },
          { label: 'Calibration', value: '5.1% left / 5.6% right error rate' },
          { label: 'Connection', value: 'Bluetooth & Micro-USB' },
          { label: 'Headset Jack', value: '3.5 mm stereo audio jack' },
          { label: 'Condition', value: 'Great condition / Newly upgraded with TMR' },
          { label: 'Warranty', value: '6 months from mkFix' }
        ]
      }
    }
  },

  // --- 208: PS4 DualShock 4 Wave Blue – TMR + USB-C + 2500mAh #208 ---
  {
    slug: 'ps4-dualshock-4-wave-blue-tmr-usbc-208',
    title: 'Sony PlayStation 4 DualShock 4 – Wave Blue – TMR, USB-C & 2500mAh (#208)',
    price: 899,
    category: 'kontroller',
    status: 'in_stock',
    badge: '🧲 TMR & USB-C Mod',
    condition: 'Professionellt ombyggd & TMR-uppgraderad',
    warranty: '6 månaders full funktionsgaranti från mkFix',
    shortDescription: 'Specialbyggd Sony PlayStation 4 DualShock 4 i läcker Wave Blue (#208). Uppgraderad med elektromagnetiska TMR-joysticks (4.6% / 4.0% felmarginal), modern USB-C laddningsport samt ett nytt 2500mAh högkapacitetsbatteri!',
    description: [
      'En unik och kraftigt uppgraderad Sony PlayStation 4 DualShock 4 i snyggt Wave Blue-utförande (#208 i vårt inventarium), skräddarsydd och förädlad i vår Malmö-verkstad.',
      'Kontrollen har fått den gamla slitkänsliga Micro-USB-porten utbytt mot en modern USB-C-laddningsport. Nu slipper du krångla med förlegade sladdar och kan ladda kontrollen med samma moderna USB-C-kabel som du använder till mobilen, datorn eller PS5.',
      'För att maximera speltiden har originalbatteriet ersatts av ett splitternytt högkapacitetsbatteri på hela 2500mAh (LIP1522). Det är mer än dubbelt så stor kapacitet jämfört med Sonys originalbatteri (som oftast ligger på 800–1000mAh), vilket ger dig oerhört många timmars trådlös gaming på en enda laddning.',
      'Båda analogspakarna har bytts ut mot banbrytande K-Silver TMR-joysticks (Tunneling Magnetoresistive). TMR är marknadens mest avancerade sensorteknik och läser av spakrörelser kontaktlöst via magnetfält istället för fysiska kolbanor. Den är hårdvarukalibrerad i testbänk till fantastiska 4.6% (vänster) och 4.0% (höger) felmarginal – 100% säkrad mot framtida stick drift!'
    ],
    features: [
      'Splitternya elektromagnetiska TMR-joysticks installerade via mikrolödning',
      'Helt immun mot framtida stick drift och mekaniskt slitage',
      'Hårdvarukalibrerad till imponerande 4.6% / 4.0% felmarginal',
      'Anpassad USB-C laddningsport (ersätter gamla Micro-USB)',
      'Nytt 2500mAh Li-ion högkapacitetsbatteri (över 2.5x originalkapacitet)',
      'Full funktionalitet: Touchpad, gyro, 3.5mm ljuduttag, ljusramp och vibration',
      'Kompatibel med PlayStation 4, PC, Mac, iOS och Android',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Plattform', value: 'PlayStation 4, PC (Steam/Windows), Mac, iOS, Android' },
      { label: 'Sensor-teknik', value: 'K-Silver TMR (Tunneling Magnetoresistive)' },
      { label: 'Modell', value: 'Sony DualShock 4 V2 (#208)' },
      { label: 'Färg', value: 'Wave Blue (Blå / Svart)' },
      { label: 'Laddningsport', value: 'USB-C (custom modifikation)' },
      { label: 'Batterikapacitet', value: '2500mAh Li-ion (nytt högkapacitetsbatteri)' },
      { label: 'Kalibrering', value: '4.6% vänster / 4.0% höger felmarginal' },
      { label: 'Anslutning', value: 'Bluetooth & USB-C' },
      { label: 'Headsetuttag', value: '3.5 mm stereojack' },
      { label: 'Skick', value: 'Mycket fint skick / Custom-modifierad' }
    ],
    images: [
      '/img/products/208/20261016_193734.jpg',
      '/img/products/208/20261016_193742.jpg',
      '/img/products/208/20261016_193706.jpg',
      '/img/products/208/20261016_193522.jpg',
      '/img/products/208/20261016_180222.jpg',
      '/img/products/208/Screenshot 2026-10-16 194012.png'
    ],
    i18n: {
      en: {
        title: 'Sony PlayStation 4 DualShock 4 – Wave Blue – TMR, USB-C & 2500mAh (#208)',
        badge: '🧲 TMR & USB-C Mod',
        condition: 'Professionally rebuilt & TMR upgraded',
        warranty: '6 months full functional warranty from mkFix',
        shortDescription: 'Custom-built Sony PlayStation 4 DualShock 4 in Wave Blue (#208). Upgraded with electromagnetic TMR joysticks (4.6% / 4.0% error), modern USB-C charging port, and a new 2500mAh high-capacity battery!',
        description: [
          'A unique and heavily upgraded Sony PlayStation 4 DualShock 4 in Wave Blue (#208 in our inventory), custom-built and refined in our Malmö workshop.',
          'The fragile Micro-USB port has been replaced with a modern USB-C charging port so you can use the same cable as your phone, laptop, or PS5.',
          'To maximize playtime, the original battery was replaced with a brand-new 2500mAh Li-ion battery (more than double Sony’s original 800–1000mAh capacity).',
          'Both analog sticks have been upgraded to K-Silver TMR joysticks and bench-calibrated to an impressive 4.6% (left) and 4.0% (right) error rate — completely immune to future stick drift.'
        ],
        features: [
          'Brand-new electromagnetic TMR joysticks installed via micro-soldering',
          'Completely immune to stick drift and mechanical wear',
          'Hardware calibrated to 4.6% / 4.0% error rate',
          'Custom USB-C charging port (replaces Micro-USB)',
          'New 2500mAh Li-ion high-capacity battery (over 2.5x original capacity)',
          'Full functionality: touchpad, gyro, 3.5mm audio jack, light bar, and rumble',
          'Compatible with PlayStation 4, PC, Mac, iOS, and Android',
          '6 months full functional warranty from mkFix'
        ],
        specs: [
          { label: 'Platform', value: 'PlayStation 4, PC (Steam/Windows), Mac, iOS, Android' },
          { label: 'Sensor Technology', value: 'K-Silver TMR (Tunneling Magnetoresistive)' },
          { label: 'Model', value: 'Sony DualShock 4 V2 (#208)' },
          { label: 'Color', value: 'Wave Blue (Blue / Black)' },
          { label: 'Charging Port', value: 'USB-C (custom modification)' },
          { label: 'Battery Capacity', value: '2500mAh Li-ion (new high-capacity battery)' },
          { label: 'Calibration', value: '4.6% left / 4.0% right error rate' },
          { label: 'Connectivity', value: 'Bluetooth & USB-C' },
          { label: 'Headset Jack', value: '3.5 mm stereo jack' },
          { label: 'Condition', value: 'Excellent condition / Custom modified' }
        ]
      }
    }
  },

  // --- 125: PS4 DualShock 4 Jet Black – TMR + USB-C + 2500mAh #125 ---
  {
    slug: 'ps4-dualshock-4-jet-black-tmr-usbc-125',
    title: 'Sony PlayStation 4 DualShock 4 – Jet Black – TMR, USB-C & 2500mAh (#125)',
    price: 899,
    category: 'kontroller',
    status: 'in_stock',
    badge: '🧲 TMR & USB-C Mod',
    condition: 'Professionellt ombyggd & TMR-uppgraderad',
    warranty: '6 månaders full funktionsgaranti från mkFix',
    shortDescription: 'Specialbyggd Sony PlayStation 4 DualShock 4 i klassisk Jet Black (#125). Uppgraderad med elektromagnetiska TMR-joysticks (12.1% / 10.4% felmarginal), modern USB-C laddningsport samt ett nytt 2500mAh högkapacitetsbatteri!',
    description: [
      'En helrenoverad och maximalt uppgraderad Sony PlayStation 4 DualShock 4 i klassiskt Jet Black-utförande (inventarienummer #125), skräddarsydd och förädlad i vår verkstad i Malmö.',
      'Kontrollen har fått den gamla slitkänsliga Micro-USB-porten utbytt mot en modern USB-C-laddningsport. Nu slipper du krångla med förlegade sladdar och kan ladda kontrollen med samma moderna USB-C-kabel som du använder till mobilen, datorn eller PS5.',
      'För att maximera speltiden har originalbatteriet ersatts av ett splitternytt högkapacitetsbatteri på hela 2500mAh (LIP1522). Det är mer än dubbelt så stor kapacitet jämfört med Sonys originalbatteri (som oftast ligger på 800–1000mAh), vilket ger dig oerhört många timmars trådlös gaming på en enda laddning.',
      'Båda analogspakarna har bytts ut mot banbrytande K-Silver TMR-joysticks (Tunneling Magnetoresistive). TMR är marknadens mest avancerade sensorteknik och läser av spakrörelser kontaktlöst via magnetfält istället för fysiska kolbanor. Den är hårdvarukalibrerad i testbänk till 12.1% (vänster) och 10.4% (höger) felmarginal med perfekt centrering – 100% säkrad mot framtida stick drift!'
    ],
    features: [
      'Splitternya elektromagnetiska TMR-joysticks installerade via mikrolödning',
      'Helt immun mot framtida stick drift och mekaniskt slitage',
      'Hårdvarukalibrerad till 12.1% / 10.4% felmarginal (se kalibreringsbild)',
      'Anpassad USB-C laddningsport (ersätter gamla Micro-USB)',
      'Nytt 2500mAh Li-ion högkapacitetsbatteri (över 2.5x originalkapacitet)',
      'Full funktionalitet: Touchpad, gyro, 3.5mm ljuduttag, ljusramp och vibration',
      'Kompatibel med PlayStation 4, PC, Mac, iOS och Android',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Plattform', value: 'PlayStation 4, PC (Steam/Windows), Mac, iOS, Android' },
      { label: 'Sensor-teknik', value: 'K-Silver TMR (Tunneling Magnetoresistive)' },
      { label: 'Modell', value: 'Sony DualShock 4 CUH-ZCT1E (#125)' },
      { label: 'Färg', value: 'Jet Black (Klassisk Svart)' },
      { label: 'Laddningsport', value: 'USB-C (custom modifikation)' },
      { label: 'Batterikapacitet', value: '2500mAh Li-ion (nytt högkapacitetsbatteri)' },
      { label: 'Kalibrering', value: '12.1% vänster / 10.4% höger felmarginal' },
      { label: 'Anslutning', value: 'Bluetooth & USB-C' },
      { label: 'Headsetuttag', value: '3.5 mm stereojack' },
      { label: 'Skick', value: 'Toppskick / Custom-modifierad' }
    ],
    images: [
      '/img/products/125/PXL_20261112_185747517.MP.jpg',
      '/img/products/125/PXL_20261112_185802365.jpg',
      '/img/products/125/PXL_20261112_183954287.jpg',
      '/img/products/125/PXL_20261112_183454206.jpg',
      '/img/products/125/Screenshot 2026-11-12 195722.png',
      '/img/products/125/PXL_20261112_185753348.MP.jpg',
      '/img/products/125/PXL_20261112_185809154.MP.jpg'
    ],
    i18n: {
      en: {
        title: 'Sony PlayStation 4 DualShock 4 – Jet Black – TMR, USB-C & 2500mAh (#125)',
        badge: '🧲 TMR & USB-C Mod',
        condition: 'Professionally rebuilt & TMR upgraded',
        warranty: '6 months full warranty from mkFix',
        shortDescription: 'Custom-built Sony PlayStation 4 DualShock 4 in classic Jet Black (#125). Upgraded with electromagnetic TMR joysticks (12.1% / 10.4% error rate), modern USB-C charging port, and a new 2500mAh high-capacity battery!',
        description: [
          'A fully restored and heavily upgraded Sony PlayStation 4 DualShock 4 in classic Jet Black (inventory item #125), custom-tailored in our Malmö workshop.',
          'The fragile Micro-USB port has been replaced with a modern USB-C charging port, allowing you to charge the controller with the same USB-C cable as your smartphone or PS5.',
          'To drastically extend battery life, the original battery has been replaced with a brand new 2500mAh Li-ion battery (over 2.5x original Sony battery capacity).',
          'Both analog sticks have been upgraded to revolutionary K-Silver TMR joysticks, hardware-calibrated to 12.1% (left) and 10.4% (right) error rate — completely immune to stick drift.'
        ],
        features: [
          'Brand new electromagnetic TMR joysticks installed via micro-soldering',
          'Completely immune to stick drift and mechanical wear',
          'Hardware-calibrated to 12.1% / 10.4% error rate (see calibration screenshot)',
          'Custom USB-C charging port (replaces Micro-USB)',
          'New 2500mAh Li-ion high-capacity battery (over 2.5x original capacity)',
          'Full functionality: Touchpad, gyro, 3.5mm audio jack, lightbar, and vibration',
          'Compatible with PlayStation 4, PC, Mac, iOS, and Android',
          '6 months full warranty from mkFix'
        ],
        specs: [
          { label: 'Platform', value: 'PlayStation 4, PC (Steam/Windows), Mac, iOS, Android' },
          { label: 'Sensor Tech', value: 'K-Silver TMR (Tunneling Magnetoresistive)' },
          { label: 'Model', value: 'Sony DualShock 4 CUH-ZCT1E (#125)' },
          { label: 'Color', value: 'Jet Black' },
          { label: 'Charging Port', value: 'USB-C (custom mod)' },
          { label: 'Battery Capacity', value: '2500mAh Li-ion (new high capacity)' },
          { label: 'Calibration', value: '12.1% left / 10.4% right error rate' },
          { label: 'Connection', value: 'Bluetooth & USB-C' },
          { label: 'Headset Jack', value: '3.5 mm stereo audio jack' },
          { label: 'Condition', value: 'Top condition / Custom modified' },
          { label: 'Warranty', value: '6 months from mkFix' }
        ]
      }
    }
  },
  // {
  //   slug: 'xbox-360-wireless-green-HE-229',
  //   title: 'Xbox 360 Trådlös Handkontroll – Genomskinlig Grön – Hall Effect (#229)',
  //   price: 699,
  //   category: 'kontroller',
  //   status: 'in_stock',
  //   badge: '⚡ Retro med Hall Effect',
  //   condition: 'Professionellt renoverad & Hall Effect-uppgraderad, nytt skal',
  //   warranty: '6 månaders full funktionsgaranti från mkFix',
  //   shortDescription: 'Äkta retrokänsla med modern precision! Klassisk trådlös Xbox 360-kontroll (#229) helrenoverad och uppgraderad med Hall Effect-spakar samt nytt genomskinligt grönt skal. Perfekt cirkuläritet och noll stick drift.',
  //   description: [
  //     'Ge ditt Xbox 360-spelande nytt liv med en äkta originalkontroll som presterar bättre än när den rullade av fabriksbandet! Denna kontroll (#229) har fått båda sina analogspakar utbytta mot moderna Hall Effect-sensorer samt fått ett nytt, genomskinligt skal.',
  //     'Hall Effect-tekniken använder magnetfält istället för kolbanor vilket eliminerar slitage och ger överlägsen precision i klassiker som Halo 3, Gears of War och Forza Motorsport.',
  //     'Knappmembran har inspekterats och spakarna är hårdvarukalibrerade till enastående precision i testbänk.'
  //   ],
  //   features: [
  //     'Dubbla Hall Effect magnetiska sensorer installerade',
  //     'Genomskinligt, grönt skal',
  //     'Inspektion av kretskort',
  //     'Perfekt taktil känsla i knappar, triggers och d-pad',
  //     'Kompatibel med alla Xbox 360-modeller och PC (via trådlös adapter)',
  //     '6 månaders full funktionsgaranti från mkFix'
  //   ],
  //   specs: [
  //     { label: 'Plattform', value: 'Xbox 360, PC (kräver trådlös USB-adapter)' },
  //     { label: 'Sensor-teknik', value: 'Hall Effect' },
  //     { label: 'Modell', value: 'Microsoft Xbox 360 Wireless (#229)' },
  //     { label: 'Färg', value: 'Genomskinlig grön' },
  //     { label: 'Skick', value: 'Renoverad originalkontroll / Hall Effect-uppgraderad ' }
  //   ],
  //   images: [
  //     '/img/products/229/PXL_20261104_180437253.jpg',
  //     '/img/products/229/PXL_20261104_180456662.jpg',
  //     '/img/products/229/PXL_20261104_180440993.jpg',
  //     '/img/products/229/PXL_20261104_180445226.jpg',
  //     '/img/products/229/PXL_20261104_180450885.jpg',
  //   ],
  //   i18n: {
  //     en: {
  //       title: 'Xbox 360 Wireless Controller – Translucent Green – Hall Effect (#229)',
  //       badge: '⚡ Retro with Hall Effect',
  //       condition: 'Professionally refurbished & Hall Effect upgraded, new translucent shell',
  //       warranty: '6 months full warranty from mkFix',
  //       shortDescription: 'Authentic retro feel with modern precision! Classic wireless Xbox 360 controller (#229) fully overhauled and upgraded with Hall Effect magnetic sticks plus a brand-new translucent green shell. Zero stick drift.',
  //       description: [
  //         'Revitalize your Xbox 360 gaming with an authentic original controller that looks and plays better than factory new! This unit (#229) has had both analog sticks replaced with modern Hall Effect sensors and has been fitted with a new translucent green shell.',
  //         'Hall Effect sensors read stick positions contactless via magnetic fields instead of physical carbon tracks, eliminating mechanical wear and delivering unmatched precision for classics like Halo 3, Gears of War, and Forza Motorsport.',
  //         'Button membranes and PCB traces have been thoroughly inspected and calibrated on our hardware test bench.'
  //       ],
  //       features: [
  //         'Dual Hall Effect magnetic stick sensors installed',
  //         'Fresh translucent emerald green shell',
  //         'Complete PCB and power circuit inspection',
  //         'Crisp tactile feel on all buttons, triggers, and D-pad',
  //         'Compatible with all Xbox 360 models and PC (via wireless adapter)',
  //         '6 months full warranty from mkFix'
  //       ],
  //       specs: [
  //         { label: 'Platform', value: 'Xbox 360, PC (requires wireless USB adapter)' },
  //         { label: 'Sensor Tech', value: 'Hall Effect (Magnetic)' },
  //         { label: 'Model', value: 'Microsoft Xbox 360 Wireless (#229)' },
  //         { label: 'Color', value: 'Translucent Emerald Green' },
  //         { label: 'Condition', value: 'Refurbished original / Hall Effect upgraded' },
  //         { label: 'Warranty', value: '6 months from mkFix' }
  //       ]
  //     }
  //   }
  // },

  /**RESERVDELAR VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV */
  // --- Reservdel 1: K-Silver PS5 TMR Joysticks (2-pack) ---
  {
    slug: 'k-silver-ps5-tmr-joysticks',
    title: 'K-Silver TMR Joysticks för PlayStation 5 DualSense (2-pack)',
    price: 120,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🧲 TMR Elektromagnetisk',
    condition: 'Fabriksnya komponenter (OEM-kvalitet)',
    warranty: 'Funktionsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) original K-Silver TMR elektromagnetiska analoga joysticks för PS5 DualSense. Den bästa och mest permanenta lösningen mot stick drift.',
    description: [
      'Splitternya K-Silver TMR-joysticks (Tunneling Magnetoresistive) för PlayStation 5 DualSense-kontroller. TMR-tekniken använder magnetiska fält istället för fysiska kolbanor, vilket gör spakarna helt immuna mot mekaniskt slitage och stick drift.',
      'TMR är den senaste generationens magnetiska sensorteknik som ger snabbare sampling, lägre strömförbrukning och ännu bättre cirkularitet än konventionella Hall Effect-sensorer.',
      'Passar samtliga DualSense-moderkortsrevisioner (BDM-010, BDM-020, BDM-030, BDM-040 och BDM-050). Kräver avlödning av gamla spakar, mikrolödning och mjukvarukalibrering. Önskar du hjälp med professionell montering i Malmö-verkstaden? Kontakta oss!'
    ],
    features: [
      '2 st (1 par) äkta K-Silver TMR-joystickmoduler',
      'Permanent lösning mot mekanisk stick drift och slitage',
      'Optimerad motståndskurva för DualSense',
      'Behåller originalets följsamma och taktila spakkänsla',
      'Kompatibel med alla DualSense BDM-revisioner',
      'Kan monteras av mkFix i Malmö om du inte vill löda själv'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Sensorteknik', value: 'TMR (Tunneling Magnetoresistive)' },
      { label: 'Varumärke', value: 'K-Silver' },
      { label: 'Kompatibilitet', value: 'PS5 DualSense (BDM-010, 020, 030, 040, 050)' },
      { label: 'Installation', value: 'Kräver mikrolödning & kalibrering' }
    ],
    images: [
      '/img/products/parts/K-silver Playstation 5 TMR joysticks/PXL_20261012_161021252.MP.jpg'
    ],
    i18n: {
      en: {
        title: 'K-Silver TMR Joysticks for PlayStation 5 DualSense (2-pack)',
        badge: '🧲 TMR Electromagnetic',
        condition: 'Brand new OEM-grade components',
        warranty: 'Functional warranty from mkFix',
        shortDescription: 'One pair (2 pcs) of genuine K-Silver TMR electromagnetic analog joysticks for PS5 DualSense. The permanent and ultimate cure for stick drift.',
        description: [
          'Brand new K-Silver TMR (Tunneling Magnetoresistive) joysticks for PlayStation 5 DualSense controllers. TMR technology measures movements via magnetic fields rather than physical carbon tracks, rendering them completely immune to mechanical wear and stick drift.',
          'TMR is the latest generation in magnetic sensing, offering higher sampling rates, lower power consumption, and superior circularity compared to traditional Hall Effect sensors.',
          'Fits all DualSense motherboard revisions (BDM-010, BDM-020, BDM-030, BDM-040, and BDM-050). Requires desoldering, micro-soldering, and calibration. Need installation in Malmö? Contact our workshop!'
        ],
        features: [
          '2 pcs (1 pair) genuine K-Silver TMR joystick modules',
          'Permanent solution against mechanical stick drift',
          'Optimized spring tension curve for DualSense',
          'Retains original tactile stick feel and smooth centering',
          'Compatible with all DualSense BDM revisions',
          'Installation service available at mkFix in Malmö'
        ],
        specs: [
          { label: 'Quantity', value: '2 pcs (1 pair)' },
          { label: 'Sensor Tech', value: 'TMR (Tunneling Magnetoresistive)' },
          { label: 'Brand', value: 'K-Silver' },
          { label: 'Compatibility', value: 'PS5 DualSense (BDM-010, 020, 030, 040, 050)' },
          { label: 'Installation', value: 'Requires micro-soldering & calibration' }
        ]
      }
    }
  },

  // --- Reservdel 2: K-Silver PS4 TMR Joysticks (2-pack) ---
  {
    slug: 'k-silver-ps4-tmr-joysticks',
    title: 'K-Silver TMR Joysticks för PlayStation 4 DualShock 4 (2-pack)',
    price: 120,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🧲 TMR Elektromagnetisk',
    condition: 'Fabriksnya komponenter (OEM-kvalitet)',
    warranty: 'Funktionsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) K-Silver TMR elektromagnetiska joysticks för Sony DualShock 4 (PS4). Byt ut slitna analoga spakar och slipp drift för all framtid.',
    description: [
      'Uppgradera din DualShock 4 med marknadens modernaste joystickteknik! K-Silver TMR (Tunneling Magnetoresistive) ersätter de sårbara kolbanorna med beröringsfria magnetiska sensorer.',
      'TMR-tekniken levererar exceptionell precision i mikrorörelser och eliminerar det klassiska problemet där slitna potentiometrar börjar vandra eller rycka.',
      'Passar alla versioner av DualShock 4 (både tidiga V1 och senare V2). Kräver lödning och kalibrering. Vill du ha hjälp med installationen? mkFix monterar och kalibrerar gärna i verkstaden!'
    ],
    features: [
      '2 st (1 par) K-Silver TMR-joysticks för PS4',
      'Helt kontaktlös avläsning utan mekanisk friktion',
      'Fullständigt immun mot stick drift',
      'Passar DualShock 4 V1 (JDM-001 till JDM-030) och V2 (JDM-040 till JDM-055)',
      'Perfekt centreringsrespons och distinkt klickknapp (L3/R3)'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Sensorteknik', value: 'TMR (Tunneling Magnetoresistive)' },
      { label: 'Varumärke', value: 'K-Silver' },
      { label: 'Kompatibilitet', value: 'Sony DualShock 4 (V1 & V2)' },
      { label: 'Installation', value: 'Kräver mikrolödning & kalibrering' }
    ],
    images: [
      '/img/products/parts/K-silver Playstation 4 TMR joysticks/PXL_20261012_161044263.MP.jpg'
    ],
    i18n: {
      en: {
        title: 'K-Silver TMR Joysticks for PlayStation 4 DualShock 4 (2-pack)',
        badge: '🧲 TMR Electromagnetic',
        condition: 'Brand new OEM-grade components',
        warranty: 'Functional warranty from mkFix',
        shortDescription: 'One pair (2 pcs) of K-Silver TMR electromagnetic joysticks for Sony DualShock 4 (PS4). Replace worn analog sticks and eliminate drift forever.',
        description: [
          'Upgrade your DualShock 4 with the most modern stick technology available! K-Silver TMR (Tunneling Magnetoresistive) replaces fragile carbon potentiometers with frictionless magnetic sensors.',
          'Delivers exceptional micro-movement accuracy and eliminates jitter, unresponsiveness, or ghost drift.',
          'Compatible with all revisions of DualShock 4 (V1 and V2). Requires soldering and calibration.'
        ],
        features: [
          '2 pcs (1 pair) K-Silver TMR joysticks for PS4',
          'Contactless magnetic sensing without mechanical friction',
          'Fully immune to stick drift',
          'Fits DualShock 4 V1 and V2 boards',
          'Firm centering response and crisp L3/R3 clicks'
        ],
        specs: [
          { label: 'Quantity', value: '2 pcs (1 pair)' },
          { label: 'Sensor Tech', value: 'TMR (Tunneling Magnetoresistive)' },
          { label: 'Brand', value: 'K-Silver' },
          { label: 'Compatibility', value: 'Sony DualShock 4 (V1 & V2)' },
          { label: 'Installation', value: 'Requires micro-soldering & calibration' }
        ]
      }
    }
  },

  // --- Reservdel 3: K-Silver Xbox Series & Xbox One TMR Joysticks (2-pack) ---
  {
    slug: 'k-silver-xbox-tmr-joysticks',
    title: 'K-Silver TMR Joysticks för Xbox Series X/S & Xbox One (2-pack)',
    price: 120,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🧲 TMR Elektromagnetisk',
    condition: 'Fabriksnya komponenter (OEM-kvalitet)',
    warranty: 'Funktionsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) K-Silver TMR elektromagnetiska analoga joysticks för Xbox Series X/S och Xbox One kontroller. Gör din handkontroll helt fri från spakdrift.',
    description: [
      'Original K-Silver TMR elektromagnetiska joysticks anpassade för Microsoft Xbox Series X/S och Xbox One trådlösa handkontroller. Sluta bekymra dig för stick drift en gång för alla.',
      'TMR-tekniken mäter magnetiska motståndsförändringar istället för att skrapa mekaniska kolbanor. Resultatet är extrem livslängd, hög precision och minimal dödzon.',
      'Kompatibel med Xbox One (Model 1537, 1697, 1708) samt Xbox Series X/S (Model 1914). Kräver mikrolödning. Finns även som färdig monteringstjänst hos oss på mkFix i Malmö.'
    ],
    features: [
      '2 st (1 par) K-Silver TMR-joystickmoduler',
      'Speciellt anpassade för Xbox-kretskort och resistansvärden',
      'Eliminerar stick drift permanent',
      'Optimal centreringsrespons och hållbar klickbrytare',
      'Kompatibel med Xbox Series och Xbox One handkontroller'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Sensorteknik', value: 'TMR (Tunneling Magnetoresistive)' },
      { label: 'Varumärke', value: 'K-Silver' },
      { label: 'Kompatibilitet', value: 'Xbox Series X/S (1914), Xbox One (1537, 1697, 1708)' },
      { label: 'Installation', value: 'Kräver mikrolödning & kalibrering' }
    ],
    images: [
      '/img/products/parts/K-silver Xbox One or series TMR joystick/PXL_20261012_161108685.MP.jpg'
    ],
    i18n: {
      en: {
        title: 'K-Silver TMR Joysticks for Xbox Series X/S & Xbox One (2-pack)',
        badge: '🧲 TMR Electromagnetic',
        condition: 'Brand new OEM-grade components',
        warranty: 'Functional warranty from mkFix',
        shortDescription: 'One pair (2 pcs) of K-Silver TMR electromagnetic analog joysticks for Xbox Series X/S and Xbox One controllers. Free your controller from stick drift forever.',
        description: [
          'Genuine K-Silver TMR electromagnetic joysticks tailored for Microsoft Xbox Series X/S and Xbox One wireless controllers. Say goodbye to stick drift once and for all.',
          'TMR technology measures magnetic resistance changes instead of wearing down physical carbon tracks. The result is incredible longevity, high precision, and minimal dead zones.',
          'Compatible with Xbox One (Model 1537, 1697, 1708) and Xbox Series X/S (Model 1914). Requires micro-soldering.'
        ],
        features: [
          '2 pcs (1 pair) K-Silver TMR joystick modules',
          'Specially calibrated for Xbox PCB resistance values',
          'Permanently cures stick drift',
          'Tight centering response and durable click switch',
          'Compatible with Xbox Series and Xbox One controllers'
        ],
        specs: [
          { label: 'Quantity', value: '2 pcs (1 pair)' },
          { label: 'Sensor Tech', value: 'TMR (Tunneling Magnetoresistive)' },
          { label: 'Brand', value: 'K-Silver' },
          { label: 'Compatibility', value: 'Xbox Series X/S (1914), Xbox One (1537, 1697, 1708)' },
          { label: 'Installation', value: 'Requires micro-soldering & calibration' }
        ]
      }
    }
  },

  // --- Reservdel 4: K-Silver TMR Joystick för Nintendo Switch Joy-Con & Lite ---
  {
    slug: 'k-silver-nintendo-switch-joycon-tmr',
    title: 'K-Silver TMR Joystick Modul för Nintendo Switch Joy-Con & Lite',
    price: 80,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🧲 TMR Elektromagnetisk',
    condition: 'Fabriksny komponent',
    warranty: 'Funktionsgaranti från mkFix',
    shortDescription: 'Elektromagnetisk K-Silver TMR joystick-modul för Nintendo Switch Joy-Con och Switch Lite. Helt lödfri installation – den ultimata kuren mot Joy-Con drift!',
    description: [
      'Den permanenta lösningen på Nintendos mest ökända problem: Joy-Con stick drift! K-Silver TMR joystickmodul för Nintendo Switch ersätter de ömtåliga originalspakarna med beröringsfri magnetisk TMR-teknik.',
      'Eftersom avläsningen sker magnetiskt utan fysisk nötning kommer spaken aldrig att börja drifta. Den ger dessutom samma mjuka rörelse, perfekta klick och exakta styrning som originalet.',
      'Ingen lödning krävs! Modulen ansluts med flatkabel (ribbon cable) och skruvas fast på plats. Kalibreras enkelt via Nintendos inbyggda systeminställningar. Passar både vänster och höger Joy-Con samt Nintendo Switch Lite.'
    ],
    features: [
      '1 st K-Silver TMR joystickmodul med flatkabel och svart gummihatt',
      'Elektromagnetisk TMR-sensor – 100% fri från Joy-Con drift',
      'Lödfri installation (plug-and-play via flexkabel)',
      'Passar vänster och höger Joy-Con samt Switch Lite',
      'Enkel kalibrering direkt i konsolens inställningsmeny'
    ],
    specs: [
      { label: 'Typ', value: 'Komplett joystickmodul med spakhatt & flatkabel' },
      { label: 'Sensorteknik', value: 'TMR (Tunneling Magnetoresistive)' },
      { label: 'Varumärke', value: 'K-Silver' },
      { label: 'Kompatibilitet', value: 'Nintendo Switch Joy-Con (L/R), Nintendo Switch Lite' },
      { label: 'Installation', value: 'Lödfri (tri-wing & stjärnmejsel behövs)' }
    ],
    images: [
      '/img/products/parts/Nintendo switch k-silver TMR joycons/PXL_20261012_161639434.MP.jpg',
      '/img/products/parts/Nintendo switch k-silver TMR joycons/PXL_20261012_161645605.MP.jpg'
    ],
    i18n: {
      en: {
        title: 'K-Silver TMR Joystick Module for Nintendo Switch Joy-Con & Lite',
        badge: '🧲 TMR Electromagnetic',
        condition: 'Brand new component',
        warranty: 'Functional warranty from mkFix',
        shortDescription: 'Electromagnetic K-Silver TMR joystick module for Nintendo Switch Joy-Con and Switch Lite. Completely solderless installation – the ultimate fix for Joy-Con drift!',
        description: [
          'The permanent solution to Nintendo’s most infamous flaw: Joy-Con stick drift! The K-Silver TMR joystick module for Nintendo Switch replaces fragile stock sticks with contactless magnetic TMR technology.',
          'Because sensing is purely magnetic with zero physical friction, the stick will never drift. It maintains the same soft movement, tactile click, and exact responsiveness as OEM.',
          'No soldering required! Connects via ribbon cable and screws directly into place. Calibrated easily in the Nintendo Switch system settings.'
        ],
        features: [
          '1 pc K-Silver TMR joystick module with ribbon cable & black rubber cap',
          'Electromagnetic TMR sensor – 100% immune to Joy-Con drift',
          'Solderless installation (plug-and-play ribbon connector)',
          'Fits left and right Joy-Con as well as Switch Lite',
          'Easy calibration directly in console settings menu'
        ],
        specs: [
          { label: 'Type', value: 'Complete joystick module with cap & ribbon cable' },
          { label: 'Sensor Tech', value: 'TMR (Tunneling Magnetoresistive)' },
          { label: 'Brand', value: 'K-Silver' },
          { label: 'Compatibility', value: 'Nintendo Switch Joy-Con (L/R), Switch Lite' },
          { label: 'Installation', value: 'Solderless (tri-wing & phillips screwdrivers required)' }
        ]
      }
    }
  },

  // --- Reservdel 5: Analoga Joysticks för PlayStation 1, PS2 & Xbox Original (2-pack) ---
  {
    slug: 'retro-joysticks-ps1-ps2-xbox-original',
    title: 'Analoga Joysticks för PlayStation 1, PS2 & Xbox Original (2-pack)',
    price: 99,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '⚡ Retro Reservdel',
    condition: 'Fabriksnya komponenter',
    warranty: 'Funktionsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) högkvalitativa analoga potentiometerspakar för klassiska retrokontroller: Sony PS1 DualShock, PS2 DualShock 2 och Microsoft Xbox Original.',
    description: [
      'Rädda dina klassiska retrokontroller! Med tiden blir analoga spakar på PS1, PS2 och första generationens Xbox slappa, glappa eller drabbas av oregelbunden signalrespons.',
      'Dessa fabriksnya analoga joystickmekanismer har korrekta motståndsvärden och spänstiga returfjädrar som återställer kontrollernas respons till precis som de kändes när de packades upp ur kartongen på 90- och 00-talet.',
      'Perfekt passform för genomhålslödning på kretskortet. Passar Sony PlayStation 1 DualShock, PlayStation 2 DualShock 2 samt original Microsoft Xbox (både Duke och Controller S).'
    ],
    features: [
      '2 st (1 par) analoga joystickmekanismer för retrokontroller',
      'Högkvalitativa potentiometrar med korrekt resistans och kurva',
      'Kraftig centreringsfjäder som eliminerar glapp och dödzoner',
      'Taktil och distinkt L3/R3-klickfunktion',
      'Passar PS1 DualShock, PS2 DualShock 2 och Xbox Original'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Typ', value: 'Analog potentiometerspak' },
      { label: 'Kompatibilitet', value: 'Sony PS1 DualShock, PS2 DualShock 2, Xbox Original (Duke / S)' },
      { label: 'Installation', value: 'Kräver lödning (genomhålslödning)' }
    ],
    images: [
      '/img/products/parts/Playstation 1 playstation 2 and xbox original joysticks/PXL_20261012_161545078.MP.jpg'
    ]
  },

  // --- Reservdel 6: Thumbsticks / Spakhattar för PlayStation 1, PS2 & PS3 – Mörkgrå (2-pack) ---
  {
    slug: 'thumbcaps-ps1-ps2',
    title: 'Thumbsticks / Spakhattar för PlayStation 1, PS2 & PS3 – Mörkgrå (2-pack)',
    price: 39,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🕹️ Spakhattar Retro',
    condition: 'Fabriksnya komponenter',
    warranty: 'Passformsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) klassiska mörkgrå spakhattar för Sony PlayStation 1, PS2 och PS3 DualShock-kontroller. Klassisk konvex rundad kupol med knottrigt grepp.',
    description: [
      'Har gummit på dina gamla PS1-, PS2- eller PS3-spakar blivit klibbigt, sprucket eller nedslitet efter åratal av intensivt spelande? Dessa fabriksnya spakhattar ger kontrollen ett rejält lyft.',
      'Tillverkade med originalmått och den klassiska konvexa (utåtbuktande) formen med knottrig texturyta som kännetecknar Sonys ikoniska retrokontroller.',
      'Enkla att byta: öppna kontrollens hölje och tryck fast de nya spakhattarna direkt på joystickaxlarna. Ingen lödning behövs.',
      'Vill du hellre att vi utför bytet åt dig? Vi erbjuder professionellt thumbcap-byte i Malmö eller via PostNord för endast 99 kr inklusive nya spakhattar!'
    ],
    features: [
      '2 st (1 par) spakhattar i klassisk mörkgrå retrolansering',
      'Autentisk konvex formfaktor med halkfri knottrad yta',
      'Exakt OEM-fattning för standard joystickaxlar',
      'Passar PlayStation 1 DualShock, PS2 DualShock 2 och PS3 DualShock 3',
      'Enkel montering utan lödning',
      'Monteringstjänst tillgänglig: Vi byter dem åt dig i vår Malmö-verkstad för endast 99 kr!'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Färg', value: 'Mörkgrå / Koksgrå (Original-look)' },
      { label: 'Profil', value: 'Konvex kupol med texturerat grepp' },
      { label: 'Kompatibilitet', value: 'Sony PS1 DualShock, Sony PS2 DualShock 2, Sony PS3 DualShock 3' },
      { label: 'Installation', value: 'Tryckmontering på spakaxel (eller byte hos oss för 99 kr)' }
    ],
    images: [
      '/img/products/parts/Playstation 1 playstation 2 thumbcaps/PXL_20261012_161605160.MP.jpg'
    ]
  },

  // --- Reservdel 7: Thumbsticks / Spakhattar för PlayStation 4 DualShock 4 – Svart (2-pack) ---
  {
    slug: 'thumbcaps-ps4-dualshock-4',
    title: 'Thumbsticks / Spakhattar för PlayStation 4 DualShock 4 – Svart (2-pack)',
    price: 39,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🕹️ Spakhattar PS4',
    condition: 'Fabriksnya komponenter',
    warranty: 'Passformsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) svarta spakhattar för Sony PlayStation 4 DualShock 4. Skålad mitt med mönstrad greppkant i slitstark gummiblandning.',
    description: [
      'Ett mycket vanligt problem på PS4 DualShock 4 är att originalgummit på spakarna slits sönder, spricker eller fläks av vid tummarna. Här är den perfekta och prisvärda ersättningen.',
      'Dessa spakhattar har Sonys karakteristiska konkava (skålade) centrum med en förhöjd greppkant runt om, vilket ger suveränt fäste och precision i alla typer av spel.',
      'Passar alla modeller av DualShock 4 (både tidiga V1 och senare V2). Trycks smidigt på plats på joystickaxeln.'
    ],
    features: [
      '2 st (1 par) svarta spakhattar för PS4 DualShock 4',
      'Slitstark gummiblandning med högt grepp och lång livslängd',
      'Klassisk konkav design med markerad greppkant',
      'OEM-precision på infästningen',
      'Passar DualShock 4 V1 & V2',
      'Monteringstjänst i verkstad: Vi byter dina spakhattar för 99 kr inkl. delar!'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Färg', value: 'Matt svart' },
      { label: 'Profil', value: 'Konkav med texturerad greppkant' },
      { label: 'Kompatibilitet', value: 'PlayStation 4 DualShock 4 (alla versioner)' },
      { label: 'Installation', value: 'Push-fit montering på spakaxeln' }
    ],
    images: [
      '/img/products/parts/Playstation 4 thumbcaps/PXL_20261012_161357051.MP.jpg'
    ]
  },

  // --- Reservdel 8: Thumbsticks / Spakhattar för PlayStation 5 DualSense – Svart (2-pack) ---
  {
    slug: 'thumbcaps-ps5-dualsense',
    title: 'Thumbsticks / Spakhattar för PlayStation 5 DualSense – Svart (2-pack)',
    price: 39,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🕹️ Spakhattar PS5',
    condition: 'Fabriksnya komponenter',
    warranty: 'Passformsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) originaldesignade spakhattar för Sony PlayStation 5 DualSense. Perfekt passform, mikrotexturerat grepp och OEM-kvalitet.',
    description: [
      'Fräscha upp din PlayStation 5 DualSense med nya spakhattar! Oavsett om gummit börjat slitas ner, blivit blankt eller om du byter joysticks och vill ha fabriksfräsch känsla är detta det rätta valet.',
      'Formgjutna med exakt samma profil, höjd och micro-texture som Sonys originalhattar för att ge maximal ergonomi och komfort under långa spelsessioner.',
      'Passar samtliga DualSense-kontroller på marknaden (alla BDM-modeller).'
    ],
    features: [
      '2 st (1 par) svarta spakhattar för PS5 DualSense',
      'OEM-profil med mikrotextur för optimalt tumgrepp',
      'Högkvalitativ gummikant som motstår slitage och handsvett',
      'Passar perfekt på K-Silver TMR, Hall Effect och originalspakar',
      'Enkel montering vid renovering eller underhåll',
      'Monteringstjänst i verkstad: Vi byter dina spakhattar för 99 kr inkl. delar!'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Färg', value: 'Svart' },
      { label: 'Profil', value: 'DualSense OEM-profil med texturerad ring' },
      { label: 'Kompatibilitet', value: 'PlayStation 5 DualSense (alla modeller)' },
      { label: 'Installation', value: 'Tryckmontering på spakaxel' }
    ],
    images: [
      '/img/products/parts/Playstation 5 thumbcaps/PXL_20261012_161200488.MP.jpg'
    ]
  },

  // --- Reservdel 9: Hall Effect Magnetiska Joysticks för Xbox 360 (2-pack) ---
  {
    slug: 'xbox-360-hall-effect-joysticks',
    title: 'Hall Effect Magnetiska Joysticks för Xbox 360 (2-pack)',
    price: 99,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🧲 Hall Effect Retro',
    condition: 'Fabriksnya komponenter',
    warranty: 'Funktionsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) moderna Hall Effect magnetiska analoga joysticks för Microsoft Xbox 360 kontroller. Förvandla din favoritkontroll till en driftfri precisionsmaskin.',
    description: [
      'Ge din trogna Xbox 360-kontroll evigt liv med kontaktlösa Hall Effect-sensorer! Traditionella Xbox 360-kontroller använder mekaniska potentiometrar som med åren utvecklar stick drift, dödzoner eller hackig respons.',
      'Hall Effect-tekniken läser av spakarnas position med magneter istället för slitande metallborstar mot kolbanor. Det ger överlägsen precision, exceptionell hållbarhet och silkesmjuk rörelse.',
      'Passar både trådlösa och trådbundna Xbox 360-originalkontroller. Kräver mikrolödning och kalibrering. Vi på mkFix kan självklart också utföra bytet och kalibreringen åt dig i vår Malmö-verkstad!'
    ],
    features: [
      '2 st (1 par) Hall Effect magnetiska joystickmoduler',
      'Eliminerar stick drift helt och hållet på Xbox 360',
      'Garanterar lång livslängd för retro- och speedrun-gaming',
      'Distinkt klick i spakknapparna (LS / RS)',
      'Passar alla officiella Microsoft Xbox 360-kontroller'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Sensorteknik', value: 'Hall Effect (Magnetisk kontaktlös)' },
      { label: 'Kompatibilitet', value: 'Xbox 360 Trådlös & Trådbunden kontroller' },
      { label: 'Installation', value: 'Kräver mikrolödning & kalibrering' }
    ],
    images: [
      '/img/products/parts/Xbox 360 hall effect joysticks/PXL_20261012_161137438.MP.jpg'
    ]
  },

  // --- Reservdel 10: Thumbsticks / Spakhattar för Xbox 360 – Svart (2-pack) ---
  {
    slug: 'thumbcaps-xbox-360-black',
    title: 'Thumbsticks / Spakhattar för Xbox 360 – Svart (2-pack)',
    price: 39,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🕹️ Spakhattar Xbox',
    condition: 'Fabriksnya komponenter',
    warranty: 'Passformsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) svarta spakhattar för Xbox 360 med de klassiska fyra grepprickarna. Perfekt för att fräscha upp slitna eller klibbiga spakar.',
    description: [
      'Klassiska svarta spakhattar för Microsoft Xbox 360 handkontroller. Efter åratal av spelande brukar gummit på 360-spakarna nötas ner tills bara den hårda plasten återstår.',
      'Dessa nya ersättningshattar har den autentiska konkava toppen med fyra taktila grepprickar som ger det karakteristiska och fasta Xbox 360-greppet.',
      'Passar alla officiella Microsoft Xbox 360-kontroller (både svarta, färgade och specialutgåvor). Tryckmonteras direkt på joystickaxlarna.'
    ],
    features: [
      '2 st (1 par) svarta spakhattar för Xbox 360',
      'Klassisk design med de fyra upphöjda grepprickarna',
      'Fräscht grepp och behaglig gummikänsla',
      'Exakt passform på Xbox 360 joystickaxlar',
      'Enkel montering utan lödning',
      'Monteringstjänst i verkstad: Vi byter dina spakhattar för 99 kr inkl. delar!'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Färg', value: 'Svart' },
      { label: 'Design', value: 'Konkav topp med 4 taktila grepprickar' },
      { label: 'Kompatibilitet', value: 'Microsoft Xbox 360 (Trådlös & Trådbunden)' },
      { label: 'Installation', value: 'Tryckmontering på spakaxel' }
    ],
    images: [
      '/img/products/parts/Xbox 360 thumbcaps black/PXL_20261012_161520716.MP.jpg'
    ]
  },

  // --- Reservdel 11: Thumbsticks / Spakhattar för Xbox 360 – Grå (2-pack) ---
  {
    slug: 'thumbcaps-xbox-360-gray',
    title: 'Thumbsticks / Spakhattar för Xbox 360 – Grå (2-pack)',
    price: 39,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🕹️ Spakhattar Xbox',
    condition: 'Fabriksnya komponenter',
    warranty: 'Passformsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) originalgrå spakhattar för vita Xbox 360-handkontroller. Autentisk retrolook med de fyra karakteristiska grepprickarna.',
    description: [
      'Den klassiska vita Xbox 360-kontrollen kom från början med ljusgrå spakhattar. Om dina originalspakar blivit missfärgade, smutsiga eller nedslitna är dessa spakhattar den perfekta restaureringen.',
      'Exakt färgton och formfaktor som matchar originalet från Microsoft, komplett med den konkava skålningen och de fyra distinkta grepprickarna.',
      'Ger din vita eller silverfärgade Xbox 360-kontroll ett helfräscht fabriksnytt utseende och perfekt tumfäste.'
    ],
    features: [
      '2 st (1 par) ljusgrå spakhattar för Xbox 360',
      'Autentisk retrolook anpassad för vita originalkontroller',
      'Klassisk konkav skålning med fyra grepprickar',
      'Slitstark gummibelagd ovansida',
      'Exakt passform på 360-joystickmekanismer',
      'Monteringstjänst i verkstad: Vi byter dina spakhattar för 99 kr inkl. delar!'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Färg', value: 'Ljusgrå (Original Xbox 360 White look)' },
      { label: 'Design', value: 'Konkav topp med 4 taktila grepprickar' },
      { label: 'Kompatibilitet', value: 'Microsoft Xbox 360 (Trådlös & Trådbunden)' },
      { label: 'Installation', value: 'Tryckmontering på spakaxel' }
    ],
    images: [
      '/img/products/parts/xbox 360 thumbcaps gray/PXL_20261012_161620315.MP.jpg'
    ]
  },

  // --- Reservdel 12: Thumbsticks / Spakhattar för Xbox Series X/S & Xbox One – Svart (2-pack) ---
  {
    slug: 'thumbcaps-xbox-series-xbox-one',
    title: 'Thumbsticks / Spakhattar för Xbox Series X/S & Xbox One – Svart (2-pack)',
    price: 39,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🕹️ Spakhattar Xbox',
    condition: 'Fabriksnya komponenter',
    warranty: 'Passformsgaranti från mkFix',
    shortDescription: 'Ett par (2 st) svarta spakhattar med mönstrad ytterkant för Xbox Series X/S och Xbox One kontroller. Maximalt grepp och ergonomisk precision.',
    description: [
      'Originaldesignade spakhattar för moderna Xbox-kontroller. Den räfflade greppkanten runt den skålade toppen ger optimalt fäste även under svettiga och intensiva spelmoment.',
      'Perfekt när originalgummit börjat släppa, slitits ner eller om du vill ge din Xbox One eller Series X/S-kontroll ett nytt liv i samband med joystickbyte.',
      'Kompatibel med alla Xbox One-kontroller (modell 1537, 1697, 1708) samt de senaste Xbox Series X/S-kontrollerna (modell 1914). Trycks enkelt på spakaxeln.'
    ],
    features: [
      '2 st (1 par) svarta spakhattar för Xbox Series & One',
      'Ergonomisk skålad mitt med diamantmönstrad greppkant',
      'OEM-kvalitet och slittålig gummiblandning',
      'Passar både Xbox One och Xbox Series X/S handkontroller',
      'Lätt att montera utan lödning',
      'Monteringstjänst i verkstad: Vi byter dina spakhattar för 99 kr inkl. delar!'
    ],
    specs: [
      { label: 'Antal', value: '2 st (1 par)' },
      { label: 'Färg', value: 'Svart' },
      { label: 'Design', value: 'Skålad mitt med diamantmönstrad ytterkant' },
      { label: 'Kompatibilitet', value: 'Xbox Series X/S (1914), Xbox One (1537, 1697, 1708)' },
      { label: 'Installation', value: 'Tryckmontering på spakaxel (eller byte hos oss för 99 kr)' }
    ],
    images: [
      '/img/products/parts/Xbox series or xbox one thumbcaps/PXL_20261012_161448704.MP.jpg'
    ]
  },

  // --- Tjänst / Byte 13: Thumbcap-byte för PlayStation (PS1, PS2, PS3, PS4, PS5) ---
  {
    slug: 'thumbcap-byte-playstation',
    title: 'Thumbcap-byte – PlayStation 1, 2, 3, 4 & 5 Handkontroll',
    price: 99,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🛠️ Byte & Montering',
    condition: 'Fabriksnya delar + Professionell montering',
    warranty: 'Passforms- & funktionsgaranti från mkFix',
    shortDescription: 'Slitna, spruckna eller klibbiga spakhattar på din PlayStation-kontroll? Vi byter båda spakhattarna till fabriksnya OEM-thumbcaps i vår Malmö-verkstad eller via PostNord.',
    description: [
      'Är spakarna på din PlayStation-kontroll utslitna, hala eller har gummit börjat lossna och bli klibbigt? Med vårt thumbcap-byte får din favoritkontroll fabriksfräscht grepp och full precision igen.',
      'Vi demonterar din kontroll varsamt i vår Malmö-verkstad, rengör spakaxlarna och monterar ett par splitternya spakhattar av OEM-kvalitet med perfekt passform.',
      'Gäller alla generationer av PlayStation: PS1 DualShock, PS2 DualShock 2, PS3 DualShock 3, PS4 DualShock 4 samt PlayStation 5 DualSense. Lämna in i Malmö eller skicka in via PostNord från hela Sverige!'
    ],
    features: [
      'Komplett byte av båda spakhattarna (vänster & höger analogspak)',
      'Fabriksnya spakhattar i originalkvalitet och OEM-profil ingår',
      'Professionell och skonsam demontering och montering i verkstad',
      'Passar PlayStation 1, PlayStation 2, PlayStation 3, PlayStation 4 och PlayStation 5',
      'Snabb hantering – klart på ca 15–30 minuter vid inlämning i Malmö',
      'Kan även skickas in spårbart via PostNord'
    ],
    specs: [
      { label: 'Tjänst', value: 'Thumbcap-byte / Montering av nya spakhattar' },
      { label: 'Pris', value: '99 kr (inklusive nya spakhattar & arbete)' },
      { label: 'Kompatibilitet', value: 'PS1, PS2, PS3, PS4 & PS5 DualSense' },
      { label: 'Leveranstid', value: 'Ca 15–30 min i Malmö / Samma dag vid post' },
      { label: 'Inlämning', value: 'Verkstad i Malmö eller spårbart via PostNord' }
    ],
    images: [
      '/img/products/parts/Playstation 5 thumbcaps/PXL_20261012_161200488.MP.jpg',
      '/img/products/parts/Playstation 4 thumbcaps/PXL_20261012_161357051.MP.jpg',
      '/img/products/parts/Playstation 1 playstation 2 thumbcaps/PXL_20261012_161605160.MP.jpg'
    ]
  },

  // --- Tjänst / Byte 14: Thumbcap-byte för Xbox (Xbox 360, Xbox One, Xbox Series) ---
  {
    slug: 'thumbcap-byte-xbox',
    title: 'Thumbcap-byte – Xbox 360, Xbox One & Xbox Series Handkontroll',
    price: 99,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '🛠️ Byte & Montering',
    condition: 'Fabriksnya delar + Professionell montering',
    warranty: 'Passforms- & funktionsgaranti från mkFix',
    shortDescription: 'Har gummit eller grepprickarna på din Xbox-kontroll slitits ut? Vi byter ut båda spakhattarna mot fabriksnya thumbcaps för Xbox 360, One eller Series för 99 kr.',
    description: [
      'Slitna analogspakar är ett av de vanligaste problemen på Xbox-kontroller. På Xbox 360 nöts de fyra grepprickarna snabbt ner till hårdplast, och på Xbox One & Series X/S fläks den räfflade ytterringen ofta av.',
      'Vi byter ut båda dina slitna spakhattar mot helt nya OEM-spakhattar i vår Malmö-verkstad så att du återfår det fasta och sköna greppet under intensiva spelsessioner.',
      'Gäller samtliga Xbox-generationer: Microsoft Xbox 360 (svarta eller grå hattar), Xbox One (modell 1537, 1697, 1708) samt Xbox Series X/S (modell 1914). Lämna in på plats i Malmö eller skicka via PostNord!'
    ],
    features: [
      'Komplett byte av båda spakhattarna (vänster & höger analogspak)',
      'Nya fabriksnya spakhattar av OEM-kvalitet ingår i priset',
      'Valmöjlighet: Klassiska svarta eller grå spakhattar för Xbox 360',
      'Texturerade OEM-spakhattar för Xbox One & Xbox Series X/S',
      'Professionell demontering och återmontering utan att skada skalet',
      'Kan kombineras med service, rengöring eller TMR/Hall Effect-uppgradering'
    ],
    specs: [
      { label: 'Tjänst', value: 'Thumbcap-byte / Montering av nya spakhattar' },
      { label: 'Pris', value: '99 kr (inklusive nya spakhattar & arbete)' },
      { label: 'Kompatibilitet', value: 'Xbox 360, Xbox One, Xbox Series X/S' },
      { label: 'Leveranstid', value: 'Ca 15–30 min i Malmö / Samma dag vid post' },
      { label: 'Inlämning', value: 'Verkstad i Malmö eller spårbart via PostNord' }
    ],
    images: [
      '/img/products/parts/Xbox series or xbox one thumbcaps/PXL_20261012_161448704.MP.jpg',
      '/img/products/parts/Xbox 360 thumbcaps black/PXL_20261012_161520716.MP.jpg',
      '/img/products/parts/xbox 360 thumbcaps gray/PXL_20261012_161620315.MP.jpg'
    ]
  },

  // --- Tjänst 15: Service & Rengöring samt Liquid Metal – PlayStation 5 ---
  {
    slug: 'service-rengoring-ps5-liquid-metal',
    title: 'Service & Rengöring samt Liquid Metal – PlayStation 5',
    price: 649,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '⚡ Liquid Metal & Service',
    condition: 'Professionell djuprengöring & Liquid Metal',
    warranty: '6 månaders funktionsgaranti från mkFix',
    shortDescription: 'Låter din PS5 mycket eller varnar för värme? Fullständig invändig djuprengöring av dammfällor och fläkt samt översyn och applicering av Liquid Metal (flytande metall) istället för kylpasta.',
    description: [
      'Börjar din PlayStation 5 låta högre under tunga spelsessioner eller stänger av sig? Med tiden samlar fläktar och dammfällor på sig damm, och den fabriksapplicerade flytande metallen kan oxidera eller utveckla torra fläckar mot APU-processorn.',
      'Hos mkFix i Malmö plockar vi isär hela konsolen metodiskt ner till moderkortet. Vi blåser rent fläkt, chassi och kylflänsar med tryckluft och rengör med isopropanol.',
      'Därefter görs en fullständig översyn och noggrann applicering av Liquid Metal (flytande metall) för maximal värmeöverföring. Lämna in på plats i Malmö eller skicka in via PostNord från hela Sverige!'
    ],
    features: [
      'Fullständig demontering och djuprengöring av dammfällor, fläkt och kylfläns',
      'Översyn, borttagning av oxidering och applicering av Liquid Metal (flytande metall) istället för kylpasta',
      'Sänker arbetstemperaturen och eliminerar höga fläktljud',
      'Förhindrar thermal throttling och överhettningsavstängningar',
      'Snabb hantering – klart inom 24–48 timmar i Malmö eller via PostNord',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Tjänst', value: 'Service & Rengöring samt Liquid Metal' },
      { label: 'Pris', value: '649 kr (inkl. arbete & flytande metall)' },
      { label: 'Plattform', value: 'PlayStation 5 (Standard & Digital, Fat & Slim)' },
      { label: 'Kylmedium', value: 'Liquid Metal (Flytande metall)' },
      { label: 'Leveranstid', value: '24–48 timmar i Malmö / 1–2 vardagar vid post' },
      { label: 'Inlämning', value: 'Verkstad i Malmö eller spårbart via PostNord' }
    ],
    images: [
      '/img/products/parts/Playstation 5 thumbcaps/PXL_20261012_161200488.MP.jpg'
    ]
  },

  // --- Tjänst 16: Service & Rengöring samt Kylarpastabyte – Xbox Series X/S ---
  {
    slug: 'service-rengoring-kylarpastabyte-xbox-series',
    title: 'Service & Rengöring samt Kylarpastabyte – Xbox Series X/S',
    price: 649,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '⚡ Tyst & Sval Konsol',
    condition: 'Professionell djuprengöring & kylarpastabyte',
    warranty: '6 månaders funktionsgaranti från mkFix',
    shortDescription: 'Få en tyst och sval Xbox Series X eller Series S! Vi demonterar konsolen, blåser rent kylflänsen och fläkten samt applicerar färsk premium kylpasta.',
    description: [
      'Xbox Series X och Series S har kraftfulla kylsystem med stora kylflänsar och luftkanaler som drar åt sig damm. Samtidigt torkar fabrikens kylpasta med tiden ut, vilket leder till högre fläktljud och temperaturer.',
      'Vi på mkFix plockar isär konsolen, rengör fläkt, chassi och lameller grundligt samt byter ut den gamla torkade pastan mot ny högpresterande premium-kylpasta.',
      'Konsolen testkörs under belastning så att fläkten återgår till normal tyst drift. Lämna in i Malmö eller skicka via PostNord!'
    ],
    features: [
      'Komplett demontering och djuprengöring av kylfläns, fläkt och luftkanaler',
      'Avlägsning av gammal uttorkad kylpasta och applicering av ny högpresterande premium-kylpasta',
      'Sänker arbetstemperaturen på APU/GPU markant',
      'Garanterar stabil drift utan överhettningsavstängningar',
      'Klart inom 24–48 timmar i Malmö eller spårbart via PostNord',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Tjänst', value: 'Service & Rengöring samt Kylarpastabyte' },
      { label: 'Pris', value: '649 kr (inkl. arbete & kylpasta)' },
      { label: 'Plattform', value: 'Xbox Series X, Xbox Series S' },
      { label: 'Kylmedium', value: 'Premium kylpasta' },
      { label: 'Leveranstid', value: '24–48 timmar i Malmö / 1–2 vardagar vid post' },
      { label: 'Inlämning', value: 'Verkstad i Malmö eller spårbart via PostNord' }
    ],
    images: [
      '/img/products/parts/Xbox series or xbox one thumbcaps/PXL_20261012_161448704.MP.jpg'
    ]
  },

  // --- Tjänst 17: Service & Rengöring samt Kylarpastabyte – PlayStation 4 & Xbox One ---
  {
    slug: 'service-rengoring-kylarpastabyte-ps4-xbox-one',
    title: 'Service & Rengöring samt Kylarpastabyte – PlayStation 4 & Xbox One',
    price: 649,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '⚡ Jetplan-Fix',
    condition: 'Professionell djuprengöring & kylarpastabyte',
    warranty: '6 månaders funktionsgaranti från mkFix',
    shortDescription: 'Låter din PS4 eller Xbox One som ett jetplan? Fullständig invändig djuprengöring av fläkt och kylfläns samt applicering av ny premium-kylpasta för 649 kr.',
    description: [
      'PlayStation 4 och Xbox One är ökända för att samla massiva mängder damm och för att den ursprungliga kylpastan blir stenhård efter några års användning. Detta tvingar fläkten att rusa på maximal hastighet.',
      'Hos mkFix demonterar vi enheten, avlägsnar dammproppar från kylflänsarna med tryckluft och lägger på ny premium-kylpasta.',
      'Resultatet är en konsol som blir lika tyst och driftsäker som när den var ny.'
    ],
    features: [
      'Fullständig isärtagning och rengöring av damm från fläkt och kylfläns',
      'Ny premium kylpasta med hög värmeledningsförmåga applicerad',
      'Eliminerar det klassiska "jetplansljudet" vid tunga spelsessioner',
      'Förhindrar thermal throttling och permanent överhettningsskada',
      'Klart inom 24–48 timmar i Malmö eller spårbart via PostNord',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Tjänst', value: 'Service & Rengöring samt Kylarpastabyte' },
      { label: 'Pris', value: '649 kr (inkl. arbete & kylpasta)' },
      { label: 'Plattform', value: 'PS4, PS4 Slim, PS4 Pro, Xbox One, Xbox One S, Xbox One X' },
      { label: 'Kylmedium', value: 'Premium kylpasta' },
      { label: 'Leveranstid', value: '24–48 timmar i Malmö / 1–2 vardagar vid post' },
      { label: 'Inlämning', value: 'Verkstad i Malmö eller spårbart via PostNord' }
    ],
    images: [
      '/img/products/parts/Playstation 4 thumbcaps/PXL_20261012_161357051.MP.jpg',
      '/img/products/parts/Xbox series or xbox one thumbcaps/PXL_20261012_161448704.MP.jpg'
    ]
  },

  // --- Tjänst 18: Service & Rengöring samt Kylarpastabyte – Xbox 360 ---
  {
    slug: 'service-rengoring-kylarpastabyte-xbox-360',
    title: 'Service & Rengöring samt Kylarpastabyte – Xbox 360',
    price: 499,
    category: 'reservdelar',
    status: 'in_stock',
    badge: '⚡ Förläng Livslängden',
    condition: 'Professionell djuprengöring & kylarpastabyte',
    warranty: '6 månaders funktionsgaranti från mkFix',
    shortDescription: 'Service och rengöring samt kylarpastabyte på din Xbox 360 för endast 499 kr. Skydda din klassiska konsol mot överhettning och hårdvarufel.',
    description: [
      'Xbox 360 är en legendarisk retrokonsol som tyvärr är mycket känslig för hög värme och uttorkad kylpasta. Gammal kylpasta förlorar förmågan att leda bort värme från CPU och GPU, vilket kan leda till permanenta hårdvarufel.',
      'Vi öppnar din Xbox 360 varsamt, rengör fläktkanaler och kylflänsar från åratal av damm och ersätter den gamla pastan med modern kvalitetskylpasta med överlägsen värmeavledning.',
      'Ett perfekt underhåll för alla retroentusiaster som vill bevara sin Xbox 360 i topptrim!'
    ],
    features: [
      'Varsam öppning och total rengöring av damm, fläktar och kylflänsar',
      'Byte av gammal uttorkad kylpasta mot ny färsk premium-kylpasta',
      'Effektivt skydd mot överhettning och värmerelaterade driftstopp',
      'Tystare och stabilare fläktgång',
      'Passar alla Xbox 360-modeller (Xbox 360 Fat med HDMI, Slim och 360 E)',
      '6 månaders full funktionsgaranti från mkFix'
    ],
    specs: [
      { label: 'Tjänst', value: 'Service & Rengöring samt Kylarpastabyte' },
      { label: 'Pris', value: '499 kr (inkl. arbete & kylpasta)' },
      { label: 'Plattform', value: 'Xbox 360 Fat (med HDMI), Xbox 360 Slim, Xbox 360 E' },
      { label: 'Kylmedium', value: 'Premium kylpasta' },
      { label: 'Leveranstid', value: '24–48 timmar i Malmö / 1–2 vardagar vid post' },
      { label: 'Inlämning', value: 'Verkstad i Malmö eller spårbart via PostNord' }
    ],
    images: [
      '/img/products/parts/Xbox 360 hall effect joysticks/PXL_20261012_161137438.MP.jpg',
      '/img/products/parts/Xbox 360 thumbcaps black/PXL_20261012_161520716.MP.jpg'
    ]
  },

  // // --- Reservdel: Sparbatterier för Game Boy & Pokémon (5-pack) ---
  // {
  //   slug: 'cartridge-sparbatterier-cr2025-cr1616',
  //   title: 'Sparbatterier med Lödöron för Game Boy & Pokémon (5-pack)',
  //   price: 99,
  //   category: 'reservdelar',
  //   status: 'in_stock',
  //   badge: '💾 Rädda din sparfil',
  //   condition: 'Nya färska celler (3V)',
  //   warranty: 'Håller i 15-20 år',
  //   shortDescription: 'Fabriksnya CR2025 och CR1616 litiumbatterier med punktsvetsade stift för Game Boy, GBA och SNES kassetter.',
  //   description: [
  //     'Klassiska Game Boy- och Pokémon-spel (Red, Blue, Gold, Silver, Crystal, Ruby, Sapphire) tappar förmågan att spara spelet när det interna batteriet dör.',
  //     'Dessa batterier har fabriksmonterade och punktsvetsade lödstift som passar perfekt i kassetternas kretskort utan att skada banorna.',
  //     'Välj mellan CR2025 (Game Boy/Color/SNES) eller CR1616 (Game Boy Advance). Levereras i 5-pack.'
  //   ],
  //   features: [
  //     '5 st fabriksnya 3V litiumceller med stift',
  //     'Korrekt polaritet och exakt stiftavstånd för Nintendo-kassetter',
  //     'Minst 10-15 års batteritid för dina sparfiler'
  //   ],
  //   specs: [
  //     { label: 'Spänning', value: '3.0 Volt' },
  //     { label: 'Storlekar', value: 'CR2025 / CR1616 med lödstift' },
  //     { label: 'Kompatibilitet', value: 'Game Boy, Game Boy Color, Game Boy Advance, SNES, N64' }
  //   ],
  //   images: [
  //     '/img/2026/0526/20260521_122446.jpg',
  //     '/img/2026/0526/20260521_122549.jpg'
  //   ]
  // }
];

export const products: Product[] = rawProducts.map((p) => ({
  ...p,
  images: p.images.map(resolveProductImage),
}));

// Helper functions för att hämta produkter
export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getLocalizedProduct(product: Product, lang: Locale): Product {
  if (lang === 'en' && product.i18n?.en) {
    const en = product.i18n.en;
    return {
      ...product,
      title: en.title ?? product.title,
      badge: en.badge ?? product.badge,
      condition: en.condition ?? product.condition,
      warranty: en.warranty ?? product.warranty,
      shortDescription: en.shortDescription ?? product.shortDescription,
      description: en.description ?? product.description,
      features: en.features ?? product.features,
      specs: en.specs ?? product.specs,
    };
  }
  return product;
}
