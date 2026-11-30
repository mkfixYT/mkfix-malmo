// src/i18n/pages/services/overhettning.ts
import type { Locale } from '../../config';

export interface OverhettningContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    serviceName: string;
    serviceDesc: string;
    countryName: string;
  };
  faqSchema: {
    question: string;
    answer: string;
  }[];
  hero: {
    trustBadge: string;
    trustText: string;
    titleHtml: string;
    leadHtml: string;
    ctaPrimary: string;
    ctaCall: string;
    dropoffNoteHtml: string;
    imgBadge: string;
  };
  warning: {
    titleHtml: string;
    subtitle: string;
    cards: { icon: string; title: string; desc: string; color?: string }[];
  };
  beforeAfter: {
    titleHtml: string;
    subtitle: string;
    card1: {
      title: string;
      descHtml: string;
    };
    card2: {
      title: string;
      descHtml: string;
    };
  };
  pricing: {
    titleHtml: string;
    subtitle: string;
    cards: {
      popularTag?: string;
      tag: string;
      tagColor?: string;
      borderAccent?: boolean;
      title: string;
      descHtml: string;
      price: string;
      unit: string;
      ctaText: string;
    }[];
  };
  localTrust: {
    badge: string;
    title: string;
    descHtml: string;
    cards: { title: string; desc: string }[];
  };
  expertFaq: {
    badge: string;
    title: string;
    subtitle: string;
    items: { q: string; aHtml: string }[];
  };
  boka: {
    badge: string;
    title: string;
    desc: string;
    bookBtn: string;
    smsBtn: string;
    smsBody: string;
    urgentNoteHtml: string;
  };
  promo: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
}

const contentSv: OverhettningContent = {
  meta: {
    title: 'Överhettad Konsol? Vi Fixar PS5 & Xbox i Malmö | mkFix',
    description: 'Piper din PS5 eller Xbox och stänger av sig? Vi stoppar överhettning innan moderkortet skadas! Djuprengöring, Liquid Metal & kylpasta i Malmö. Samma dag-service!',
    keywords: 'överhettning ps5 malmö, ps5 piper stänger av sig, laga överhettad xbox series x, byta kylpasta ps5 lund, rengöra konsol malmö, ps5 liquid metal dry spot, ps4 jetplan ljud, console overheating fix malmö, mkfix',
    ogTitle: 'Piper din PS5 eller Xbox? Så stoppar vi överhettningen i Malmö | mkFix',
    ogDescription: 'Rädda konsolen från värmedöden! Djuprengöring av fläktar och kylflänsar samt förnyad Liquid Metal och kylpasta i Malmö. Samma dag-service & 6 mån garanti.',
    serviceName: 'Konsol Överhettning Reparation & Djuprengöring Malmö',
    serviceDesc: 'Lösning på överhettad konsol (PlayStation 5 med Liquid Metal, Xbox Series X/S, PS4, Xbox One, Xbox 360). Djuprengöring av kylflänsar, fläktar och byte av torkad kylpasta i Malmö. Samma dag-service för Malmö & Lund.',
    countryName: 'Sverige',
  },
  faqSchema: [
    {
      question: 'Varför blir min PS5 varm?',
      answer: 'En PlayStation 5 blir överhettad främst av två orsaker: 1) Dammfällor och kylflänsar sätts igen av damm, textilfibrer och djurhår så att kylluften blockeras, och 2) Den fabriksmonterade flytande metallen (Liquid Metal) mellan APU-processorn och kylaren oxiderar eller förflyttar sig och bildar \'torra fläckar\' (dry spots). Då leds inte värmen bort från processorn och konsolen stänger av sig med tre pip för att inte smälta.',
    },
    {
      question: 'Hur ofta behöver man byta kylpasta?',
      answer: 'Standard kylpasta i konsoler som PS4, PS3, Xbox One, Xbox 360 och Xbox Series bör bytas vart 2–3 år vid regelbundet spelande. Efter några år torkar fabrikspastan ut, hårdnar till ett sprött pulver och förlorar sin värmeledningsförmåga drastiskt, vilket tvingar fläkten att rusa på maxvarv.',
    },
    {
      question: 'Kan damm förstöra moderkortet?',
      answer: 'Ja, absolut. Damm fungerar som en isolerande filt som stänger inne extrem värme. Långvarig överhettning utsätter moderkortet för \'thermal stress\' och \'solder fatigue\', vilket leder till mikrosprickor i BGA-lödningarna under processorn (vanlig orsak till Blue Light of Death eller Red Ring of Death). Dessutom kan damm binda fukt och orsaka elektriska krypströmmar och korrosion på moderkortets SMD-komponenter.',
    },
    {
      question: 'Varför piper min PS5 eller Xbox och stänger av sig mitt i ett spel?',
      answer: 'Detta kallas \'Thermal Shutdown\'. Konsolens interna temperatursensorer slår larm när processorns kärntemperatur överstiger säkerhetsgränsen (ofta runt 95–105°C). Systemet stänger av strömmen omedelbart för att förhindra att kiselchippet eller moderkortet bränns sönder. Det är ett akut varningstecken på att konsolen kräver invändig rengöring och ny kylpasta/liquid metal.',
    },
    {
      question: 'Kan jag få konsolen rengjord samma dag i Malmö och Lund?',
      answer: 'Ja! För kunder i Malmö, Lund och närområden erbjuder mkFix oftast samma dag-service vid drop-off före kl 12:00. Du lämnar in den på förmiddagen och hämtar ut en sval, knäpptyst konsol redan samma eftermiddag eller kväll med 6 månaders funktionsgaranti.',
    },
  ],
  hero: {
    trustBadge: '🔥 THE OVERHEATING FIX • MALMÖ & LUND',
    trustText: 'Samma dag-service vid drop-off före kl 12:00 • 6 mån garanti',
    titleHtml: 'Piper din PS5 eller Xbox?<br /><span>Så stoppar du överhettning</span> innan det är för sent',
    leadHtml: 'Har konsolen börjat rusa som ett jetplan, varna för hög temperatur på TV-skärmen eller pipa tre gånger och stänga av sig mitt i en match? När fläktar kämpar mot centimetertjocka dammfilter och fabrikens kylpasta har torkat till sten riskerar moderkortet permanenta skador. Hos <strong>mkFix i Malmö</strong> utför vi professionell djuprengöring, förnyar <strong>Liquid Metal (flytande metall)</strong> och applicerar premium-kylpasta så att din konsol blir sval och knäpptyst igen.',
    ctaPrimary: '🚨 BOKA RENGÖRING NU – RÄDDA DIN KONSOL →',
    ctaCall: '📞 Ring 079-032 06 05',
    dropoffNoteHtml: '📍 <strong>Inlämning i Malmö:</strong> Kunder från Malmö &amp; Lund får ofta tillbaka konsolen samma eftermiddag!',
    imgBadge: '🛡️ Vi fixar din överhettade konsol i Malmö',
  },
  warning: {
    titleHtml: 'Känner du igen dessa <span style="color: #ef4444;">varningssignaler</span>?',
    subtitle: 'En modern spelkonsol stänger inte av sig utan anledning. Dessa symptom visar att kylsystemet är kollapsat och att akut service krävs:',
    cards: [
      {
        icon: '🚨',
        title: 'Tre pip & stänger av sig',
        desc: 'Plötslig nödavstängning (Thermal Shutdown) mitt i tunga spel som Warzone, GTA eller Fortnite. Konsolen stänger av strömmen för att kiselchippet inte ska smälta.',
        color: '#ef4444',
      },
      {
        icon: '🛫',
        title: 'Låter som ett jetplan',
        desc: 'Fläkten rusar på maximalt varvtal redan i spelmenyn. När kylflänsarna är igensatta av damm tvingas fläkten jobba på 100% utan att lyckas sänka temperaturen.',
        color: '#f59e0b',
      },
      {
        icon: '⚠️',
        title: 'Värmevarning på TV-skärmen',
        desc: '"Your PS5 is too hot. Turn off your PS5 and wait until the temperature goes down". Ignoreras detta riskerar mikrolödningarna under processorn att spricka.',
        color: '#ef4444',
      },
      {
        icon: '📉',
        title: 'FPS-drop & Thermal Throttling',
        desc: 'Spelen börjar hacka och tappa bildrutor. Processorn klockar automatiskt ner sin klockfrekvens för att generera mindre värme, vilket förstör spelupplevelsen.',
        color: '#38bdf8',
      },
    ],
  },
  beforeAfter: {
    titleHtml: 'Före & Efter: <span style="color: var(--accent);">Se skillnaden med egna ögon</span>',
    subtitle: 'Det räcker inte att dammsuga utsidan eller blåsa tryckluft i ventilationshålen – det trycker bara dammet hårdare in i kylflänsen. Så här ser verkligheten ut inuti en konsol:',
    card1: {
      title: '1. Igensatta kylflänsar & dammfällor',
      descHtml: '<strong>Före:</strong> En tjock matta av damm och textilfibrer täpper till mikrolamellerna i kylaren. Luften kan inte passera och konsolen kvävs.<br/><strong>Efter:</strong> Vi plockar isär enheten helt, rengör varje fläktblad och spolar ur kylflänsarna med tryckluft och isopropanol för fritt luftflöde.',
    },
    card2: {
      title: '2. Uttorkad kylpasta & flytande metall',
      descHtml: '<strong>Före:</strong> Fabrikens kylpasta torkar till hård krita efter 2–3 år. På PS5 oxiderar den flytande metallen och lämnar torra fläckar (dry spots) på processorn.<br/><strong>Efter:</strong> Ytorna poleras kemiskt rena och vi applicerar ny högpresterande kylpasta eller förnyar Liquid Metal med jämn värmespridning.',
    },
  },
  pricing: {
    titleHtml: 'Fasta priser för <span style="color: var(--accent);">överhettningsservice</span>',
    subtitle: 'Alltid fast pris, inga dolda kostnader och <strong>6 månaders full funktionsgaranti</strong>.',
    cards: [
      {
        popularTag: 'MEST POPULÄR',
        tag: 'Flytande metall',
        borderAccent: true,
        title: 'PlayStation 5 (Fat & Slim)',
        descHtml: 'Fullständig demontering till moderkortet, djuprengöring av interna dammfällor, fläkt samt polering och förnyad <strong>Liquid Metal</strong> mot torra fläckar.',
        price: '649',
        unit: 'kr',
        ctaText: 'Välj PS5 Service →',
      },
      {
        tag: 'Premium Kylpasta',
        tagColor: '#22c55e',
        title: 'Xbox Series X & Series S',
        descHtml: 'Rengöring av den vertikala lufttunneln, den massiva kopparkylflänsen samt byte av torkad fabrikspasta mot högpresterande kylpasta för tyst drift.',
        price: '649',
        unit: 'kr',
        ctaText: 'Välj Xbox Series →',
      },
      {
        tag: 'Jetplan-Fix',
        tagColor: '#eab308',
        title: 'PlayStation 4 & PS4 Pro',
        descHtml: 'Få slut på jetplansljudet! Komplett rengöring av kylflänsar och fläkt samt byte av hårdnad kylpasta mot modern termisk pasta med hög konduktivitet.',
        price: '649',
        unit: 'kr',
        ctaText: 'Välj PS4 Service →',
      },
      {
        tag: 'Retro & Klassiker',
        tagColor: '#a855f7',
        title: 'Xbox 360 & PS3',
        descHtml: 'Förebygg Red Ring of Death (RROD) och Yellow Light of Death (YLOD). Djuprengöring och kylpastabyte förlänger livet på dina klassiska favoritkonsoler.',
        price: '499',
        unit: 'kr',
        ctaText: 'Välj Retro Service →',
      },
    ],
  },
  localTrust: {
    badge: '📍 LOKAL VERKSTAD I MALMÖ',
    title: 'Samma dag-service för dig i Malmö, Lund & Skåne',
    descHtml: 'Bor du i <strong>Malmö, Lund, Lomma, Staffanstorp, Vellinge eller Trelleborg</strong>? Lämna in konsolen hos oss på förmiddagen så är den oftast klar för hämtning redan samma eftermiddag eller kväll! Du slipper skicka iväg din dyrbara konsol och vänta i veckor – vi fixar den lokalt med personlig service och video-transparens.',
    cards: [
      {
        title: '⚡ Samma dag-service',
        desc: 'Lämna in före kl 12:00 i Malmö – hämta samma eftermiddag/kväll. Perfekt om du vill vara redo inför helgens matcher.',
      },
      {
        title: '🛡️ 6 månaders garanti',
        desc: 'Full funktionsgaranti på utfört arbete och termiskt gränssnitt. Vi garanterar tyst gång och markant sänkta temperaturer.',
      },
      {
        title: '📹 Full transparens',
        desc: 'Vi filmar reparationen eller skickar bilder direkt till dig som visar hur konsolen såg ut inuti före och efter servicen.',
      },
      {
        title: '📍 Smidig drop-off',
        desc: 'Enkel inlämning i Malmö efter snabb bokning via SMS eller kontaktformulär. Fri parkering precis vid lokalen.',
      },
    ],
  },
  expertFaq: {
    badge: '🧠 EXPERTGUIDE & TEKNISK FAKTA',
    title: 'Expert-svar om överhettning & kylning',
    subtitle: 'Här besvarar vi de vanligaste tekniska frågorna om konsolvärme, damm och moderkortsskador.',
    items: [
      {
        q: 'Varför blir min PS5 varm?',
        aHtml: 'En PlayStation 5 blir överhettad av två samverkande faktorer. För det första drar den kraftfulla 120 mm fläkten in luft och damm som samlas i de interna dammfällorna (dust catchers) och täpper till kylflänsens täta koppar- och aluminiumlameller. För det andra använder PS5 flytande metall (Liquid Metal) istället för traditionell kylpasta. Med tiden kan metallen oxidera eller förskjutas av gravitation och mikrovibrationer, vilket skapar <em>"dry spots"</em> (torra fläckar) där processorn har direkt kontakt med luft istället för kylaren. Då kan inte värmen ledas bort och konsolen larmar med tre pip innan den stänger av sig.',
      },
      {
        q: 'Hur ofta behöver man byta kylpasta?',
        aHtml: 'I konsoler med standard silikonbaserad kylpasta (som PlayStation 4, PS4 Pro, Xbox Series X/S, Xbox One och Xbox 360) rekommenderas ett byte vart <strong>2 till 3 år</strong> vid regelbunden användning. Fabriksmonterad kylpasta torkar ut genom termisk avdunstning och förvandlas till ett stenhårt, smuligt pulver. När pastan har torkat försämras värmeledningsförmågan med upp till 80 %, vilket gör att fläkten måste rusa på full effekt för att kompensera.',
      },
      {
        q: 'Kan damm förstöra moderkortet?',
        aHtml: '<strong>Ja, definitivt.</strong> Damm är inte bara ett estetiskt problem – det fungerar som en isolerande filt som förhindrar värmeavledning. Långvarig överhettning orsakar mikroskopiska deformationer och utmattning i de tusentals små lödkulorna (BGA - Ball Grid Array) som fäster APU/GPU mot moderkortet. Resultatet blir spruckna lödfogar, vilket är den direkta orsaken till permanenta hårdvarufel som "Blue Light of Death" (PS4/PS5) och "Red Ring of Death" (Xbox 360). Dessutom kan damm binda fukt från luften och orsaka krypströmmar och korrosion på moderkortets känsliga kretsar.',
      },
      {
        q: 'Varför räcker det inte att blåsa med tryckluft utifrån?',
        aHtml: 'Att spraya tryckluft i konsolens ventilationsöppningar utifrån är en av de vanligaste misstagen konsolägare gör. Det som händer är att du trycker in den kompakta dammfilten djupare in i kylflänsen och packar den som en plugg mot fläkten. Dessutom kan tryckluft få fläktbladen att snurra okontrollerat snabbt och inducera en bakström (back-EMF) som kan bränna fläktstyrningskretsen på moderkortet. Konsolen måste öppnas säkert så att dammet avlägsnas fysiskt.',
      },
    ],
  },
  boka: {
    badge: '🚨 RÄDDA DIN KONSOL IDAG',
    title: 'Boka rengöring & kylservice nu',
    desc: 'Beskriv din konsolmodell och vilka fel du upplever så återkommer vi direkt med tidsförslag. Lämna in i Malmö för samma dag-service eller skicka via PostNord!',
    bookBtn: 'BOKA RENGÖRING NU – RÄDDA DIN KONSOL',
    smsBtn: '💬 SMS:a 079-032 06 05',
    smsBody: 'Hej mkFix! Min konsol blir överhettad. Modell: ',
    urgentNoteHtml: 'Har du bråttom? Ring mig direkt på <a href="tel:0790320605" style="color: var(--accent); font-weight: bold; text-decoration: none;">079-032 06 05</a> så bokar vi in en snabb inlämning!',
  },
  promo: {
    badge: '📦 BESTÄLL DIREKT ONLINE',
    title: 'Vill du lägga din serviceorder direkt i butiken?',
    subtitle: 'Beställ din kylservice direkt i webbutiken. Välj om du vill lämna in konsolen i vår Malmö-verkstad eller skicka den spårbart med PostNord från hela Sverige.',
    ctaText: 'BESTÄLL SERVICEN I WEBBUTIKEN HÄR →',
  },
};

const contentEn: OverhettningContent = {
  meta: {
    title: 'Overheating Console? We Fix PS5 & Xbox in Malmö | mkFix',
    description: 'Does your PS5 or Xbox beep and shut down? Stop overheating before motherboard damage occurs! Deep cleaning, Liquid Metal & thermal paste in Malmö. Same-day service!',
    keywords: 'overheating ps5 malmo, ps5 beeps shuts down, fix overheated xbox series x, replace ps5 thermal paste lund, clean console malmo, ps5 liquid metal dry spot, ps4 jet engine sound, console overheating fix malmo, mkfix',
    ogTitle: 'Does your PS5 or Xbox beep & power off? How we solve overheating in Malmö | mkFix',
    ogDescription: 'Save your console from thermal failure! Heatsink & fan deep cleaning, replenished Liquid Metal, and fresh thermal paste in Malmö. Same-day turnaround & 6-month warranty.',
    serviceName: 'Console Overheating Repair & Deep Cleaning Malmö',
    serviceDesc: 'Permanent solution for overheated consoles (PS5 with Liquid Metal, Xbox Series X/S, PS4, Xbox One, Xbox 360). Heatsink deep cleaning, fan de-dusting, and thermal paste renewal in Malmö. Same-day service for Malmö & Lund.',
    countryName: 'Sweden',
  },
  faqSchema: [
    {
      question: 'Why does my PS5 get hot and overheat?',
      answer: 'A PlayStation 5 overheats primarily due to two factors: 1) Dust catches and heatsink fins get congested with dust, pet hair, and fibers, blocking airflow, and 2) The factory-applied Liquid Metal between the APU processor and cooler oxidizes or shifts, causing \'dry spots\'. Without direct thermal conductivity, the processor spikes in temperature and shuts down with 3 beeps to prevent permanent silicon meltdown.',
    },
    {
      question: 'How often should console thermal paste be replaced?',
      answer: 'Standard thermal paste in consoles such as PS4, PS3, Xbox One, Xbox 360, and Xbox Series should be refreshed every 2–3 years with regular gaming. Over time, factory compound bakes into a crumbly powder, reducing heat transfer by up to 80% and forcing cooling fans to rev at 100% capacity.',
    },
    {
      question: 'Can dust actually destroy a console motherboard?',
      answer: 'Yes, absolutely. Dust acts as an insulating blanket that traps excessive heat. Sustained high temperatures cause solder fatigue on BGA (Ball Grid Array) micro-joints beneath the processor, leading to micro-fractures – the primary cause of Blue Light of Death and Red Ring of Death. Dust can also absorb atmospheric moisture, resulting in electrical leakage and trace corrosion.',
    },
    {
      question: 'Why does my PS5 or Xbox beep and power down mid-game?',
      answer: 'This is called a \'Thermal Shutdown\'. Internal sensors trigger when core processor temperatures cross emergency safety thresholds (usually 95–105°C). The power is cut instantly to preserve the APU from catastrophic damage. It is an urgent warning that the console requires internal de-dusting and thermal compound service.',
    },
    {
      question: 'Can I get my console serviced on the same day in Malmö and Lund?',
      answer: 'Yes! For customers in Malmö, Lund, and nearby Skåne towns, mkFix offers same-day service when dropped off before 12:00. You drop it off in the morning and pick up a cool, whisper-quiet console that same afternoon or evening with a full 6-month warranty.',
    },
  ],
  hero: {
    trustBadge: '🔥 THE OVERHEATING FIX • MALMÖ & LUND',
    trustText: 'Same-day turnaround for drop-offs before 12:00 • 6-month warranty',
    titleHtml: 'Does your PS5 or Xbox beep?<br /><span>Here is how we stop overheating</span> before it is too late',
    leadHtml: 'Has your console started howling like a jet engine, displaying overheating warnings on screen, or beeping three times before suddenly cutting power mid-game? When cooling fans fight centimeter-thick dust mats and factory thermal paste has baked rock-hard, motherboards risk permanent silicon death. At <strong>mkFix in Malmö</strong>, we carry out professional deep cleanings, re-polish and replenish <strong>Liquid Metal</strong>, and apply premium thermal paste so your console stays cool and whisper-quiet.',
    ctaPrimary: '🚨 BOOK CLEANING NOW – SAVE YOUR CONSOLE →',
    ctaCall: '📞 Call 079-032 06 05',
    dropoffNoteHtml: '📍 <strong>Drop-off in Malmö:</strong> Customers from Malmö &amp; Lund often get their console back the very same afternoon!',
    imgBadge: '🛡️ We fix your overheated console in Malmö',
  },
  warning: {
    titleHtml: 'Do you recognize these <span style="color: #ef4444;">warning signs</span>?',
    subtitle: 'A modern gaming console never shuts down without reason. These symptoms signal that the cooling system has collapsed and urgent service is needed:',
    cards: [
      {
        icon: '🚨',
        title: 'Three beeps & instant shutdown',
        desc: 'Sudden emergency power-off (Thermal Shutdown) during intense games like Warzone, GTA, or Fortnite. The console kills power to prevent the APU from frying.',
        color: '#ef4444',
      },
      {
        icon: '🛫',
        title: 'Sounds like a jet aircraft',
        desc: 'The fan revs to maximum RPM as soon as you enter a game menu. When heatsink channels are blocked by dust, the fan runs at 100% without cooling the chip.',
        color: '#f59e0b',
      },
      {
        icon: '⚠️',
        title: 'Overheating warning on screen',
        desc: '"Your PS5 is too hot. Turn off your PS5 and wait until the temperature goes down". Ignoring this risks micro-cracks forming beneath the processor BGA balls.',
        color: '#ef4444',
      },
      {
        icon: '📉',
        title: 'FPS drops & Thermal Throttling',
        desc: 'Games begin stuttering and dropping frames. The hardware automatically downclocks its cores to generate less thermal load, ruining game responsiveness.',
        color: '#38bdf8',
      },
    ],
  },
  beforeAfter: {
    titleHtml: 'Before & After: <span style="color: var(--accent);">See the difference with your own eyes</span>',
    subtitle: 'Vacuuming vents from the outside or spraying canned air into holes only pushes dust deeper into the heatsink fins. Here is what really happens inside a console:',
    card1: {
      title: '1. Clogged heatsinks & dust catchers',
      descHtml: '<strong>Before:</strong> A dense mat of pet hair, textile lint, and dust chokes the radiator micro-fins. Airflow is completely blocked and the system suffocates.<br/><strong>After:</strong> We strip the console down completely, de-dust every single fan blade, and flush heatsink channels clean with compressed air and alcohol.',
    },
    card2: {
      title: '2. Dried-out paste & oxidized Liquid Metal',
      descHtml: '<strong>Before:</strong> Factory thermal paste turns to chalk after 2–3 years. On PS5, Liquid Metal oxidizes and leaves bare dry spots on the silicon die.<br/><strong>After:</strong> Contact surfaces are chemically polished and treated with fresh high-grade paste or refreshed Liquid Metal for even heat dispersion.',
    },
  },
  pricing: {
    titleHtml: 'Fixed Rates for <span style="color: var(--accent);">Overheating Service</span>',
    subtitle: 'Always fixed pricing, no unexpected surprises, and a <strong>full 6-month hardware warranty</strong>.',
    cards: [
      {
        popularTag: 'MOST POPULAR',
        tag: 'Liquid Metal',
        borderAccent: true,
        title: 'PlayStation 5 (Fat & Slim)',
        descHtml: 'Complete teardown to the bare board, deep cleaning of internal dust catchers and blower fan, plus oxidation polishing and replenished <strong>Liquid Metal</strong>.',
        price: '649',
        unit: 'SEK',
        ctaText: 'Choose PS5 Service →',
      },
      {
        tag: 'Premium Thermal Paste',
        tagColor: '#22c55e',
        title: 'Xbox Series X & Series S',
        descHtml: 'Deep cleaning of vertical chimney air paths and copper heatsinks, accompanied by replacing dried factory paste with top-tier thermal compound.',
        price: '649',
        unit: 'SEK',
        ctaText: 'Choose Xbox Series →',
      },
      {
        tag: 'Jet Engine Fix',
        tagColor: '#eab308',
        title: 'PlayStation 4 & PS4 Pro',
        descHtml: 'End the deafening fan noise once and for all! Full heatsink de-clogging and replacing rock-hard thermal paste with high-conductivity compound.',
        price: '649',
        unit: 'SEK',
        ctaText: 'Choose PS4 Service →',
      },
      {
        tag: 'Retro & Classics',
        tagColor: '#a855f7',
        title: 'Xbox 360 & PS3',
        descHtml: 'Prevent Red Ring of Death (RROD) and Yellow Light of Death (YLOD). Internal teardown, dust removal, and thermal paste renewal preserves classic consoles.',
        price: '499',
        unit: 'SEK',
        ctaText: 'Choose Retro Service →',
      },
    ],
  },
  localTrust: {
    badge: '📍 LOCAL WORKSHOP IN MALMÖ',
    title: 'Same-Day Service Across Malmö, Lund & Skåne',
    descHtml: 'Living in <strong>Malmö, Lund, Lomma, Staffanstorp, Vellinge, or Trelleborg</strong>? Drop off your console in the morning and it is typically ready for pick-up that very afternoon or evening! Skip shipping risks and multi-week turnarounds – we fix it locally with personal care and complete video transparency.',
    cards: [
      {
        title: '⚡ Same-Day Turnaround',
        desc: 'Drop off before 12:00 in Malmö – pick up that afternoon/evening. Be fully prepped in time for weekend matches.',
      },
      {
        title: '🛡️ 6-Month Warranty',
        desc: 'Comprehensive warranty covering all serviced thermal interfaces and workmanship. Guaranteed cooler temps and quiet fan operation.',
      },
      {
        title: '📹 Full Transparency',
        desc: 'We can film the repair or text you clear before-and-after photos illustrating internal conditions before and after service.',
      },
      {
        title: '📍 Convenient Drop-Off',
        desc: 'Effortless drop-off in Malmö following a quick message or form submission. Free parking right at our door.',
      },
    ],
  },
  expertFaq: {
    badge: '🧠 EXPERT GUIDE & TECH FACTS',
    title: 'Expert Answers on Heat & Console Cooling',
    subtitle: 'Clear technical answers to common questions about console heat management, dust accumulation, and motherboard reliability.',
    items: [
      {
        q: 'Why does my PS5 get hot and overheat?',
        aHtml: 'A PlayStation 5 overheats due to two compounding factors. First, the 120 mm blower fan pulls in household dust, trapping lint in the internal dust catchers and choking heatsink radiator fins. Second, Sony employs Liquid Metal instead of thermal paste. Over time, micro-vibrations and thermal cycling cause the gallium alloy to oxidize or migrate, leaving <em>"dry spots"</em> where the silicon makes direct contact with air instead of the heatsink. Without heat dissipation, the APU spikes above safety limits and emits 3 beeps before powering off.',
      },
      {
        q: 'How frequently does thermal paste need replacement?',
        aHtml: 'In consoles with traditional silicone-based thermal paste (such as PS4, PS4 Pro, Xbox Series X/S, Xbox One, and Xbox 360), paste should be replaced every <strong>2 to 3 years</strong> of regular gaming. Thermal drying bakes factory paste into brittle chalk. Dried compound reduces thermal transfer efficiency by up to 80%, forcing fans to run at max RPM to prevent shutdown.',
      },
      {
        q: 'Can dust permanently damage my motherboard?',
        aHtml: '<strong>Yes, definitively.</strong> Dust is an insulating thermal blanket. Chronic overheating leads to thermal fatigue across the thousands of microscopic BGA (Ball Grid Array) solder spheres securing the processor to the circuit board. Solder joints fracture, creating permanent hardware failures such as Blue Light of Death (PS4/PS5) or Red Ring of Death (Xbox 360). Dust also absorbs ambient moisture, promoting trace corrosion.',
      },
      {
        q: 'Why is spraying canned air into vents from the outside a bad idea?',
        aHtml: 'Blasting compressed air into vents from the outside is one of the most detrimental mistakes owners make. It compresses the lint blanket deeper between the heatsink fins, forming a solid plug right against the fan shroud. High-pressure air can also spin the fan blades past design tolerances, generating back-EMF voltage that can blow fan driver ICs on the motherboard. The chassis must be safely opened to extract dust mechanically.',
      },
    ],
  },
  boka: {
    badge: '🚨 RESCUE YOUR CONSOLE TODAY',
    title: 'Book Deep Cleaning & Cooling Service Now',
    desc: 'Describe your console model and symptoms, and we will immediately respond with time slots and drop-off or postal details!',
    bookBtn: 'BOOK CLEANING NOW – RESCUE YOUR CONSOLE',
    smsBtn: '💬 Text 079-032 06 05',
    smsBody: 'Hello mkFix! My console is overheating. Model: ',
    urgentNoteHtml: 'In a rush? Call directly at <a href="tel:0790320605" style="color: var(--accent); font-weight: bold; text-decoration: none;">079-032 06 05</a> to schedule an urgent drop-off!',
  },
  promo: {
    badge: '📦 ORDER DIRECTLY ONLINE',
    title: 'Prefer to Order Service Directly in the Shop?',
    subtitle: 'Order your cooling service directly in our web shop. Choose whether you want to drop off in Malmö or mail it securely with PostNord from anywhere in Sweden.',
    ctaText: 'ORDER SERVICE IN SHOP HERE →',
  },
};

export function getOverhettningContent(lang: Locale = 'sv'): OverhettningContent {
  return lang === 'en' ? contentEn : contentSv;
}
