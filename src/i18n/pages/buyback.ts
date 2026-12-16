// src/i18n/pages/buyback.ts
import { getLocalizedPath, type Locale } from '../config';

export interface BuybackPageContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    canonicalUrl: string;
    serviceName: string;
    serviceType: string;
    serviceDesc: string;
  };
  hero: {
    badge: string;
    subBadge: string;
    titleHtml: string;
    leadHtml: string;
    perks: { icon: string; title: string; text: string }[];
    ctaPriceList: string;
    ctaSms: string;
  };
  tradeinCallout: {
    badge: string;
    title: string;
    descHtml: string;
    btnText: string;
  };
  howItWorks: {
    titleHtml: string;
    steps: { num: string; title: string; descHtml: string }[];
  };
  repairBridge: {
    title: string;
    descHtml: string;
    btnText: string;
  };
  pricing: {
    titleHtml: string;
    subtitle: string;
    allModels: string;
    popularBadge: string;
    otherBadge: string;
    boxBroken: { label: string; sub: string; payout: string };
    boxWorking: { label: string; sub: string; payout: string };
    boxTradein: { label: string; sub: string; payout: string };
    discussPayout: string;
    currency: string;
    smsOtherBtn: string;
    smsModelBtn: string;
    notFound: {
      title: string;
      desc: string;
      callBtn: string;
    };
  };
  conditions: {
    titleHtml: string;
    acceptTitle: string;
    acceptItems: { bold: string; text: string }[];
    rejectTitle: string;
    rejectItems: { bold: string; text: string }[];
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    sms: { title: string; desc: string; action: string };
    email: { title: string; desc: string; action: string };
    phone: { title: string; desc: string; action: string };
    discord: { title: string; desc: string; action: string };
    form: {
      badge: string;
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      modelLabel: string;
      modelPlaceholder: string;
      openedLabel: string;
      openedPlaceholder: string;
      openedYes: string;
      openedNo: string;
      conditionLabel: string;
      conditionOptions: { value: string; label: string }[];
      preferenceLabel: string;
      preferenceOptions: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      photoLabel: string;
      photoHint: string;
      submitBtn: string;
      sendingText: string;
      errorText: string;
    };
  };
  faq: {
    titleHtml: string;
    items: { question: string; answer: string }[];
  };
}

export function getBuybackContent(lang: Locale): BuybackPageContent {
  const isEn = lang === 'en';

  return {
    meta: {
      title: isEn
        ? 'Sell Controller (Broken or Working) – We Buy Controllers | mkFix'
        : 'Sälj Handkontroll (Defekt eller Hel) – Vi Köper Kontroller | mkFix',
      description: isEn
        ? 'Sell broken or working controllers to mkFix! We buy PS5, Xbox, Switch, Scuf & retro gear. Instant Swish or bank transfer, or trade-in store discount.'
        : 'Sälj defekta eller fungerande kontroller till mkFix! Vi köper PS5, Xbox, Switch, Scuf & retro. Få pengar på Swish eller inbytesrabatt i Malmö & via post.',
      keywords: isEn
        ? 'sell broken ps5 controller, sell defective controller, buy broken controllers malmo, sell scuf controller, controller buyback, stick drift trade-in, sell xbox controller, sell joy-con'
        : 'sälja trasig ps5 kontroll, sälja defekt kontroll, köper trasiga kontroller malmö, sälja scuf kontroll, pant handkontroll, inbyte handkontroller, stick drift inbyte, sälja xbox kontroll, sälja joy-con',
      ogTitle: isEn
        ? 'Sell Your Controller – We Buy Broken & Working Gear | mkFix'
        : 'Sälj Din Handkontroll – Vi Köper Defekta & Fungerande | mkFix',
      ogDescription: isEn
        ? 'Sell your controllers to mkFix! Get paid instantly or receive extra trade-in credit for a new drift-free TMR controller. Drop off in Malmö or ship from anywhere.'
        : 'Sälj dina kontroller till mkFix! Få snabb Swish-utbetalning eller extra rabatt på en ny TMR-kontroll. Lämna i Malmö eller skicka via PostNord.',
      canonicalUrl: isEn ? 'https://mkfix.se/en/vi-koper-kontroller/' : 'https://mkfix.se/vi-koper-kontroller/',
      serviceName: isEn ? 'Buyback & Trade-In of Game Controllers' : 'Inköp & Inbyte av Handkontroller',
      serviceType: isEn
        ? 'Buyback and circular recycling of gaming controllers & electronics'
        : 'Inköp och återbruk av spelkontroller och elektronik',
      serviceDesc: isEn
        ? 'Sell your used, worn, or defective controllers (PS5, Xbox, Nintendo Switch, Scuf & retro) to mkFix in Malmö or by mail. Instant payout or extra trade-in store discount.'
        : 'Sälj dina begagnade, slitna eller defekta handkontroller (PS5, Xbox, Nintendo Switch, Scuf & retro) till mkFix i Malmö eller via post. Få pengar på Swish eller extra inbytesrabatt i butiken.',
    },
    hero: {
      badge: isEn ? '♻️ CIRCULAR REUSE' : '♻️ CIRKULÄRT ÅTERBRUK',
      subBadge: isEn ? 'Workshop in Malmö & Mail-in from all of Sweden' : 'Verkstad i Malmö & PostNord från hela Sverige',
      titleHtml: isEn
        ? 'We buy your controllers<br /><span>Broken or working</span>'
        : 'Vi köper dina handkontroller<br /><span>Defekta eller fungerande</span>',
      leadHtml: isEn
        ? 'Have controllers sitting in a drawer with <strong>stick drift</strong>, sticky buttons, or just gathering dust? Don’t throw them away! At <strong>mkFix</strong> we buy your controllers and give them a second life upgraded with magnetic TMR sensors. Drop off <strong>locally in Malmö or ship by mail from anywhere in Sweden</strong>. Receive <strong>fast payment via Swish/bank transfer</strong> or <strong>extra trade-in credit</strong> on a new TMR controller in our shop!'
        : 'Har du handkontroller som ligger i en låda med <strong>stick drift</strong>, glappande knappar eller som bara samlar damm? Kasta dem inte! Hos <strong>mkFix</strong> köper vi in dina kontroller och ger dem ett nytt liv med magnetiska TMR-sensorer. Vi tar emot enheter <strong>lokalt i Malmö eller via post från hela Sverige</strong>. Få <strong>snabba pengar på Swish</strong> eller <strong>extra inbytesrabatt</strong> på en ny TMR-kontroll i vår butik!',
      perks: [
        {
          icon: '⚡',
          title: isEn ? 'Fast Payment' : 'Snabb Swish',
          text: isEn ? 'Money on the same day after quick diagnostic' : 'Pengar samma dag efter snabbt test',
        },
        {
          icon: '🔄',
          title: isEn ? 'Extra Trade-In Value' : 'Extra Inbytesvärde',
          text: isEn ? 'Get up to 100 SEK more in store credit' : 'Få upp till 100 kr mer i rabatt i butiken',
        },
        {
          icon: '📦',
          title: isEn ? 'Malmö or Mail-In' : 'Malmö eller PostNord',
          text: isEn ? 'Drop off locally or ship from all across Sweden' : 'Lämna lokalt eller skicka från hela landet',
        },
        {
          icon: '🌱',
          title: isEn ? 'Reduce E-Waste' : 'Minska E-skrot',
          text: isEn ? 'Sustainable precision repair & refurbishment' : 'Hållbar renovering med precision',
        },
      ],
      ctaPriceList: isEn ? 'VIEW PRICE LIST BELOW ↓' : 'SE PRISLISTAN NEDAN ↓',
      ctaSms: isEn ? '💬 TEXT PHOTO TO 079-032 06 05' : '💬 SMS:A BILD TILL 079-032 06 05',
    },
    tradeinCallout: {
      badge: isEn ? '💡 PRO-TIP FOR GAMERS' : '💡 PRO-TIPS FÖR GAMERS',
      title: isEn
        ? 'Want to upgrade to a TMR controller that never drifts?'
        : 'Vill du uppgradera till en TMR-kontroll som aldrig drifter?',
      descHtml: isEn
        ? 'Choose <strong>Trade-In Credit</strong>! When trading in your old/broken controller towards a hand-built TMR-modded unit in our <a href="/en/produkter/">shop</a>, you receive a <strong>substantially higher payout</strong> than pure cash. It’s the smart way to turn broken gear into a high-tier pro controller for a fraction of the cost!'
        : 'Välj <strong>Inbytesrabatt</strong>! När du byter in din gamla/defekta kontroll mot en handbyggd TMR-moddad enhet i vår <a href="/produkter/">butik</a> får du <strong>högre ersättning</strong> än vid ren kontantutbetalning. Ett perfekt sätt att förvandla trasigt skrot till en pro-kontroll för en bråkdel av nypriset!',
      btnText: isEn ? 'GO TO SHOP →' : 'TILL BUTIKEN →',
    },
    howItWorks: {
      titleHtml: isEn ? 'Sell simply in <span>3 easy steps</span>' : 'Så enkelt säljer du <span>på 3 steg</span>',
      steps: [
        {
          num: '1',
          title: isEn ? 'Check price & take photo' : 'Kolla pris & fota',
          descHtml: isEn
            ? 'Check the price list below for your model. Take a quick photo of the controller and send via SMS or form for immediate confirmation.'
            : 'Kolla i prislistan nedan vad din modell ger. Ta ett snabbt foto på kontrollen och skicka till oss på SMS eller formulär så bekräftar vi priset direkt.',
        },
        {
          num: '2',
          title: isEn ? 'Drop off or mail in' : 'Lämna eller skicka',
          descHtml: isEn
            ? `Drop off the controller easily at our Malmö workshop or ship with PostNord (tracked shipping). Selling 3+ units or trading in towards a new controller? We often cover shipping! <a href="${getLocalizedPath('/tjanster/skicka-in/', lang)}" style="color: var(--accent); font-weight: 700; display: block; margin-top: 6px;">${isEn ? 'Read more about mail-in repairs →' : 'Läs mer om hur du skickar in →'}</a>`
            : `Lämna in kontrollen smidigt hos oss i Malmö eller skicka den med PostNord (spårbart Skicka Lätt). Säljer du 3+ enheter eller byter in mot en ny kontroll subventionerar vi frakten! <a href="/tjanster/skicka-in/" style="color: var(--accent); font-weight: 700; display: block; margin-top: 6px;">Läs mer om hur du skickar in →</a>`,
        },
        {
          num: '3',
          title: isEn ? 'Instant payment' : 'Pengar på Swish',
          descHtml: isEn
            ? 'We perform a diagnostic on our test bench and send payment the same day – or issue a discount code to use in our shop!'
            : 'Vi funktionstestar kontrollen i testbänk och swishar överenskommen summa samma dag – eller ger dig en rabattkod att använda i butiken!',
        },
      ],
    },
    repairBridge: {
      title: isEn ? 'Would you rather keep and repair your controller?' : 'Vill du hellre behålla och laga din kontroll?',
      descHtml: isEn
        ? 'Love your controller and want it restored? We replace worn-out potentiometers with permanent electromagnetic <strong>TMR joysticks</strong> with a 6-month warranty!'
        : 'Älskar du din handkontroll och vill ha den som ny igen? Vi byter ut slitna potentiometrar mot permanenta elektromagnetiska <strong>TMR-joysticks</strong> med 6 månaders garanti!',
      btnText: isEn ? 'SEE REPAIR PRICES →' : 'SE REPARATIONSPRISER →',
    },
    pricing: {
      titleHtml: isEn ? 'Price List – <span>What do we pay?</span>' : 'Prislista – <span>Vad betalar vi?</span>',
      subtitle: isEn
        ? 'Prices below are indicative guidelines for original controllers. Final payout confirmed upon inspecting photos or testing the unit.'
        : 'Priserna nedan är vägledande riktpriser för originalkontroller. Slutligt pris bekräftas när vi sett bild eller testat enheten.',
      allModels: isEn ? 'All models' : 'Alla modeller',
      popularBadge: isEn ? '🔥 High Demand' : '🔥 Mycket efterfrågad',
      otherBadge: isEn ? '💬 Custom quote' : '💬 Diskutera pris',
      boxBroken: {
        label: isEn ? 'Defective' : 'Defekt',
        sub: isEn ? '(Stick drift / wear)' : '(Stick drift / sliten)',
        payout: isEn ? 'Cash / Transfer' : 'Kontant / Swish',
      },
      boxWorking: {
        label: isEn ? 'Working' : 'Fungerande',
        sub: isEn ? '(Good condition)' : '(Bra bruksskick)',
        payout: isEn ? 'Cash / Transfer' : 'Kontant / Swish',
      },
      boxTradein: {
        label: isEn ? 'Trade-in value' : 'Inbytesvärde',
        sub: isEn ? '(In mkFix shop)' : '(I mkFix butik)',
        payout: isEn ? 'Discount on purchase!' : 'Rabatt vid köp!',
      },
      discussPayout: isEn ? 'Discuss' : 'Diskuteras',
      currency: isEn ? 'SEK' : 'kr',
      smsOtherBtn: isEn ? '💬 CONTACT US FOR A PRICE QUOTE →' : '💬 KONTAKTA OSS FÖR PRISFÖRSLAG →',
      smsModelBtn: isEn ? 'SELL THIS MODEL (SMS) →' : 'SÄLJ DENNA MODELL (SMS) →',
      notFound: {
        title: isEn
          ? "Can't find your controller in the list? Or have a whole collection / lot?"
          : 'Hittar du inte din kontroll i listan? Eller har du en hel låda / samling?',
        desc: isEn
          ? 'We also buy other models, retro consoles, and rare accessories. Contact us with what you have and we will provide a quick offer!'
          : 'Vi köper även andra modeller, retrokonsoler och udda handkontroller. Kontakta oss med vad du har så ger vi ett snabbt prisförslag!',
        callBtn: isEn ? 'CALL 079-032 06 05' : 'RING 079-032 06 05',
      },
    },
    conditions: {
      titleHtml: isEn ? 'Which controllers <span>do we accept?</span>' : 'Vilka kontroller <span>tar vi emot?</span>',
      acceptTitle: isEn ? 'We gladly buy:' : 'Det här köper vi gärna:',
      acceptItems: [
        {
          bold: isEn ? 'Genuine controllers:' : 'Originalkontroller:',
          text: isEn ? 'Authentic Sony, Microsoft, Nintendo or officially licensed pro controllers.' : 'Äkta Sony, Microsoft, Nintendo eller officiellt licensierade pro-kontroller.',
        },
        {
          bold: isEn ? 'Stick drift:' : 'Stick drift:',
          text: isEn ? 'Controllers where sticks wander or fail to center (ideal for TMR upgrades!).' : 'Kontroller där spakarna vandrar eller inte centrerar (perfekt för TMR-byte!).',
        },
        {
          bold: isEn ? 'Worn thumb grips:' : 'Utslitna tumgrepp:',
          text: isEn ? 'Rubber caps that have cracked or peeled off.' : 'Spakgummi som spruckit eller nötts ner.',
        },
        {
          bold: isEn ? 'Loose buttons & triggers:' : 'Glappande knappar & triggers:',
          text: isEn ? 'Defective bumpers (RB/LB, R1/L1) or worn springs.' : 'Defekta bumpers (RB/LB, R1/L1) eller fjädrar.',
        },
        {
          bold: isEn ? 'Cosmetic wear:' : 'Kosmetiskt slitage:',
          text: isEn ? 'Minor scratches or normal gamer wear is completely fine.' : 'Mindre repor eller normalt spelarslitage är helt okej.',
        },
        {
          bold: isEn ? 'Fully working gear:' : 'Fungerande enheter:',
          text: isEn ? 'Controllers in mint condition yield the highest payout.' : 'Kontroller i toppskick ger högsta möjliga utbetalning.',
        },
      ],
      rejectTitle: isEn ? 'We cannot buy (or only pay parts scrap value):' : 'Det här kan vi inte köpa (eller ger reservdelspris):',
      rejectItems: [
        {
          bold: isEn ? 'Bootlegs & cheap knock-offs:' : 'Piratkopior & billiga kopior:',
          text: isEn ? 'We do not accept counterfeit controllers from Wish/Temu or cheap clones.' : 'Vi tar inte emot oäkta kontroller från Wish/Temu eller lågpriskloner.',
        },
        {
          bold: isEn ? 'Severe liquid damage:' : 'Svåra vätskeskador:',
          text: isEn ? 'Controllers soaked in coffee, soda, beer or with corroded PCBs.' : 'Kontroller dränkta i kaffe, läsk, öl eller fuktskadade moderkort.',
        },
        {
          bold: isEn ? 'Failed solder attempts:' : 'Misslyckade lödningsförsök:',
          text: isEn ? 'Burned circuit boards, ripped pads or destroyed traces from DIY soldering.' : 'Om kretskortet är sönderbränt av hemmalödning eller banor slitits loss.',
        },
        {
          bold: isEn ? 'Crushed or shattered shells/boards:' : 'Knäckta / krossade skal och kretskort:',
          text: isEn ? 'Devices that have been physically smashed or broken by blunt force.' : 'Enheter som blivit fysiskt förstörda genom våld.',
        },
      ],
    },
    contact: {
      badge: isEn ? 'GET A PRICE OFFER DIRECTLY' : 'FÅ PRISFÖRSLAG DIREKT',
      title: isEn
        ? 'Ready to sell? Reach out in whichever way suits you best!'
        : 'Redo att sälja? Hör av dig på det sätt som passar dig bäst!',
      subtitle: isEn
        ? 'Send a photo of front and back and we will confirm the payout shortly.'
        : 'Skicka ett foto på fram- och baksida så bekräftar vi priset inom kort.',
      sms: {
        title: isEn ? 'Text us directly (Fastest)' : 'SMS:a oss direkt (Snabbast)',
        desc: isEn ? 'Send photo & description to <strong>079-032 06 05</strong>. We usually answer within an hour!' : 'Skicka bild & beskrivning till <strong>079-032 06 05</strong>. Vi svarar ofta inom någon timme!',
        action: isEn ? 'Click to open SMS →' : 'Klicka för att öppna SMS →',
      },
      email: {
        title: isEn ? 'Send form via email' : 'Maila formulär',
        desc: isEn ? 'Use our simple form below or write directly to <strong>support.mkfix@gmail.com</strong>.' : 'Använd vårt enkla mailformulär nedan eller skriv till <strong>support.mkfix@gmail.com</strong>.',
        action: isEn ? 'Go to email form ↓' : 'Gå till mailformuläret ↓',
      },
      phone: {
        title: isEn ? 'Call the workshop' : 'Ring verkstan',
        desc: isEn ? 'Ask us directly over phone: <strong>079-032 06 05</strong>. Open weekdays.' : 'Fråga oss direkt över telefon: <strong>079-032 06 05</strong>. Öppet alla vardagar.',
        action: isEn ? 'Call 079-032 06 05 →' : 'Ring 079-032 06 05 →',
      },
      discord: {
        title: isEn ? 'Join our Discord' : 'Häng i vår Discord',
        desc: isEn ? 'Send a DM or ask questions in our active gaming community.' : 'Skicka ett PM eller ställ frågor i vår aktiva gaming-community.',
        action: isEn ? 'Open mkFix Discord →' : 'Öppna mkFix Discord →',
      },
      form: {
        badge: isEn ? '✉️ EMAIL FORM' : '✉️ MAILFORMULÄR',
        title: isEn ? 'Send your trade-in & sell inquiry via email' : 'Skicka din inbytes- & säljförfrågan via mail',
        subtitle: isEn
          ? 'Fill out the form and we will get back to you promptly with an offer and instructions.'
          : 'Fyll i formuläret så återkommer vi snabbt med ett prisförslag och instruktioner för inlämning eller frakt.',
        nameLabel: isEn ? 'Your name *' : 'Ditt namn *',
        namePlaceholder: isEn ? 'First and last name' : 'För- och efternamn',
        emailLabel: isEn ? 'Your email address *' : 'Din e-postadress *',
        emailPlaceholder: 'name@example.com',
        phoneLabel: isEn ? 'Phone number (optional for SMS/Swish)' : 'Telefonnummer (valfritt för SMS/Swish)',
        phonePlaceholder: isEn ? '+46... or 070-123 45 67' : '070-123 45 67 eller +46...',
        modelLabel: isEn ? 'Which controller / model? *' : 'Vilken kontroll / modell gäller det? *',
        modelPlaceholder: isEn ? 'Select model...' : 'Välj modell...',
        openedLabel: isEn
          ? 'Have you opened the device yourself or used another repairer? *'
          : 'Har du öppnat upp enheten själv eller en annan reparatör? *',
        openedPlaceholder: isEn ? 'Choose...' : 'Välj...',
        openedYes: isEn ? 'Yes' : 'Ja',
        openedNo: isEn ? 'No' : 'Nej',
        conditionLabel: isEn ? 'Condition of device *' : 'Skick på enheten *',
        conditionOptions: [
          {
            value: 'defekt-stickdrift',
            label: isEn ? 'Defective: Stick drift (sticks wander)' : 'Defekt: Stick drift (spakar vandrar)',
          },
          {
            value: 'defekt-knappar',
            label: isEn ? 'Defective: Buttons / bumpers / cosmetic wear' : 'Defekt: Knappar / bumpers / slitage',
          },
          {
            value: 'fungerande',
            label: isEn ? 'Fully working (Good condition)' : 'Fullt fungerande (Bra bruksskick)',
          },
          {
            value: 'vet-ej',
            label: isEn ? 'Not sure / Mixed condition / Multiple units' : 'Vet ej / Blandat skick / Flera enheter',
          },
        ],
        preferenceLabel: isEn ? 'What is your preference? *' : 'Vad önskar du? *',
        preferenceOptions: [
          {
            value: 'swish',
            label: isEn ? 'Payment via Swish / Bank transfer' : 'Pengar via Swish',
          },
          {
            value: 'inbyte',
            label: isEn ? 'Trade-in discount in shop (TMR controller)' : 'Inbytesrabatt i butiken (TMR-kontroll)',
          },
          {
            value: 'diskutera',
            label: isEn ? 'Want to discuss price offer first' : 'Vill diskutera prisförslag först',
          },
        ],
        messageLabel: isEn ? 'Message / Additional information:' : 'Meddelande / Ytterligare information:',
        messagePlaceholder: isEn
          ? 'E.g: I have a white PS5 controller with stick drift and a broken Xbox One controller. Looking to trade in towards a refurbished TMR unit.'
          : 'T.ex: Jag har en vit PS5-kontroll med stick drift och en defekt Xbox One-kontroll. Önskar byta in mot en renoverad TMR-kontroll.',
        photoLabel: isEn ? 'Attach photos of controller (optional, but recommended):' : 'Bifoga bild på kontrollen (valfritt, men rekommenderas):',
        photoHint: isEn
          ? 'Photos of front and back allow us to provide an exact quote immediately.'
          : 'Bilder på fram- och baksida gör att vi kan ge ett exakt prisförslag direkt.',
        submitBtn: isEn ? 'SEND INQUIRY VIA EMAIL' : 'SKICKA FÖRFRÅGAN VIA MAIL',
        sendingText: isEn ? 'Sending...' : 'Skickar...',
        errorText: isEn ? 'Something went wrong: ' : 'Något gick fel: ',
      },
    },
    faq: {
      titleHtml: isEn ? 'Frequently asked questions about <span>controller buyback</span>' : 'Vanliga frågor om <span>kontrollinköp</span>',
      items: isEn
        ? [
            {
              question: 'How do I sell my controllers to mkFix?',
              answer: 'It is super easy! 1) Check the price list above. 2) Snap a quick photo of the controller and text it to 079-032 06 05 or use our contact form. 3) Drop it off directly in Malmö or ship via PostNord (tracked). We test and transfer the payment immediately!',
            },
            {
              question: 'How does trade-in credit work in your shop?',
              answer: 'If you want to purchase a pre-modded TMR controller or parts in our shop, you get an extra high valuation for your old controller (often 50–100 SEK higher than cash payout). You get an immediate discount on your order!',
            },
            {
              question: 'What is considered a "defective" controller?',
              answer: 'Defective covers common age and wear issues like stick drift, sticky/unresponsive buttons, worn thumbsticks, loose bumpers, or depleted battery capacity. The controller must be an intact original that has not suffered heavy liquid submersion or amateur DIY soldering damage.',
            },
            {
              question: 'Do you buy controllers that suffered liquid spills or failed DIY soldering?',
              answer: 'Controllers that have been soaked in coffee, soda, or beer, or where soldering pads have been ripped off, are usually declined or purchased at a reduced scrap/parts price (30–50 SEK) on a case-by-case basis.',
            },
            {
              question: 'Do you buy counterfeit or cheap third-party knock-offs?',
              answer: 'No, we only buy original controllers from the major manufacturers (Sony, Microsoft, Nintendo) or high-end pro controllers (Scuf, Aim). We do not buy cheap clones from Wish or Temu.',
            },
            {
              question: 'Do you also buy Scuf and AimControllers?',
              answer: 'Yes! We purchase both Scuf (Reflex, Instinct, Impact etc.) and AimControllers. Both defective units with stick drift or worn sticks and fully functioning units are accepted.',
            },
            {
              question: "I don't live in Malmö – how does shipping work?",
              answer: 'You can ship your controllers to us via PostNord (we recommend tracked "Skicka Lätt" for around 59–69 SEK). If you sell 3 or more controllers, or trade them in for a new TMR controller, we often cover or subsidize the shipping!',
            },
            {
              question: 'How quickly do I get paid?',
              answer: 'For drop-offs at our workshop in Malmö, we test the controller on the spot and usually pay out within 15–30 minutes. For mail-in packages, we pay out the very same day the package arrives and passes inspection.',
            },
          ]
        : [
            {
              question: 'Hur säljer jag mina kontroller till mkFix?',
              answer: 'Det är superenkelt! 1) Kolla prislistan ovan. 2) Ta en bild på kontrollen och skicka via SMS till 079-032 06 05 eller vårt kontaktformulär. 3) Lämna in direkt i Malmö eller skicka med PostNord (spårbart). Vi testar och swishar pengarna direkt!',
            },
            {
              question: 'Hur fungerar inbytesvärde i butiken (Trade-in)?',
              answer: 'Om du vill köpa en färdigmoddad TMR-kontroll eller reservdelar i vår butik får du ett extra högt värde för din gamla kontroll (ofta 50–100 kr mer än kontantpriset). Du får ett avdrag direkt på ditt köp!',
            },
            {
              question: "Vad menas med en 'defekt' kontroll?",
              answer: 'Defekt avser vanliga ålders- och slitagefel som stick drift, glappande knappar, slitna spakhattar, glappande bumpers eller dålig batteritid. Kontrollen måste vara ett intakt original som inte utsatts för grova vätskeskador eller hemmagjorda lödningsförsök.',
            },
            {
              question: 'Köper ni kontroller som blivit vätskeskadade eller hemmalödda?',
              answer: 'Kontroller som dränkts i kaffe, läsk eller öl, eller där någon bränt kretskortet med hemmalödning, nekas oftast eller köps in till ett reducerat reservdelspris (30–50 kr) efter individuell bedömning.',
            },
            {
              question: 'Köper ni piratkopior eller tredjepartskontroller?',
              answer: 'Nej, vi köper endast originalkontroller från de stora tillverkarna (Sony, Microsoft, Nintendo). Vi köper ej billiga kopior från Wish/Temu eller enkla tredjepartsmärken.',
            },
            {
              question: 'Köper ni även Scuf- och AimControllers?',
              answer: 'Ja! Vi köper både Scuf (Reflex, Instinct, Impact m.fl.) och AimControllers. Både defekta enheter med stick drift eller slitna spakar och fullt fungerande enheter köpes.',
            },
            {
              question: 'Jag bor inte i Malmö – hur gör jag med frakten?',
              answer: 'Du kan skicka dina kontroller till oss med PostNord (vi rekommenderar \'Skicka Lätt\' som är spårbart för ca 59–69 kr). Säljer du 3 eller fler kontroller, eller byter in mot en ny TMR-kontroll, kan vi ofta bjuda på eller subventionera frakten!',
            },
            {
              question: 'Hur snabbt får jag betalt via Swish?',
              answer: 'Vid personlig inlämning i Malmö testar vi kontrollen snabbt och swishar ofta inom 15–30 minuter. Vid postförsändelse swishar vi samma dag som paketet anländer och testas i verkstaden.',
            },
          ],
    },
  };
}
