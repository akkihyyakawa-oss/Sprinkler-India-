import type { Locale } from './i18n';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqSectionCopy {
  eyebrow: string;
  headline: string;
  description: string;
  ctaPrompt: string;
  ctaButton: string;
  items: FaqItem[];
}

export const FAQ_COPY: Record<Locale, FaqSectionCopy> = {
  en: {
    eyebrow: 'Frequently Asked Questions',
    headline: 'Common questions on drip irrigation, pipe costs & sprinkler systems',
    description:
      'Clear answers on drip irrigation types, system lifespan, 300m pipe coil pricing, agricultural sprinklers, and home garden or lawn setups from The Sprinkler India.',
    ctaPrompt: 'Need a crop-specific or lawn-specific quotation?',
    ctaButton: 'Ask Our Irrigation Team',
    items: [
      {
        id: 'two-types-of-drip-irrigation',
        question: 'What are the two types of drip irrigation?',
        answer:
          'The two main types of drip irrigation are Surface Drip Irrigation and Subsurface Drip Irrigation (SDI). Surface drip places inline or online drip laterals directly on top of the soil along crop rows—ideal for sugarcane, vegetables, cotton, and orchards across Maharashtra. Subsurface drip buries the laterals below the topsoil to deliver water directly to the root zone with minimal evaporation loss.',
      },
      {
        id: 'drip-irrigation-lifespan',
        question: 'How long will drip irrigation last?',
        answer:
          'A properly installed drip irrigation system built with UV-stabilized virgin LLDPE laterals typically lasts 5 to 10+ years, while underground PVC or HDPE mainlines last 15 to 25+ years. Lifespan depends on pairing the right screen or disc filter to your well or farm pond water, maintaining operating pressure, and doing periodic lateral flushing.',
      },
      {
        id: 'is-drip-irrigation-expensive',
        question: 'Is drip irrigation expensive?',
        answer:
          'Drip irrigation requires a higher initial outlay than open flood irrigation, but it lowers water usage by 40–60%, cuts weed growth and manual watering labor, and improves fertilizer efficiency—so most farms recover the cost within 1 to 2 crop cycles. Growers in Maharashtra can also contact The Sprinkler India for technical specifications needed when exploring eligible micro-irrigation schemes.',
      },
      {
        id: 'one-drip-cost',
        question: 'How much does one drip cost?',
        answer:
          'An individual online button dripper or emitter (2 LPH, 4 LPH, or 8 LPH) generally costs around ₹2 to ₹8 per dripper depending on standard turbulent-flow vs. pressure-compensating (PC) models. For complete farm setups including mainlines, laterals, filtration, and valves, total cost typically ranges from ₹22,000 to ₹55,000+ per acre depending on crop row spacing.',
      },
      {
        id: '300-meter-drip-pipe-price',
        question: 'What is the price of a 300 meter drip pipe?',
        answer:
          'A standard 300 meter coil of 16 mm UV-stabilized virgin LLDPE inline drip lateral pipe (with 40 cm or 50 cm emitter spacing) typically costs between ₹1,800 and ₹3,200 in India depending on wall thickness (gauge/Class II or III) and discharge rate. Plain 16 mm LLDPE lateral coils without built-in emitters generally cost around ₹1,500 to ₹2,500 per 300 m coil.',
      },
      {
        id: 'sprinkler-india-price',
        question: 'What sprinkler india price?',
        answer:
          'At The Sprinkler India, indicative prices start around ₹180–₹450 for mini-sprinkler assemblies and ₹350–₹850 for heavy-duty brass impact sprinkler nozzles. Complete 1-acre portable HDPE sprinkler pipe sets (63 mm or 75 mm quick-coupled pipes with risers and nozzles) typically range from ₹18,000 to ₹38,000. Call or WhatsApp +91 98671 36886 for today’s exact farm quotation.',
      },
      {
        id: 'where-sprinkler-irrigation-used-india',
        question: 'Where is sprinkler irrigation used in India?',
        answer:
          'Sprinkler irrigation is widely used across Maharashtra (Nashik, Pune, Ahilyanagar, Satara, Marathwada, and Vidarbha), Goa, Madhya Pradesh, Rajasthan, Gujarat, Haryana, Punjab, and Karnataka. It is especially effective for close-growing field crops like wheat, onion, garlic, soybean, gram, groundnut, and leafy vegetables, as well as undulating or sandy soils.',
      },
      {
        id: 'water-sprinkler-home-garden',
        question: 'Water Sprinkler for home garden',
        answer:
          'For home gardens, flower beds, kitchen gardens, and terrace planters, The Sprinkler India recommends low-pressure 360° or 180° micro-sprinkler spray jets, misting nozzles, or compact rotary garden sprinklers connected via a 16 mm or 25 mm LDPE/HDPE line. They deliver gentle, even moisture without washing away topsoil or damaging tender plants.',
      },
      {
        id: 'sprinkler-india-for-lawn',
        question: 'What sprinkler india for lawn?',
        answer:
          'For residential, society, and commercial lawns, pop-up turf sprinklers (90°, 180°, or 360° fan spray heads for compact lawns and gear-driven rotary pop-up sprinklers for larger open turf) work best. Pop-up heads stay flush below grass height when idle—safe for foot traffic and lawn mowing—and rise automatically under water pressure for uniform lawn coverage.',
      },
    ],
  },
  mr: {
    eyebrow: 'नेहमी विचारले जाणारे प्रश्न (FAQ)',
    headline: 'ठिबक सिंचन, ३०० मी. पाईप दर आणि स्प्रिंकलर प्रणालीबद्दल महत्त्वाची माहिती',
    description:
      'ठिबक सिंचनाचे प्रकार, आयुष्यमान, पाईप व ड्रीपर खर्च, शेती व घरगुती बागेसाठी स्प्रिंकलर निवड याबद्दल द स्प्रिंकलर इंडियाकडून स्पष्ट उत्तरे.',
    ctaPrompt: 'तुमच्या पिकासाठी किंवा लॉनसाठी अचूक दरपत्रक हवे आहे का?',
    ctaButton: 'सिंचन तज्ज्ञांशी बोला',
    items: [
      {
        id: 'two-types-of-drip-irrigation',
        question: 'ठिबक सिंचनाचे दोन प्रमुख प्रकार कोणते आहेत? (What are the two types of drip irrigation?)',
        answer:
          'ठिबक सिंचनाचे दोन प्रमुख प्रकार म्हणजे सरफेस ठिबक सिंचन (Surface Drip) आणि सबसरफेस ठिबक सिंचन (Subsurface Drip). सरफेस ठिबकमध्ये इनलाईन किंवा ऑनलाईन नळ्या जमिनीवर पिकांच्या ओळीलगत टाकल्या जातात — जे ऊस, भाजीपाला, कापूस व फळबागांसाठी लोकप्रिय आहे. सबसरफेस ठिबकमध्ये नळ्या मातीखाली गाडून थेट मुळांना पाणी दिले जाते.',
      },
      {
        id: 'drip-irrigation-lifespan',
        question: 'ठिबक सिंचन प्रणाली किती वर्षे टिकते? (How long will drip irrigation last?)',
        answer:
          'चांगल्या दर्जाच्या यूव्ही-स्थिर व्हर्जिन LLDPE नळ्यांची ठिबक प्रणाली सामान्यतः ५ ते १०+ वर्षे टिकते, तर जमिनीखालील PVC किंवा HDPE मेनलाईन १५ ते २५+ वर्षे चालते. योग्य स्क्रीन किंवा डिस्क फिल्टर वापरल्यास आणि वेळोवेळी लॅटरल फ्लशिंग केल्यास आयुष्य अधिक वाढते.',
      },
      {
        id: 'is-drip-irrigation-expensive',
        question: 'ठिबक सिंचन खूप महाग असते का? (Is drip irrigation expensive?)',
        answer:
          'मोकळ्या पाटाच्या पाण्याच्या तुलनेत सुरुवातीचा खर्च थोडा जास्त वाटतो, परंतु ठिबकमुळे ४०–६०% पाण्याची बचत होते, तण व मजुरी कमी होते आणि खतांचा कार्यक्षम वापर होऊन १ ते २ हंगामांत खर्च वसूल होतो. महाराष्ट्रातील शेतकऱ्यांना अनुदान प्रक्रियेसाठी आवश्यक तांत्रिक कोटेशन व स्पेसिफिकेशन सहाय्यही आम्ही देतो.',
      },
      {
        id: 'one-drip-cost',
        question: 'एका ड्रीपरची किंमत किती असते? (How much does one drip cost?)',
        answer:
          'एका स्वतंत्र ऑनलाईन ड्रीपरची (२, ४ किंवा ८ LPH) किंमत सामान्यतः ₹२ ते ₹८ दरम्यान असते (साधा ड्रीपर विरुद्ध प्रेशर कॉम्पेंसेटिंग PC ड्रीपरनुसार). मेनलाईन, लॅटरल, फिल्टर आणि व्हॉल्व्हसह संपूर्ण शेती ठिबक संचाचा खर्च पीक अंतरानुसार साधारण ₹२२,००० ते ₹५५,०००+ प्रति एकर येतो.',
      },
      {
        id: '300-meter-drip-pipe-price',
        question: '३०० मीटर ठिबक पाईप कॉइलची किंमत किती असते? (What is the price of a 300 meter drip pipe?)',
        answer:
          '१६ मिमी यूव्ही-स्थिर व्हर्जिन LLDPE इनलाईन ठिबक पाईपच्या ३०० मीटर बंडलची किंमत गेज/भिंतीची जाडी आणि ड्रीपर अंतरानुसार भारतात साधारण ₹१,८०० ते ₹३,२०० दरम्यान असते. साध्या १६ मिमी प्लेन लॅटरल कॉइलचा दर ₹१,५०० ते ₹२,५०० च्या आसपास असतो. अद्ययावत दरासाठी +91 98671 36886 वर संपर्क साधा.',
      },
      {
        id: 'sprinkler-india-price',
        question: 'द स्प्रिंकलर इंडियाचे स्प्रिंकलर दर काय आहेत? (What sprinkler india price?)',
        answer:
          'द स्प्रिंकलर इंडियाकडे मिनी-स्प्रिंकलर संच सुमारे ₹१८०–₹४५० पासून आणि हेवी-ड्युटी ब्रास इम्पॅक्ट स्प्रिंकलर नोझल्स ₹३५०–₹८५० पासून उपलब्ध आहेत. १ एकराचा संपूर्ण पोर्टेबल HDPE स्प्रिंकलर पाईप सेट साधारण ₹१८,००० ते ₹३८,००० दरम्यान पडतो. अचूक कोटेशनसाठी कॉल किंवा व्हॉट्सॲप करा.',
      },
      {
        id: 'where-sprinkler-irrigation-used-india',
        question: 'भारतात तुषार सिंचन कोठे वापरले जाते? (Where is sprinkler irrigation used in India?)',
        answer:
          'महाराष्ट्रात (नाशिक, पुणे, अहिल्यानगर, सातारा, कोकण व मराठवाडा) तसेच गोवा, मध्य प्रदेश, राजस्थान, गुजरात, हरियाणा, पंजाब आणि कर्नाटकमध्ये तुषार सिंचन मोठ्या प्रमाणावर वापरले जाते. कांदा, लसूण, गहू, सोयाबीन, हरभरा, भुईमूग व भाजीपाला तसेच उंच-सखल वा रेताड जमिनीसाठी हे अत्यंत उपयुक्त ठरते.',
      },
      {
        id: 'water-sprinkler-home-garden',
        question: 'घरगुती बागेसाठी कोणता वॉटर स्प्रिंकलर चांगला असतो? (Water Sprinkler for home garden)',
        answer:
          'घरगुती बाग, कुंड्या, परसबाग किंवा टेरेस गार्डनसाठी १६/२५ मिमी पाईपला जोडता येणारे ३६०°/१८०° मायक्रो-स्प्रिंकलर स्प्रे जेट्स, मिस्टिंग नोझल्स किंवा छोटे रोटरी गार्डन स्प्रिंकलर सर्वोत्तम ठरतात. यामुळे माती न वाहता रोपांना हलक्या पावसाप्रमाणे पाणी मिळते.',
      },
      {
        id: 'sprinkler-india-for-lawn',
        question: 'लॉनसाठी कोणता स्प्रिंकलर वापरावा? (What sprinkler india for lawn?)',
        answer:
          'बंगले, सोसायटी किंवा मोठ्या लॉनसाठी जमिनीत बसणारे पॉप-अप स्प्रिंकलर (Pop-up Fan Spray किंवा Gear-Driven Rotary Pop-up) सर्वोत्तम असतात. पाणी बंद असताना हे गवताखाली राहतात आणि दाब सुरू होताच वर येऊन संपूर्ण लॉनवर समप्रमाणात पाणी फवारतात.',
      },
    ],
  },
  hi: {
    eyebrow: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
    headline: 'ड्रिप सिंचाई, 300 मीटर पाइप कीमत और स्प्रिंकलर सिस्टम के बारे में सामान्य सवाल',
    description:
      'ड्रिप सिंचाई के प्रकार, जीवनकाल, 300m पाइप व ड्रिपर खर्च, खेत के स्प्रिंकलर और होम गार्डन व लॉन सेटअप पर द स्प्रिंकलर इंडिया से स्पष्ट जानकारी।',
    ctaPrompt: 'क्या आपको अपनी फसल या लॉन के लिए सटीक कोटेशन चाहिए?',
    ctaButton: 'हमारी सिंचाई टीम से पूछें',
    items: [
      {
        id: 'two-types-of-drip-irrigation',
        question: 'ड्रिप सिंचाई के दो प्रकार कौन-से हैं? (What are the two types of drip irrigation?)',
        answer:
          'ड्रिप सिंचाई के दो मुख्य प्रकार हैं: सरफेस ड्रिप सिंचाई (Surface Drip) और सब-सरफेस ड्रिप सिंचाई (Subsurface Drip / SDI)। सरफेस ड्रिप में इनलाइन या ऑनलाइन पाइप मिट्टी की सतह पर फसल की कतारों के साथ बिछाए जाते हैं (गन्ना, सब्जी, कपास, बागवानी के लिए उपयुक्त)। सब-सरफेस ड्रिप में पाइप मिट्टी के नीचे बिछाकर सीधे जड़ों तक पानी पहुंचाया जाता है।',
      },
      {
        id: 'drip-irrigation-lifespan',
        question: 'ड्रिप सिंचाई सिस्टम कितने साल तक चलता है? (How long will drip irrigation last?)',
        answer:
          'यूवी-स्थिर वर्जिन LLDPE लैटरल से बना ड्रिप सिस्टम सामान्यतः 5 से 10+ साल तक चलता है, जबकि भूमिगत PVC या HDPE मेनलाइन 15 से 25+ साल तक चलती है। पानी के अनुसार सही स्क्रीन या डिस्क फिल्टर लगाने और नियमित फ्लशिंग करने से सिस्टम की उम्र बढ़ती है।',
      },
      {
        id: 'is-drip-irrigation-expensive',
        question: 'क्या ड्रिप सिंचाई महंगी होती है? (Is drip irrigation expensive?)',
        answer:
          'खुली सिंचाई की तुलना में शुरुआती खर्च थोड़ा अधिक लगता है, लेकिन ड्रिप से 40–60% पानी की बचत होती है, मजदूरी और खरपतवार कम होते हैं, और खाद की बचत से अधिकांश किसान 1 से 2 फसल चक्र में लागत निकाल लेते हैं। महाराष्ट्र के किसान पात्र सूक्ष्म सिंचाई योजनाओं के तकनीकी कोटेशन के लिए भी हमसे संपर्क कर सकते हैं।',
      },
      {
        id: 'one-drip-cost',
        question: 'एक ड्रिपर की कीमत कितनी होती है? (How much does one drip cost?)',
        answer:
          'एक अलग ऑनलाइन बटन ड्रिपर (2, 4 या 8 LPH) की कीमत मॉडल (सामान्य बनाम प्रेशर-कम्पेन्सेटिंग PC) के अनुसार लगभग ₹2 से ₹8 प्रति ड्रिपर होती है। मेनलाइन, लैटरल, फिल्टर और वाल्व सहित पूरे खेत के ड्रिप सेटअप की लागत फसल दूरी के अनुसार लगभग ₹22,000 से ₹55,000+ प्रति एकड़ आती है।',
      },
      {
        id: '300-meter-drip-pipe-price',
        question: '300 मीटर ड्रिप पाइप की कीमत क्या है? (What is the price of a 300 meter drip pipe?)',
        answer:
          '16 मिमी यूवी-स्थिर वर्जिन LLDPE इनलाइन ड्रिप लैटरल के 300 मीटर कॉइल की कीमत वॉल थिकनेस (गेज) और ड्रिपर स्पेसिंग के अनुसार भारत में लगभग ₹1,800 से ₹3,200 तक होती है। बिना ड्रिपर वाले 16 मिमी प्लेन लैटरल कॉइल ₹1,500 से ₹2,500 के आसपास मिलते हैं। ताजा थोक रेट के लिए +91 98671 36886 पर संपर्क करें।',
      },
      {
        id: 'sprinkler-india-price',
        question: 'द स्प्रिंकलर इंडिया के स्प्रिंकलर की कीमत क्या है? (What sprinkler india price?)',
        answer:
          'द स्प्रिंकलर इंडिया में मिनी-स्प्रिंकलर किट लगभग ₹180–₹450 से और हैवी-ड्यूटी ब्रास इम्पैक्ट स्प्रिंकलर नोज़ल ₹350–₹850 से शुरू होते हैं। 1 एकड़ के लिए पूरा पोर्टेबल HDPE स्प्रिंकलर पाइप सेट आमतौर पर ₹18,000 से ₹38,000 के बीच आता है। सटीक कोटेशन के लिए हमें कॉल या व्हाट्सएप करें।',
      },
      {
        id: 'where-sprinkler-irrigation-used-india',
        question: 'भारत में स्प्रिंकलर सिंचाई कहां उपयोग की जाती है? (Where is sprinkler irrigation used in India?)',
        answer:
          'भारत में स्प्रिंकलर सिंचाई महाराष्ट्र (नासिक, पुणे, अहिल्यानगर, सतारा, कोंकण और मराठवाड़ा), गोवा, मध्य प्रदेश, राजस्थान, गुजरात, हरियाणा, पंजाब और कर्नाटक में बड़े पैमाने पर उपयोग होती है। यह प्याज, लहसुन, गेहूं, सोयाबीन, चना, मूंगफली, सब्जियों और ऊंची-नीची या रेतीली जमीन के लिए बहुत कारगर है।',
      },
      {
        id: 'water-sprinkler-home-garden',
        question: 'होम गार्डन के लिए कौन सा वॉटर स्प्रिंकलर सही है? (Water Sprinkler for home garden)',
        answer:
          'घर के बगीचे, फूलों की क्यारियों, किचन गार्डन और टेरेस गार्डन के लिए 16/25 मिमी पाइप या नल से जुड़ने वाले 360°/180° माइक्रो-स्प्रिंकलर स्प्रे जेट, मिस्टर नोज़ल या छोटे रोटरी गार्डन स्प्रिंकलर सबसे अच्छे रहते हैं। ये मिट्टी बहाए बिना पौधों को हल्की और समान नमी देते हैं।',
      },
      {
        id: 'sprinkler-india-for-lawn',
        question: 'लॉन के लिए कौन सा स्प्रिंकलर सिस्टम उपयोग करें? (What sprinkler india for lawn?)',
        answer:
          'घरेलू या कमर्शियल लॉन के लिए पॉप-अप टर्फ स्प्रिंकलर (छोटे लॉन के लिए 90°/180°/360° पॉप-अप स्प्रे और बड़े लॉन के लिए गियर-ड्रिवेन रोटर पॉप-अप स्प्रिंकलर) सबसे उपयुक्त हैं। ये बंद रहने पर घास के नीचे छिपे रहते हैं और पानी चालू होते ही ऊपर आकर पूरे लॉन में एक समान सिंचाई करते हैं।',
      },
    ],
  },
};

export interface FaqJsonLdSchema {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  mainEntity: {
    '@type': 'Question';
    name: string;
    acceptedAnswer: {
      '@type': 'Answer';
      text: string;
    };
  }[];
}

export function buildFaqJsonLd(locale: Locale = 'en'): FaqJsonLdSchema {
  const items = FAQ_COPY[locale].items;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
