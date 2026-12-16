import type {
  CropType,
  IrrigationRecommendation,
  PlannerInput,
  SoilType,
  WaterSourceType,
} from './irrigation-planner';
import type { IrrigationProduct, ProductCategoryId } from './products-data';
import type { EnquiryFieldErrors } from './validation';

export type Locale = 'en' | 'mr' | 'hi';

export interface LocaleOption {
  id: Locale;
  shortLabel: string;
  nativeLabel: string;
  htmlLang: string;
}

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { id: 'en', shortLabel: 'EN', nativeLabel: 'English', htmlLang: 'en' },
  { id: 'mr', shortLabel: 'मराठी', nativeLabel: 'मराठी', htmlLang: 'mr' },
  { id: 'hi', shortLabel: 'हिन्दी', nativeLabel: 'हिन्दी', htmlLang: 'hi' },
] as const;

export function parseLocale(raw: string | null | undefined): Locale {
  if (raw === 'mr' || raw === 'hi' || raw === 'en') return raw;
  return 'en';
}

export interface TranslationDictionary {
  brand: {
    tagline: string;
    locationShort: string;
    address: string;
    businessHours: string;
    servingMaharashtra: string;
  };
  nav: {
    home: string;
    about: string;
    products: string;
    services: string;
    contact: string;
    requestQuote: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  footer: {
    summary: string;
    whatsappEnquiry: string;
    companyHeading: string;
    productRangeHeading: string;
    officeHeading: string;
    rightsReserved: string;
    whatsappPrefill: string;
  };
  whatsappFloat: {
    enquiryLabel: string;
    whatsappLabel: string;
    quickMessage: string;
  };
  categories: Record<
    ProductCategoryId,
    { name: string; shortName: string; description: string }
  >;
  home: {
    heroHeadline: string;
    heroDescription: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    rangeEyebrow: string;
    rangeHeadline: string;
    viewFullCatalog: string;
    dripMeta: string;
    exploreDrip: string;
    sprinklerMeta: string;
    exploreSprinklers: string;
    categoryLabel: string;
    viewProducts: string;
    beyondEyebrow: string;
    beyondHeadline: string;
    beyondDescription: string;
    exploreServices: string;
    coreServices: { num: string; title: string; summary: string }[];
    pillars: { title: string; body: string }[];
    ctaEyebrow: string;
    ctaHeadline: string;
    ctaDescription: string;
    ctaConsultation: string;
    ctaWhatsApp: string;
    whatsappMessage: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    intro: string;
    visionLabel: string;
    visionTitle: string;
    visionBody: string;
    missionLabel: string;
    missionTitle: string;
    missionBody: string;
    standardsEyebrow: string;
    standardsHeadline: string;
    qualityPillars: { title: string; detail: string }[];
    howWeWorkEyebrow: string;
    howWeWorkHeadline: string;
    howWeWorkBody: string;
    browseProducts: string;
    talkOnWhatsApp: string;
    whatsappMessage: string;
    workflowSteps: { step: string; title: string; body: string }[];
  };
  productsPage: {
    eyebrow: string;
    headline: string;
    description: string;
    plannerLink: string;
  };
  catalog: {
    allProducts: string;
    searchPlaceholder: string;
    searchAria: string;
    catalogueSummary: string;
    enquiryList: string;
    showingPrefix: string;
    productSingular: string;
    productPlural: string;
    inCategoryPrefix: string;
    resetFilters: string;
    emptyTitle: string;
    emptyDescription: string;
    showAllProducts: string;
    idealFor: string;
    addedToList: string;
    addToEnquiry: string;
    specsButton: string;
    technicalSpecs: string;
    keyHighlights: string;
    recommendedCrops: string;
    addToEnquiryList: string;
    enquireOnWhatsApp: string;
    closeSpecs: string;
  };
  planner: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCrop: string;
    farmArea: string;
    acreSingular: string;
    acrePlural: string;
    acreShort: string;
    soilProfile: string;
    waterSource: string;
    suggestedZones: string;
    zoneSingular: string;
    zonePlural: string;
    layoutSpacing: string;
    emitterSizing: string;
    pipeSizing: string;
    filtrationLabel: string;
    agronomicNoteLabel: string;
    matchingComponents: string;
    sendToForm: string;
    kitAdded: string;
    addKitToList: string;
    whatsappPlan: string;
    crops: Record<CropType, { label: string; regionNote: string }>;
    soils: Record<SoilType, string>;
    waterSources: Record<WaterSourceType, string>;
    systemBadges: Record<IrrigationRecommendation['systemBadge'], string>;
  };
  services: {
    eyebrow: string;
    headline: string;
    description: string;
    items: {
      number: string;
      category: string;
      title: string;
      description: string;
      deliverables: string[];
    }[];
    bookingTitle: string;
    bookingDescription: string;
    openEnquiryForm: string;
    chatWhatsApp: string;
    callUs: string;
    whatsappMessage: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    description: string;
    directChannelsTitle: string;
    phoneEnquiry: string;
    whatsappDirect: string;
    startWhatsAppChat: string;
    emailLabel: string;
    officeAddressLabel: string;
    workingHoursLabel: string;
    whatsappNow: string;
    callDirectly: string;
    coverageTitle: string;
    coverageDescription: string;
    districts: string[];
    otherDistrict: string;
    whatsappMessage: string;
    formTitle: string;
    formDescription: string;
    shortlistedAttached: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailFieldLabel: string;
    optionalTag: string;
    districtLabel: string;
    acresLabel: string;
    acresPlaceholder: string;
    cropLabel: string;
    cropPlaceholder: string;
    interestLabel: string;
    interestOptions: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submittingLabel: string;
    submitLabel: string;
    receivedBadge: string;
    thankYouTitle: string;
    referencePrefix: string;
    contactBackPrefix: string;
    duringHoursPrefix: string;
    sendFasterWhatsApp: string;
    submitAnother: string;
    networkError: string;
    validationErrors: Partial<Record<keyof EnquiryFieldErrors, string>>;
  };
  drawer: {
    title: string;
    itemSingular: string;
    itemPlural: string;
    shortlistedSuffix: string;
    closeAria: string;
    emptyTitle: string;
    emptyDescription: string;
    browseProducts: string;
    unitsLabel: string;
    sendWhatsApp: string;
    completeForm: string;
    downloadList: string;
    clearList: string;
    whatsappHeader: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    brand: {
      tagline: 'Smart Irrigation. Better Farming.',
      locationShort: 'Maharashtra, India',
      address:
        'Samarth Krupa Chawl, Room No. 06, Near DHP Imperial, Dombivli (East), Maharashtra 421201, India',
      businessHours: 'Monday – Saturday, 9:00 AM – 6:30 PM IST',
      servingMaharashtra: 'Serving Agricultural Growers Across Maharashtra, India',
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      products: 'Products',
      services: 'Services',
      contact: 'Contact Us',
      requestQuote: 'Request Quote',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    footer: {
      summary:
        'Modern agricultural drip irrigation, sprinkler systems, pipes, filtration, and farm layout planning engineered for growers across Maharashtra, India.',
      whatsappEnquiry: 'WhatsApp Enquiry',
      companyHeading: 'Company',
      productRangeHeading: 'Product Range',
      officeHeading: 'Maharashtra Office',
      rightsReserved: 'All rights reserved.',
      whatsappPrefill:
        'Hello The Sprinkler India, I visited sprinklerindia.com and would like to discuss irrigation systems for my farm.',
    },
    whatsappFloat: {
      enquiryLabel: 'Enquiry',
      whatsappLabel: 'WhatsApp',
      quickMessage:
        'Hello The Sprinkler India, I would like information on drip & sprinkler irrigation systems.',
    },
    categories: {
      drip: {
        name: 'Drip Irrigation Systems',
        shortName: 'Drip Systems',
        description:
          'Precision inline and online root-zone watering systems engineered for uniform discharge across varied field slopes.',
      },
      sprinkler: {
        name: 'Sprinkler Irrigation Systems',
        shortName: 'Sprinklers',
        description:
          'Impact sprinklers, rain guns, and micro-sprinklers delivering balanced overhead moisture for field and vegetable crops.',
      },
      pipes: {
        name: 'Irrigation Pipes',
        shortName: 'Irrigation Pipes',
        description:
          'UV-stabilized HDPE coils, rigid PVC mainlines, and flexible delivery pipes built for Maharashtra summers and field pressure.',
      },
      filters: {
        name: 'Filtration & Fertigation',
        shortName: 'Filters',
        description:
          'Screen, disc, and hydrocyclone filters paired with venturi injectors to prevent emitter clogging and nourish crops cleanly.',
      },
      connectors: {
        name: 'Connectors & Fittings',
        shortName: 'Connectors',
        description:
          'Leak-resistant grommet take-offs, barbed joiners, elbows, tees, and compression fittings for rapid field assembly.',
      },
      accessories: {
        name: 'Agricultural Accessories',
        shortName: 'Accessories',
        description:
          'Air release valves, flush valves, pressure gauges, punch tools, and risers that protect system longevity and pressure balance.',
      },
    },
    home: {
      heroHeadline:
        'Precision drip and sprinkler systems engineered for modern Indian farms.',
      heroDescription:
        "The Sprinkler India supplies UV-stabilized drip laterals, heavy-duty brass and mini sprinklers, HDPE/PVC irrigation pipes, and filtration assemblies tailored for Maharashtra's crops and water conditions.",
      heroPrimaryCta: 'Explore Irrigation Products',
      heroSecondaryCta: 'Plan Your Farm System',
      rangeEyebrow: 'Complete Agricultural Irrigation Range',
      rangeHeadline: 'Every component from pump header to root zone',
      viewFullCatalog: 'View full technical catalog',
      dripMeta: 'Root-Zone Micro-Irrigation · Sugarcane · Orchards · Cotton',
      exploreDrip: 'Explore drip systems',
      sprinklerMeta: 'Overhead Coverage · Onion · Wheat · Soybean · Pulses',
      exploreSprinklers: 'Explore sprinkler sets',
      categoryLabel: 'Category',
      viewProducts: 'View products',
      beyondEyebrow: 'Beyond Hardware Supply',
      beyondHeadline: 'Practical field engineering built around your water source',
      beyondDescription:
        'A good irrigation setup starts with hydraulic accuracy, not guesswork. As a dedicated Maharashtra agricultural irrigation business, we help farmers match pipe diameters, emitter spacing, and filtration capacity to real field slopes and borewell output.',
      exploreServices: 'Explore all farm services',
      coreServices: [
        {
          num: '01.',
          title: 'Farm Hydraulic Survey & Layout Design',
          summary:
            'Plot-level pressure, slope, and crop-row assessment to design balanced drip or sprinkler blocks before you buy a single meter of pipe.',
        },
        {
          num: '02.',
          title: 'Drip & Sprinkler System Supply and Installation',
          summary:
            'Complete mainline trenching guidance, sub-main assembly, lateral laying, and pressure testing so every row receives uniform discharge.',
        },
        {
          num: '03.',
          title: 'Filtration & Fertigation Integration',
          summary:
            'Matching screen or disc filters and venturi fertilizer injectors to your borewell, open well, or farm pond water quality.',
        },
        {
          num: '04.',
          title: 'Maintenance Support & Genuine Spare Parts',
          summary:
            'Ongoing availability of grommets, joiners, flush valves, nozzles, and filter cartridges across Maharashtra.',
        },
      ],
      pillars: [
        {
          title: 'Water-Conscious Design',
          body: 'Targeted drip and low-evaporation sprinkler layouts engineered to make every liter from your well or farm pond work harder across summer cycles.',
        },
        {
          title: 'Virgin UV-Stabilized Materials',
          body: 'Laterals, fittings, and HDPE/PVC pipes selected for resistance against harsh Deccan sunlight, field pressure surges, and soluble fertilizers.',
        },
        {
          title: 'Direct Maharashtra Support',
          body: 'Straightforward quotes, transparent bills of materials, and direct phone or WhatsApp access to our irrigation team—no middlemen confusion.',
        },
      ],
      ctaEyebrow: 'Speak With The Sprinkler India',
      ctaHeadline: 'Ready to plan drip or sprinkler irrigation for your next season?',
      ctaDescription:
        'Share your crop, farm acreage, and district in Maharashtra. We will prepare a clear product recommendation and itemized quotation.',
      ctaConsultation: 'Request Free Consultation',
      ctaWhatsApp: 'WhatsApp Now',
      whatsappMessage:
        'Hello The Sprinkler India, I would like to discuss drip or sprinkler irrigation options for my farm in Maharashtra.',
    },
    about: {
      eyebrow: 'About The Sprinkler India · Maharashtra, India',
      headline:
        'Built for modern Maharashtra agriculture, grounded in hydraulic precision.',
      intro:
        'The Sprinkler India is a newly established agricultural irrigation venture based in Maharashtra, created with one practical purpose: making dependable drip irrigation, sprinkler systems, pipes, and filtration straightforward for farmers to plan, purchase, and maintain.',
      visionLabel: 'Our Vision',
      visionTitle: 'Smart Irrigation. Better Farming.',
      visionBody:
        'To help growers across Maharashtra transition confidently from water-intensive flood irrigation to precision drip and sprinkler systems that conserve groundwater, reduce manual labor, and nurture healthier yields across every acre.',
      missionLabel: 'Our Mission',
      missionTitle: 'Reliable Hardware Backed by Clear Advice',
      missionBody:
        'To supply rigorously specified micro-irrigation hardware, filtration units, and pipes paired with transparent agronomic guidance—so every farmer, whether cultivating one acre of vegetables or twenty acres of sugarcane, gets a system engineered to last.',
      standardsEyebrow: 'Our Engineering Standards',
      standardsHeadline: 'How we uphold quality from day one',
      qualityPillars: [
        {
          title: 'Virgin UV-Stabilized Polymers',
          detail:
            'Every inline lateral, LDPE coil, and barbed fitting is specified with UV-stabilized virgin resin to withstand intense Maharashtra summer heat without brittle cracking.',
        },
        {
          title: 'Hydraulic Uniformity First',
          detail:
            'We size mainlines, sub-mains, and pressure compensating emitters around your actual pump pressure and plot slope so end-of-row crops receive the same water as the front row.',
        },
        {
          title: 'Filtration Matched to Local Water',
          detail:
            'Borewell sediment, open-well silt, and farm-pond algae require distinct filtration strategies. We specify screen or disc filtration cleanly to prevent emitter blockage.',
        },
        {
          title: 'Honest, Transparent Bills of Materials',
          detail:
            'As a focused new agritech venture, we earn trust through clear component pricing, zero hidden substitutions, and dependable spare-part continuity.',
        },
      ],
      howWeWorkEyebrow: 'How We Work',
      howWeWorkHeadline:
        'A clear, farmer-first process from enquiry to first irrigation run',
      howWeWorkBody:
        "Because we are building long-term relationships across Maharashtra's farming communities, every single installation and spare-part order gets direct attention from our core team.",
      browseProducts: 'Browse Products',
      talkOnWhatsApp: 'Talk on WhatsApp',
      whatsappMessage:
        'Hello The Sprinkler India, I read about your company on sprinklerindia.com and would like to connect.',
      workflowSteps: [
        {
          step: '01.',
          title: 'Understand Your Farm & Crop',
          body: 'We start with your crop spacing, acreage, soil texture, water source, and pump horsepower.',
        },
        {
          step: '02.',
          title: 'Itemized System Recommendation',
          body: 'You receive a clear breakdown of pipes, laterals or sprinklers, filtration, valves, and accessories—nothing unnecessary.',
        },
        {
          step: '03.',
          title: 'Guided Supply & Field Setup',
          body: 'We coordinate timely dispatch across Maharashtra districts and guide pressure-tested field assembly.',
        },
        {
          step: '04.',
          title: 'Seasonal Flushing & Spare Parts Support',
          body: 'Direct phone and WhatsApp access whenever you need replacement grommets, nozzles, filter rings, or expansion laterals.',
        },
      ],
    },
    productsPage: {
      eyebrow: 'Agricultural Irrigation Catalog',
      headline:
        'Drip systems, sprinklers, pipes, filters, and precision fittings',
      description:
        'Inspect technical parameters, shortlist multiple components into your Enquiry List, or message us directly on WhatsApp for farm-specific pricing.',
      plannerLink: 'Not sure what fits your crop? Use Farm Planner',
    },
    catalog: {
      allProducts: 'All Products',
      searchPlaceholder: 'Search pipes, crops, SKU...',
      searchAria: 'Search irrigation products',
      catalogueSummary: 'Catalogue Summary',
      enquiryList: 'Enquiry List',
      showingPrefix: 'Showing',
      productSingular: 'product',
      productPlural: 'products',
      inCategoryPrefix: 'in',
      resetFilters: 'Reset filters',
      emptyTitle: 'No matching irrigation products found',
      emptyDescription:
        'Try searching by crop name (such as Sugarcane, Onion, or Grapes) or reset your category filter.',
      showAllProducts: 'Show All Products',
      idealFor: 'Ideal for:',
      addedToList: 'Added to List',
      addToEnquiry: 'Add to Enquiry',
      specsButton: 'Specs',
      technicalSpecs: 'Technical Specifications',
      keyHighlights: 'Key Engineering Highlights',
      recommendedCrops: 'Recommended Crops:',
      addToEnquiryList: 'Add to Enquiry List',
      enquireOnWhatsApp: 'Enquire on WhatsApp',
      closeSpecs: 'Close specifications modal',
    },
    planner: {
      eyebrow: 'Interactive System Advisor',
      headline: 'Plan the right irrigation system for your Maharashtra farm',
      description:
        'Select your crop, acreage, soil type, and water source to get practical spacing, mainline sizing, and filtration guidance before requesting a quotation.',
      primaryCrop: 'Primary Crop',
      farmArea: 'Farm Area (Acres)',
      acreSingular: 'Acre',
      acrePlural: 'Acres',
      acreShort: 'ac',
      soilProfile: 'Soil Profile',
      waterSource: 'Water Source',
      suggestedZones: 'Suggested Zones',
      zoneSingular: 'Zone',
      zonePlural: 'Zones',
      layoutSpacing: 'Field Layout & Spacing',
      emitterSizing: 'Emitter / Sprinkler Sizing',
      pipeSizing: 'Indicative Pipe Sizing',
      filtrationLabel: 'Recommended Filtration',
      agronomicNoteLabel: 'Agronomic note:',
      matchingComponents: 'Matching The Sprinkler India Components',
      sendToForm: 'Send Plan to Enquiry Form',
      kitAdded: 'Kit Added',
      addKitToList: 'Add Kit to List',
      whatsappPlan: 'WhatsApp This Plan',
      crops: {
        sugarcane: { label: 'Sugarcane', regionNote: 'Western Maharashtra & Kolhapur belt' },
        grapes: { label: 'Grapes', regionNote: 'Nashik, Sangli & Pune vineyards' },
        pomegranate: { label: 'Pomegranate', regionNote: 'Solapur, Nashik & Ahmednagar' },
        onion: { label: 'Onion & Garlic', regionNote: 'Nashik, Pune & Ahmednagar' },
        cotton: { label: 'Cotton', regionNote: 'Jalgaon, Marathwada & Vidarbha' },
        banana: { label: 'Banana', regionNote: 'Jalgaon & Solapur plantations' },
        vegetables: {
          label: 'Vegetables (Tomato, Chilli, Okra)',
          regionNote: 'All Maharashtra districts',
        },
        'wheat-soybean': {
          label: 'Soybean, Wheat & Pulses',
          regionNote: 'Broad-acre field crops',
        },
      },
      soils: {
        'light-sandy': 'Light / Murum / Sandy Soil',
        'medium-black': 'Medium Black Cotton Soil',
        'heavy-clay': 'Deep Heavy Black Clay',
      },
      waterSources: {
        borewell: 'Borewell (Clean / Mineral Water)',
        'open-well': 'Open Agricultural Well',
        'farm-pond-canal': 'Farm Pond (Shet-Tale) or Canal',
      },
      systemBadges: {
        'Drip Irrigation': 'Drip Irrigation',
        'Mini-Sprinkler': 'Mini-Sprinkler',
        'Impact Sprinkler': 'Impact Sprinkler',
      },
    },
    services: {
      eyebrow: 'Agricultural Irrigation Services',
      headline:
        'End-to-end farm irrigation planning, installation, and technical care',
      description:
        'From sizing your first borewell filtration header to expanding multi-zone orchard drip lines across Maharashtra, The Sprinkler India supports your farm at every stage.',
      items: [
        {
          number: '01.',
          title: 'Farm Hydraulic Survey & Irrigation Layout Planning',
          category: 'Pre-Installation Engineering',
          description:
            'Every field has distinct soil depth, elevation slope, and water availability. We calculate mainline friction loss, zone division, and lateral/sprinkler spacing before recommending materials.',
          deliverables: [
            'Crop-specific spacing map for orchards, sugarcane, cotton, or vegetables',
            'Zone scheduling matched to your pump horsepower and water discharge',
            'Complete itemized bill of materials with transparent pipe & fitting quantities',
          ],
        },
        {
          number: '02.',
          title: 'Turnkey Drip & Sprinkler System Installation',
          category: 'On-Field Execution',
          description:
            'Coordinated installation guidance covering PVC mainline solvent joining, sub-main control valves, grommet take-offs, lateral laying, riser positioning, and final pressure verification.',
          deliverables: [
            'Clean trenching and header alignment around pump outlet',
            'Pressure gauge verification at filter inlet, outlet, and tail-end lateral',
            'Hands-on handover walkthrough for farm operators',
          ],
        },
        {
          number: '03.',
          title: 'Filtration & Venturi Fertigation Integration',
          category: 'Water Quality & Crop Nutrition',
          description:
            'Clogged emitters are the number one reason micro-irrigation underperforms. We pair your water source with the right stainless screen or Y-disc filtration plus chemical-resistant venturi fertigation.',
          deliverables: [
            'Water-source assessment (borewell sand, open-well silt, or farm-pond algae)',
            'Bypass manifold setup for uniform water-soluble fertilizer dosing',
            'Clear backwash and flushing schedule tailored to seasonal water changes',
          ],
        },
        {
          number: '04.',
          title: 'System Maintenance, Flushing & Spare Parts Supply',
          category: 'After-Sales Continuity',
          description:
            'Keep existing or newly installed drip and sprinkler lines performing smoothly season after season with genuine connectors, end caps, sprinkler nozzles, air release valves, and filter cartridges.',
          deliverables: [
            'Acid and chlorine flushing guidance for mineral scale prevention',
            'Rapid replacement supply of 16 mm joiners, grommets, rings, and nozzles',
            'Leak troubleshooting and pressure drop diagnostics over phone or WhatsApp',
          ],
        },
        {
          number: '05.',
          title: 'Micro-Irrigation Documentation & Technical Guidance',
          category: 'Farmer Advisory',
          description:
            'Navigating layout drawings, technical quotations, and component specifications for agricultural micro-irrigation applications can be time-consuming. We help organize clear technical quotations and layout details to support your paperwork.',
          deliverables: [
            'Structured crop-wise technical quotation and pipe sizing sheet',
            'Clear specification checklist for eligible drip and sprinkler components',
            'Dedicated coordination support for Maharashtra growers',
          ],
        },
      ],
      bookingTitle: 'Schedule a farm irrigation consultation',
      bookingDescription:
        'Tell us your Maharashtra district, crop plan, and water source. Our team will prepare a practical layout and quotation.',
      openEnquiryForm: 'Open Enquiry Form',
      chatWhatsApp: 'Chat on WhatsApp',
      callUs: 'Call Us',
      whatsappMessage:
        'Hello The Sprinkler India, I would like to book an irrigation consultation / layout discussion for my farm.',
    },
    contact: {
      eyebrow: 'Contact The Sprinkler India',
      headline: 'Get a clear irrigation quotation for your farm',
      description:
        'Call us directly, message us on WhatsApp with your crop and acreage, or fill out the enquiry form below. We serve agricultural growers across Maharashtra.',
      directChannelsTitle: 'Direct Contact Channels',
      phoneEnquiry: 'Phone Enquiry',
      whatsappDirect: 'WhatsApp Direct',
      startWhatsAppChat: 'Start WhatsApp Chat with Our Team',
      emailLabel: 'Email',
      officeAddressLabel: 'Office Address',
      workingHoursLabel: 'Working Hours',
      whatsappNow: 'WhatsApp Now',
      callDirectly: 'Call Directly',
      coverageTitle: 'Supply & Enquiry Coverage Across Maharashtra',
      coverageDescription:
        'We coordinate product supply and irrigation consultations for farmers across major agricultural belts in Maharashtra:',
      districts: [
        'Pune',
        'Nashik',
        'Ahmednagar',
        'Satara',
        'Sangli',
        'Kolhapur',
        'Solapur',
        'Jalgaon',
        'Chhatrapati Sambhajinagar',
        'Nagpur',
        'Latur',
        'Baramati & Indapur',
      ],
      otherDistrict: 'Other Maharashtra District',
      whatsappMessage:
        'Hello The Sprinkler India, I would like to request an irrigation quote for my farm in Maharashtra.',
      formTitle: 'Send Your Irrigation Enquiry',
      formDescription:
        'Share your crop, acreage, and district in Maharashtra for tailored product guidance and pricing.',
      shortlistedAttached: 'Shortlisted Products Attached',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g., Rajesh Deshmukh',
      phoneLabel: 'Mobile / WhatsApp Number',
      phonePlaceholder: '10-digit mobile number',
      emailFieldLabel: 'Email Address',
      optionalTag: '(Optional)',
      districtLabel: 'District in Maharashtra',
      acresLabel: 'Approximate Farm Area (Acres)',
      acresPlaceholder: 'e.g., 4',
      cropLabel: 'Primary Crop(s)',
      cropPlaceholder: 'e.g., Sugarcane, Grapes, Onion',
      interestLabel: 'Product or Service Required',
      interestOptions: [
        { value: 'Drip Irrigation System', label: 'Drip Irrigation System' },
        { value: 'Sprinkler Irrigation System', label: 'Sprinkler Irrigation System' },
        { value: 'Mini-Sprinkler / Rain Gun', label: 'Mini-Sprinkler / Rain Gun' },
        { value: 'HDPE / PVC Irrigation Pipes', label: 'HDPE / PVC Irrigation Pipes' },
        { value: 'Filtration & Venturi Fertigation', label: 'Filtration & Venturi Fertigation' },
        { value: 'Connectors & Spare Accessories', label: 'Connectors & Spare Accessories' },
        {
          value: 'Complete Farm Survey & Installation',
          label: 'Complete Farm Survey & Installation',
        },
      ],
      messageLabel: 'Requirement Details',
      messagePlaceholder:
        'Tell us about your water source, row spacing, or required pipe/sprinkler quantities...',
      submittingLabel: 'Submitting Enquiry...',
      submitLabel: 'Submit Irrigation Enquiry',
      receivedBadge: 'Enquiry Received',
      thankYouTitle: 'Thank you for contacting The Sprinkler India',
      referencePrefix: 'Your enquiry reference is',
      contactBackPrefix: 'Our irrigation team will contact you on',
      duringHoursPrefix: 'during business hours',
      sendFasterWhatsApp: 'Send Faster via WhatsApp',
      submitAnother: 'Submit Another Enquiry',
      networkError:
        'Network error while sending enquiry. You can also reach us directly on WhatsApp.',
      validationErrors: {
        fullName: 'Please enter your full name (at least 2 characters).',
        phone: 'Enter a valid 10-digit Indian mobile number.',
        email: 'Please enter a valid email address.',
        district: 'Please select or enter your district in Maharashtra.',
        farmAreaAcres: 'Enter a valid farm area in acres (between 0.1 and 5000).',
        interest: 'Please select the product or service you need.',
        message: 'Please share brief details about your farm or requirement (at least 10 characters).',
      },
    },
    drawer: {
      title: 'Your Enquiry List',
      itemSingular: 'item',
      itemPlural: 'items',
      shortlistedSuffix: 'shortlisted for quotation',
      closeAria: 'Close enquiry list',
      emptyTitle: 'No products shortlisted yet',
      emptyDescription:
        'Browse our irrigation catalog and click "Add to Enquiry" to request a combined farm quotation.',
      browseProducts: 'Browse Products',
      unitsLabel: 'Sets / Units:',
      sendWhatsApp: 'Send List on WhatsApp',
      completeForm: 'Complete Enquiry Form',
      downloadList: 'Download List (.txt)',
      clearList: 'Clear List',
      whatsappHeader:
        'Hello The Sprinkler India, please share pricing & availability for these irrigation items:',
    },
  },

  mr: {
    brand: {
      tagline: 'स्मार्ट सिंचन. उत्तम शेती.',
      locationShort: 'महाराष्ट्र, भारत',
      address:
        'समर्थ कृपा चाळ, खोली क्र. ०६, डीएचपी इम्पीरियल जवळ, डोंबिवली (पूर्व), महाराष्ट्र ४२१२०१, भारत',
      businessHours: 'सोमवार – शनिवार, सकाळी ९:०० ते सायंकाळी ६:३०',
      servingMaharashtra: 'संपूर्ण महाराष्ट्रातील शेतकऱ्यांच्या सेवेत',
    },
    nav: {
      home: 'मुख्यपृष्ठ',
      about: 'आमच्याबद्दल',
      products: 'उत्पादने',
      services: 'सेवा',
      contact: 'संपर्क',
      requestQuote: 'दरपत्रक मागवा',
      openMenu: 'मेनू उघडा',
      closeMenu: 'मेनू बंद करा',
      languageLabel: 'भाषा निवडा',
    },
    footer: {
      summary:
        'महाराष्ट्रातील शेतकऱ्यांसाठी आधुनिक ठिबक सिंचन, तुषार सिंचन संच, एचडीपीई/पीव्हीसी पाईप्स, फिल्ट्रेशन आणि शेती सिंचन आराखडा सेवा.',
      whatsappEnquiry: 'व्हॉट्सॲप चौकशी',
      companyHeading: 'कंपनी',
      productRangeHeading: 'उत्पादन श्रेणी',
      officeHeading: 'महाराष्ट्र कार्यालय',
      rightsReserved: 'सर्व हक्क राखीव.',
      whatsappPrefill:
        'नमस्कार द स्प्रिंकलर इंडिया, मी sprinklerindia.com पाहिले आहे आणि माझ्या शेतासाठी सिंचन प्रणालीबद्दल माहिती हवी आहे.',
    },
    whatsappFloat: {
      enquiryLabel: 'यादी',
      whatsappLabel: 'व्हॉट्सॲप',
      quickMessage:
        'नमस्कार द स्प्रिंकलर इंडिया, मला ठिबक आणि तुषार सिंचन प्रणालीबद्दल माहिती व दरपत्रक हवे आहे.',
    },
    categories: {
      drip: {
        name: 'ठिबक सिंचन प्रणाली',
        shortName: 'ठिबक सिंचन',
        description:
          'उताराच्या आणि सपाट शेतात पिकांच्या मुळाशी समप्रमाणात पाणी देणारी इनलाईन व ऑनलाईन ठिबक सिंचन प्रणाली.',
      },
      sprinkler: {
        name: 'तुषार सिंचन प्रणाली',
        shortName: 'तुषार सिंचन',
        description:
          'भाजीपाला, कांदा व इतर पिकांसाठी पावसाप्रमाणे समप्रमाणात पाणी देणारे इम्पॅक्ट स्प्रिंकलर, मिनी-स्प्रिंकलर आणि रेन गन.',
      },
      pipes: {
        name: 'सिंचन पाईप्स',
        shortName: 'सिंचन पाईप्स',
        description:
          'महाराष्ट्राच्या कडक उन्हात आणि शेतातील दाबामध्ये दीर्घकाळ टिकणारे यूव्ही-स्थिर एचडीपीई व पीव्हीसी मेनलाईन पाईप्स.',
      },
      filters: {
        name: 'फिल्ट्रेशन आणि फर्टिगेशन',
        shortName: 'फिल्टर्स',
        description:
          'ड्रीपर चोकिंग टाळण्यासाठी स्क्रीन व डिस्क फिल्टर्स तसेच खते पाण्यातून देण्यासाठी व्हेंचुरी इंजेक्टर संच.',
      },
      connectors: {
        name: 'कनेक्टर्स आणि फिटिंग्ज',
        shortName: 'कनेक्टर्स',
        description:
          'गळतीमुक्त जोडणीसाठी ग्रॉमेट टेक-ऑफ, जॉईनर्स, एल्बो, टी आणि कॉम्प्रेशन फिटिंग्ज.',
      },
      accessories: {
        name: 'कृषी साहित्य व अ‍ॅक्सेसरीज',
        shortName: 'अ‍ॅक्सेसरीज',
        description:
          'पाईपलाईनच्या सुरक्षिततेसाठी एअर व्हॉल्व्ह, फ्लश व्हॉल्व्ह, प्रेशर गेज, पंच टूल आणि रायझर्स.',
      },
    },
    home: {
      heroHeadline: 'आधुनिक भारतीय शेतीसाठी अचूक ठिबक आणि तुषार सिंचन प्रणाली.',
      heroDescription:
        'द स्प्रिंकलर इंडिया महाराष्ट्रातील पिके व पाण्याच्या स्थितीनुसार यूव्ही-स्थिर ठिबक लॅटरल्स, दर्जेदार ब्रास व मिनी स्प्रिंकलर्स, एचडीपीई/पीव्हीसी पाईप्स आणि फिल्टर संच पुरवते.',
      heroPrimaryCta: 'सिंचन उत्पादने पहा',
      heroSecondaryCta: 'शेताचा सिंचन आराखडा बनवा',
      rangeEyebrow: 'संपूर्ण कृषी सिंचन श्रेणी',
      rangeHeadline: 'पंप हेडरपासून पिकाच्या मुळापर्यंत प्रत्येक घटक',
      viewFullCatalog: 'संपूर्ण तांत्रिक यादी पहा',
      dripMeta: 'मुळांशी सूक्ष्म सिंचन · ऊस · फळबाग · कापूस',
      exploreDrip: 'ठिबक प्रणाली पहा',
      sprinklerMeta: 'वरील तुषार सिंचन · कांदा · गहू · सोयाबीन · कडधान्ये',
      exploreSprinklers: 'तुषार संच पहा',
      categoryLabel: 'श्रेणी',
      viewProducts: 'उत्पादने पहा',
      beyondEyebrow: 'फक्त साहित्यापलीकडे',
      beyondHeadline: 'तुमच्या पाण्याच्या स्त्रोतानुसार व्यावहारिक सिंचन अभियांत्रिकी',
      beyondDescription:
        'चांगले सिंचन अंदाजावर नाही तर अचूक हायड्रॉलिक गणितावर आधारित असते. महाराष्ट्रातील शेतकऱ्यांसाठी आम्ही शेताचा उतार, पीक अंतर आणि बोअरवेल/विहिरीच्या पाण्यानुसार अचूक पाईप व फिल्टर निवडून देतो.',
      exploreServices: 'सर्व शेती सेवा पहा',
      coreServices: [
        {
          num: '01.',
          title: 'शेताचा हायड्रॉलिक सर्व्हे व आराखडा डिझाइन',
          summary:
            'एक मीटरही पाईप खरेदी करण्यापूर्वी शेतातील दाब, उतार आणि पिकांच्या ओळींनुसार संतुलित ठिबक किंवा तुषार झोन डिझाइन.',
        },
        {
          num: '02.',
          title: 'ठिबक व तुषार प्रणाली पुरवठा आणि बसवणी',
          summary:
            'मेनलाईन, सब-मेन, लॅटरल बसवणी आणि शेवटच्या ओळीपर्यंत समान पाणी मिळण्यासाठी प्रेशर चाचणीसह संपूर्ण मार्गदर्शन.',
        },
        {
          num: '03.',
          title: 'फिल्ट्रेशन आणि फर्टिगेशन जोडणी',
          summary:
            'बोअरवेल, विहीर किंवा शेततळ्याच्या पाण्याच्या गुणवत्तेनुसार स्क्रीन/डिस्क फिल्टर आणि व्हेंचुरी खत इंजेक्टरची अचूक जोडणी.',
        },
        {
          num: '04.',
          title: 'देखभाल सहाय्य व अस्सल सुटे भाग',
          summary:
            'संपूर्ण महाराष्ट्रात ग्रॉमेट्स, जॉईनर्स, फ्लश व्हॉल्व्ह, नोझल्स आणि फिल्टर काडतुसांची सातत्यपूर्ण उपलब्धता.',
        },
      ],
      pillars: [
        {
          title: 'पाणी बचतीवर आधारित रचना',
          body: 'उन्हाळ्यात विहीर किंवा शेततळ्यातील प्रत्येक थेंब प्रभावीपणे वापरण्यासाठी अचूक ठिबक व कमी बाष्पीभवनाचे तुषार आराखडे.',
        },
        {
          title: 'व्हर्जिन यूव्ही-स्थिर साहित्य',
          body: 'कडक उन्हात, पाण्याच्या दाबात आणि विद्राव्य खतांमध्ये दीर्घकाळ टिकणारे उच्च दर्जाचे लॅटरल्स, फिटिंग्ज आणि पाईप्स.',
        },
        {
          title: 'महाराष्ट्रात थेट तांत्रिक आधार',
          body: 'पारदर्शक दरपत्रक, स्पष्ट साहित्य यादी आणि मध्यस्थांशिवाय आमच्या सिंचन टीमशी थेट फोन किंवा व्हॉट्सॲप संवाद.',
        },
      ],
      ctaEyebrow: 'द स्प्रिंकलर इंडियाशी संवाद साधा',
      ctaHeadline: 'पुढील हंगामासाठी ठिबक किंवा तुषार सिंचनाचे नियोजन करायचे आहे का?',
      ctaDescription:
        'तुमचे पीक, क्षेत्रफळ (एकर) आणि महाराष्ट्रातील जिल्हा सांगा. आम्ही योग्य साहित्य शिफारस आणि स्पष्ट दरपत्रक तयार करून देऊ.',
      ctaConsultation: 'मोफत सल्ला मागवा',
      ctaWhatsApp: 'आता व्हॉट्सॲप करा',
      whatsappMessage:
        'नमस्कार द स्प्रिंकलर इंडिया, मला माझ्या महाराष्ट्रातील शेतासाठी ठिबक किंवा तुषार सिंचनाबद्दल माहिती हवी आहे.',
    },
    about: {
      eyebrow: 'द स्प्रिंकलर इंडियाबद्दल · महाराष्ट्र, भारत',
      headline: 'आधुनिक महाराष्ट्र शेतीसाठी अचूक सिंचन अभियांत्रिकीचा पाया.',
      intro:
        'द स्प्रिंकलर इंडिया हा महाराष्ट्रात सुरू झालेला आधुनिक कृषी सिंचन उद्योग आहे. शेतकऱ्यांना विश्वासार्ह ठिबक सिंचन, तुषार संच, पाईप्स आणि फिल्ट्रेशनचे नियोजन, खरेदी व देखभाल सोपे करणे हा आमचा मुख्य उद्देश आहे.',
      visionLabel: 'आमची दृष्टी (Vision)',
      visionTitle: 'स्मार्ट सिंचन. उत्तम शेती.',
      visionBody:
        'महाराष्ट्रातील शेतकऱ्यांना पारंपरिक मोकाट पाण्याकडून अचूक ठिबक व तुषार सिंचनाकडे नेऊन भूजल वाचवणे, कष्ट कमी करणे आणि प्रत्येक एकरात निरोगी उत्पादन वाढवणे.',
      missionLabel: 'आमचे ध्येय (Mission)',
      missionTitle: 'दर्जेदार साहित्य आणि प्रामाणिक सल्ला',
      missionBody:
        'एक एकर भाजीपाला असो वा वीस एकर ऊस — प्रत्येक शेतकऱ्याला दीर्घकाळ चालणारे तांत्रिकदृष्ट्या अचूक सूक्ष्म सिंचन साहित्य व पारदर्शक मार्गदर्शन पुरवणे.',
      standardsEyebrow: 'आमचे अभियांत्रिकी निकष',
      standardsHeadline: 'पहिल्या दिवसापासून गुणवत्तेची हमी कशी जपतो',
      qualityPillars: [
        {
          title: 'व्हर्जिन यूव्ही-स्थिर पॉलिमर',
          detail:
            'महाराष्ट्राच्या कडक उन्हाळ्यात न तडकता टिकण्यासाठी प्रत्येक इनलाईन लॅटरल, एलडीपीई कॉइल आणि फिटिंगमध्ये उच्च दर्जाचे व्हर्जिन मटेरियल वापरले जाते.',
        },
        {
          title: 'समान पाणी वितरणास प्राधान्य',
          detail:
            'पंप दाब आणि शेताच्या उतारानुसार मेनलाईन, सब-मेन व प्रेशर कॉम्पेन्सेटिंग ड्रीपर्सची निवड केली जाते, जेणेकरून पहिल्या व शेवटच्या झाडाला समान पाणी मिळावे.',
        },
        {
          title: 'स्थानिक पाण्यानुसार योग्य फिल्ट्रेशन',
          detail:
            'बोअरवेलची वाळू, विहिरीतील गाळ आणि शेततळ्यातील शेवाळ यांसाठी वेगवेगळ्या फिल्टरची गरज असते. चोकिंग टाळण्यासाठी आम्ही अचूक स्क्रीन किंवा डिस्क फिल्टर सुचवतो.',
        },
        {
          title: 'पारदर्शक साहित्य यादी आणि दर',
          detail:
            'कोणतेही छुपे बदल न करता स्पष्ट दरपत्रक आणि गरजेच्या वेळी अस्सल सुटे भाग देऊन शेतकऱ्यांचा विश्वास संपादन करणे हे आमचे तत्त्व आहे.',
        },
      ],
      howWeWorkEyebrow: 'आमची कार्यपद्धती',
      howWeWorkHeadline: 'चौकशीपासून पहिल्या पाणी पाळीपर्यंत शेतकरी-केंद्रित प्रक्रिया',
      howWeWorkBody:
        'महाराष्ट्रातील शेतकरी बांधवांशी दीर्घकालीन नाते जपण्यासाठी प्रत्येक प्रकल्पाला आणि सुट्या भागांच्या मागणीला आमची मुख्य टीम वैयक्तिक लक्ष देते.',
      browseProducts: 'उत्पादने पहा',
      talkOnWhatsApp: 'व्हॉट्सॲपवर बोला',
      whatsappMessage:
        'नमस्कार द स्प्रिंकलर इंडिया, मी तुमच्या कंपनीबद्दल माहिती वाचली आहे आणि मला अधिक माहिती हवी आहे.',
      workflowSteps: [
        {
          step: '01.',
          title: 'शेत आणि पिकाची माहिती समजून घेणे',
          body: 'पिकातील अंतर, क्षेत्रफळ, जमिनीचा प्रकार, पाण्याचा स्त्रोत आणि पंप अश्वशक्ती (HP) यापासून आम्ही सुरुवात करतो.',
        },
        {
          step: '02.',
          title: 'स्पष्ट साहित्य व प्रणाली शिफारस',
          body: 'पाईप्स, लॅटरल्स किंवा स्प्रिंकलर, फिल्टर, व्हॉल्व्ह आणि फिटिंग्जची अचूक व अनावश्यक खर्चाशिवाय यादी दिली जाते.',
        },
        {
          step: '03.',
          title: 'वेळेत पुरवठा आणि बसवणी मार्गदर्शन',
          body: 'महाराष्ट्रातील जिल्ह्यांमध्ये वेळेत साहित्य पोहोचवून प्रेशर चाचणीसह शेतात बसवणीसाठी मार्गदर्शन केले जाते.',
        },
        {
          step: '04.',
          title: 'हंगामी फ्लशिंग व सुटे भाग सहाय्य',
          body: 'ग्रॉमेट्स, नोझल्स, फिल्टर रिंग्ज किंवा अतिरिक्त लॅटरलसाठी कधीही फोन व व्हॉट्सॲपवर थेट मदत मिळते.',
        },
      ],
    },
    productsPage: {
      eyebrow: 'कृषी सिंचन उत्पादन यादी',
      headline: 'ठिबक प्रणाली, तुषार संच, पाईप्स, फिल्टर्स आणि अचूक फिटिंग्ज',
      description:
        'तांत्रिक तपशील तपासा, आवश्यक साहित्य तुमच्या चौकशी यादीत जोडा किंवा शेतासाठी अचूक दरांकरिता थेट व्हॉट्सॲपवर संपर्क साधा.',
      plannerLink: 'कोणती प्रणाली योग्य ठरेल? शेती आराखडा वापरा',
    },
    catalog: {
      allProducts: 'सर्व उत्पादने',
      searchPlaceholder: 'पाईप, पीक किंवा SKU शोधा...',
      searchAria: 'सिंचन उत्पादने शोधा',
      catalogueSummary: 'उत्पादन यादी डाउनलोड',
      enquiryList: 'चौकशी यादी',
      showingPrefix: 'दाखवत आहे',
      productSingular: 'उत्पादन',
      productPlural: 'उत्पादने',
      inCategoryPrefix: 'श्रेणी:',
      resetFilters: 'फिल्टर काढा',
      emptyTitle: 'जुळणारे सिंचन उत्पादन सापडले नाही',
      emptyDescription:
        'पिकाच्या नावाने (उदा. Sugarcane, Onion, Grapes) शोधा किंवा श्रेणी फिल्टर रीसेट करा.',
      showAllProducts: 'सर्व उत्पादने दाखवा',
      idealFor: 'उपयुक्त पिके:',
      addedToList: 'यादीत जोडले',
      addToEnquiry: 'चौकशीत जोडा',
      specsButton: 'तपशील',
      technicalSpecs: 'तांत्रिक तपशील',
      keyHighlights: 'मुख्य अभियांत्रिकी वैशिष्ट्ये',
      recommendedCrops: 'शिफारस केलेली पिके:',
      addToEnquiryList: 'चौकशी यादीत जोडा',
      enquireOnWhatsApp: 'व्हॉट्सॲपवर विचारा',
      closeSpecs: 'तपशील खिडकी बंद करा',
    },
    planner: {
      eyebrow: 'संवादात्मक सिंचन सल्लागार',
      headline: 'तुमच्या महाराष्ट्रातील शेतासाठी योग्य सिंचन प्रणाली निवडा',
      description:
        'दरपत्रक मागवण्यापूर्वी तुमचे पीक, एकर क्षेत्र, जमिनीचा प्रकार आणि पाण्याचा स्त्रोत निवडा — योग्य अंतर, पाईप साईझ आणि फिल्टरची माहिती त्वरित मिळवा.',
      primaryCrop: 'मुख्य पीक',
      farmArea: 'शेताचे क्षेत्रफळ (एकर)',
      acreSingular: 'एकर',
      acrePlural: 'एकर',
      acreShort: 'एकर',
      soilProfile: 'जमिनीचा प्रकार',
      waterSource: 'पाण्याचा स्त्रोत',
      suggestedZones: 'सुचवलेले झोन्स',
      zoneSingular: 'झोन',
      zonePlural: 'झोन्स',
      layoutSpacing: 'ओळी व अंतराची रचना',
      emitterSizing: 'ड्रीपर / स्प्रिंकलर क्षमता',
      pipeSizing: 'अंदाजित पाईप आकार',
      filtrationLabel: 'शिफारस केलेले फिल्टर',
      agronomicNoteLabel: 'कृषी टीप:',
      matchingComponents: 'जुळणारे द स्प्रिंकलर इंडिया साहित्य',
      sendToForm: 'हा आराखडा चौकशी फॉर्ममध्ये पाठवा',
      kitAdded: 'किट जोडले',
      addKitToList: 'किट यादीत जोडा',
      whatsappPlan: 'हा आराखडा व्हॉट्सॲप करा',
      crops: {
        sugarcane: { label: 'ऊस (Sugarcane)', regionNote: 'पश्चिम महाराष्ट्र आणि कोल्हापूर पट्टा' },
        grapes: { label: 'द्राक्षे (Grapes)', regionNote: 'नाशिक, सांगली आणि पुणे द्राक्ष बागा' },
        pomegranate: { label: 'डाळिंब (Pomegranate)', regionNote: 'सोलापूर, नाशिक आणि अहिल्यानगर' },
        onion: { label: 'कांदा व लसूण (Onion & Garlic)', regionNote: 'नाशिक, पुणे आणि अहिल्यानगर' },
        cotton: { label: 'कापूस (Cotton)', regionNote: 'जळगाव, मराठवाडा आणि विदर्भ' },
        banana: { label: 'केळी (Banana)', regionNote: 'जळगाव आणि सोलापूर पट्टा' },
        vegetables: {
          label: 'भाजीपाला (टोमॅटो, मिरची, भेंडी)',
          regionNote: 'महाराष्ट्रातील सर्व जिल्हे',
        },
        'wheat-soybean': {
          label: 'सोयाबीन, गहू व कडधान्ये',
          regionNote: 'विस्तृत क्षेत्रावरील हंगामी पिके',
        },
      },
      soils: {
        'light-sandy': 'हलकी / मुरमाड / वालुकामय जमीन',
        'medium-black': 'मध्यम काळी कसदार जमीन',
        'heavy-clay': 'खोल भारी काळी चिकणमाती',
      },
      waterSources: {
        borewell: 'बोअरवेल (स्वच्छ / खारट पाणी)',
        'open-well': 'शेतातील विहीर',
        'farm-pond-canal': 'शेततळे किंवा कालव्याचे पाणी',
      },
      systemBadges: {
        'Drip Irrigation': 'ठिबक सिंचन',
        'Mini-Sprinkler': 'मिनी-स्प्रिंकलर',
        'Impact Sprinkler': 'इम्पॅक्ट स्प्रिंकलर',
      },
    },
    services: {
      eyebrow: 'कृषी सिंचन सेवा',
      headline: 'शेती सिंचन नियोजन, बसवणी आणि तांत्रिक देखभालीची संपूर्ण सेवा',
      description:
        'तुमच्या पहिल्या बोअरवेल फिल्टर युनिटपासून मोठ्या फळबाग ठिबक प्रकल्पापर्यंत, द स्प्रिंकलर इंडिया प्रत्येक टप्प्यावर तुमच्या सोबत आहे.',
      items: [
        {
          number: '01.',
          title: 'शेताचा हायड्रॉलिक सर्व्हे व सिंचन आराखडा नियोजन',
          category: 'बसवणीपूर्वीचे अभियांत्रिकी नियोजन',
          description:
            'प्रत्येक शेताची खोली, उतार आणि पाणी साठा वेगळा असतो. साहित्य सुचवण्यापूर्वी आम्ही मेनलाईन प्रेशर लॉस, झोन विभागणी आणि लॅटरल/स्प्रिंकलर अंतर मोजतो.',
          deliverables: [
            'फळबाग, ऊस, कापूस किंवा भाजीपाल्यासाठी पीकनिहाय अचूक अंतर आराखडा',
            'तुमच्या पंप एचपी आणि पाण्याच्या प्रवाहाप्रमाणे झोन वेळापत्रक',
            'पाईप आणि फिटिंग्जच्या स्पष्ट संख्येसह पारदर्शक साहित्य यादी',
          ],
        },
        {
          number: '02.',
          title: 'संपूर्ण ठिबक व तुषार प्रणाली बसवणी मार्गदर्शन',
          category: 'प्रत्यक्ष शेत अंमलबजावणी',
          description:
            'पीव्हीसी मेनलाईन जोडणी, सब-मेन कंट्रोल व्हॉल्व्ह, ग्रॉमेट टेक-ऑफ, लॅटरल अंथरणे, रायझर बसवणी आणि अंतिम प्रेशर तपासणीचे सुसूत्र मार्गदर्शन.',
          deliverables: [
            'पंप आउटलेटजवळ स्वच्छ चरी व हेडर असेंब्ली रचना',
            'फिल्टर इनलेट, आउटलेट आणि शेवटच्या लॅटरलवर प्रेशर गेज तपासणी',
            'शेतमालक व कामगारांसाठी प्रत्यक्ष चालवून दाखवणे व प्रशिक्षण',
          ],
        },
        {
          number: '03.',
          title: 'फिल्ट्रेशन आणि व्हेंचुरी फर्टिगेशन जोडणी',
          category: 'पाण्याची स्वच्छता व पीक पोषण',
          description:
            'ड्रीपर बंद पडणे ही सूक्ष्म सिंचनातील सर्वात मोठी अडचण असते. पाण्याच्या स्त्रोतानुसार योग्य स्टेनलेस स्क्रीन किंवा वाय-डिस्क फिल्टर आणि व्हेंचुरी खत संच बसवून देतो.',
          deliverables: [
            'पाण्याच्या स्त्रोताची तपासणी (बोअरवेल वाळू, विहीर गाळ किंवा शेततळे शेवाळ)',
            'विद्राव्य खते समप्रमाणात देण्यासाठी बायपास मॅनिफोल्ड सेटअप',
            'हंगामानुसार बॅकवॉश व फ्लशिंगचे सोपे वेळापत्रक',
          ],
        },
        {
          number: '04.',
          title: 'प्रणाली देखभाल, फ्लशिंग व सुटे भाग पुरवठा',
          category: 'विक्रीपश्चात सातत्यपूर्ण सेवा',
          description:
            'जुनी किंवा नवीन ठिबक व तुषार प्रणाली दर हंगामात सुरळीत चालण्यासाठी अस्सल कनेक्टर्स, एंड कॅप्स, स्प्रिंकलर नोझल्स, एअर व्हॉल्व्ह आणि फिल्टर काडतुसे उपलब्ध.',
          deliverables: [
            'क्षार साचू नये म्हणून ॲसिड व क्लोरीन फ्लशिंगचे सुरक्षित मार्गदर्शन',
            '१६ मिमी जॉईनर्स, ग्रॉमेट्स, रिंग्ज आणि नोझल्सचा त्वरित पुरवठा',
            'फोन किंवा व्हॉट्सॲपवरून गळती व प्रेशर कमी होण्याच्या अडचणींचे निराकरण',
          ],
        },
        {
          number: '05.',
          title: 'सूक्ष्म सिंचन कागदपत्रे व तांत्रिक मार्गदर्शन',
          category: 'शेतकरी सल्ला सेवा',
          description:
            'सूक्ष्म सिंचन अर्जासाठी आवश्यक आराखडा तपशील, तांत्रिक दरपत्रक आणि साहित्य मानके एकत्र करणे सोपे करण्यासाठी आम्ही स्पष्ट तांत्रिक कोटेशन व यादी तयार करून देतो.',
          deliverables: [
            'पीकनिहाय सुव्यवस्थित तांत्रिक दरपत्रक व पाईप साईझ पत्रक',
            'पात्र ठिबक व तुषार घटकांची स्पष्ट तांत्रिक तपासणी यादी',
            'महाराष्ट्रातील शेतकऱ्यांसाठी समर्पित समन्वय सहाय्य',
          ],
        },
      ],
      bookingTitle: 'शेतासाठी सिंचन सल्लामसलत बुक करा',
      bookingDescription:
        'तुमचा महाराष्ट्रातील जिल्हा, पीक नियोजन आणि पाण्याचा स्त्रोत कळवा. आमची टीम व्यावहारिक आराखडा आणि दरपत्रक तयार करेल.',
      openEnquiryForm: 'चौकशी फॉर्म उघडा',
      chatWhatsApp: 'व्हॉट्सॲपवर चॅट करा',
      callUs: 'आम्हाला कॉल करा',
      whatsappMessage:
        'नमस्कार द स्प्रिंकलर इंडिया, मला माझ्या शेतासाठी सिंचन आराखडा व सल्लामसलत हवी आहे.',
    },
    contact: {
      eyebrow: 'द स्प्रिंकलर इंडियाशी संपर्क साधा',
      headline: 'तुमच्या शेतासाठी स्पष्ट सिंचन दरपत्रक मिळवा',
      description:
        'थेट फोन करा, पीक व क्षेत्रफळासह व्हॉट्सॲपवर संदेश पाठवा किंवा खालील चौकशी फॉर्म भरा. आम्ही संपूर्ण महाराष्ट्रातील शेतकऱ्यांना सेवा देतो.',
      directChannelsTitle: 'थेट संपर्क माध्यमे',
      phoneEnquiry: 'फोन चौकशी',
      whatsappDirect: 'थेट व्हॉट्सॲप',
      startWhatsAppChat: 'आमच्या टीमशी व्हॉट्सॲप चॅट सुरू करा',
      emailLabel: 'ईमेल',
      officeAddressLabel: 'कार्यालयाचा पत्ता',
      workingHoursLabel: 'कामाची वेळ',
      whatsappNow: 'आता व्हॉट्सॲप करा',
      callDirectly: 'थेट कॉल करा',
      coverageTitle: 'संपूर्ण महाराष्ट्रात पुरवठा व सेवा क्षेत्र',
      coverageDescription:
        'महाराष्ट्रातील प्रमुख कृषी जिल्ह्यांमधील शेतकऱ्यांसाठी आम्ही उत्पादन पुरवठा व सिंचन मार्गदर्शन करतो:',
      districts: [
        'पुणे',
        'नाशिक',
        'अहिल्यानगर (अहमदनगर)',
        'सातारा',
        'सांगली',
        'कोल्हापूर',
        'सोलापूर',
        'जळगाव',
        'छत्रपती संभाजीनगर',
        'नागपूर',
        'लातूर',
        'बारामती आणि इंदापूर',
      ],
      otherDistrict: 'महाराष्ट्रातील इतर जिल्हा',
      whatsappMessage:
        'नमस्कार द स्प्रिंकलर इंडिया, मला माझ्या महाराष्ट्रातील शेतासाठी सिंचन दरपत्रक हवे आहे.',
      formTitle: 'तुमची सिंचन चौकशी पाठवा',
      formDescription:
        'योग्य उत्पादन सल्ला व दरांसाठी तुमचे पीक, एकर क्षेत्र आणि महाराष्ट्रातील जिल्हा नोंदवा.',
      shortlistedAttached: 'निवडलेली उत्पादने जोडली आहेत',
      fullNameLabel: 'पूर्ण नाव',
      fullNamePlaceholder: 'उदा. राजेश देशमुख',
      phoneLabel: 'मोबाईल / व्हॉट्सॲप क्रमांक',
      phonePlaceholder: '१० अंकी मोबाईल नंबर',
      emailFieldLabel: 'ईमेल पत्ता',
      optionalTag: '(ऐच्छिक)',
      districtLabel: 'महाराष्ट्रातील जिल्हा',
      acresLabel: 'अंदाजित शेती क्षेत्र (एकर)',
      acresPlaceholder: 'उदा. 4',
      cropLabel: 'मुख्य पीक / पिके',
      cropPlaceholder: 'उदा. ऊस, द्राक्षे, कांदा',
      interestLabel: 'आवश्यक उत्पादन किंवा सेवा',
      interestOptions: [
        { value: 'Drip Irrigation System', label: 'ठिबक सिंचन प्रणाली (Drip Irrigation)' },
        { value: 'Sprinkler Irrigation System', label: 'तुषार सिंचन प्रणाली (Sprinkler)' },
        { value: 'Mini-Sprinkler / Rain Gun', label: 'मिनी-स्प्रिंकलर / रेन गन' },
        { value: 'HDPE / PVC Irrigation Pipes', label: 'एचडीपीई / पीव्हीसी सिंचन पाईप्स' },
        { value: 'Filtration & Venturi Fertigation', label: 'फिल्ट्रेशन आणि व्हेंचुरी फर्टिगेशन' },
        { value: 'Connectors & Spare Accessories', label: 'कनेक्टर्स आणि सुटे साहित्य' },
        {
          value: 'Complete Farm Survey & Installation',
          label: 'संपूर्ण शेत सर्व्हे आणि बसवणी',
        },
      ],
      messageLabel: 'गरजेचा तपशील',
      messagePlaceholder:
        'तुमचा पाण्याचा स्त्रोत, ओळीतील अंतर किंवा आवश्यक पाईप/स्प्रिंकलर संख्या येथे लिहा...',
      submittingLabel: 'चौकशी पाठवत आहे...',
      submitLabel: 'सिंचन चौकशी पाठवा',
      receivedBadge: 'चौकशी प्राप्त झाली',
      thankYouTitle: 'द स्प्रिंकलर इंडियाशी संपर्क साधल्याबद्दल धन्यवाद',
      referencePrefix: 'तुमचा चौकशी संदर्भ क्रमांक आहे',
      contactBackPrefix: 'आमची सिंचन टीम तुमच्याशी संपर्क साधेल',
      duringHoursPrefix: 'कामाच्या वेळेत',
      sendFasterWhatsApp: 'व्हॉट्सॲपवर त्वरित पाठवा',
      submitAnother: 'आणखी एक चौकशी पाठवा',
      networkError:
        'चौकशी पाठवताना नेटवर्क अडचण आली. तुम्ही थेट व्हॉट्सॲपवरही संपर्क साधू शकता.',
      validationErrors: {
        fullName: 'कृपया तुमचे पूर्ण नाव प्रविष्ट करा (किमान २ अक्षरे).',
        phone: 'कृपया वैध १० अंकी भारतीय मोबाईल नंबर टाका.',
        email: 'कृपया वैध ईमेल पत्ता प्रविष्ट करा.',
        district: 'कृपया महाराष्ट्रातील तुमचा जिल्हा निवडा.',
        farmAreaAcres: 'कृपया वैध शेती क्षेत्रफळ (एकरमध्ये) प्रविष्ट करा.',
        interest: 'कृपया आवश्यक उत्पादन किंवा सेवा निवडा.',
        message: 'कृपया तुमच्या शेताची किंवा गरजेची थोडक्यात माहिती लिहा (किमान १० अक्षरे).',
      },
    },
    drawer: {
      title: 'तुमची चौकशी यादी',
      itemSingular: 'वस्तू',
      itemPlural: 'वस्तू',
      shortlistedSuffix: 'दरपत्रकासाठी निवडल्या आहेत',
      closeAria: 'चौकशी यादी बंद करा',
      emptyTitle: 'अद्याप कोणतेही उत्पादन निवडलेले नाही',
      emptyDescription:
        'आमची उत्पादन यादी पहा आणि एकत्रित दरपत्रकासाठी "चौकशीत जोडा" वर क्लिक करा.',
      browseProducts: 'उत्पादने पहा',
      unitsLabel: 'संच / नग:',
      sendWhatsApp: 'यादी व्हॉट्सॲपवर पाठवा',
      completeForm: 'चौकशी फॉर्म पूर्ण करा',
      downloadList: 'यादी डाउनलोड करा (.txt)',
      clearList: 'यादी रिकामी करा',
      whatsappHeader:
        'नमस्कार द स्प्रिंकलर इंडिया, कृपया खालील सिंचन साहित्याचे दर व उपलब्धता कळवा:',
    },
  },

  hi: {
    brand: {
      tagline: 'स्मार्ट सिंचाई। बेहतर खेती।',
      locationShort: 'महाराष्ट्र, भारत',
      address:
        'समर्थ कृपा चॉल, कमरा नं. 06, डीएचपी इम्पीरियल के पास, डोंबिवली (पूर्व), महाराष्ट्र 421201, भारत',
      businessHours: 'सोमवार – शनिवार, सुबह 9:00 से शाम 6:30 बजे तक',
      servingMaharashtra: 'संपूर्ण महाराष्ट्र के किसानों की सेवा में',
    },
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      products: 'उत्पाद',
      services: 'सेवाएं',
      contact: 'संपर्क करें',
      requestQuote: 'कोटेशन मांगें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      languageLabel: 'भाषा चुनें',
    },
    footer: {
      summary:
        'महाराष्ट्र के किसानों के लिए आधुनिक टपक (ड्रिप) सिंचाई, फव्वारा (स्प्रिंकलर) सिस्टम, पाइप, फिल्ट्रेशन और खेत लेआउट योजना।',
      whatsappEnquiry: 'व्हाट्सएप पूछताछ',
      companyHeading: 'कंपनी',
      productRangeHeading: 'उत्पाद श्रेणी',
      officeHeading: 'महाराष्ट्र कार्यालय',
      rightsReserved: 'सर्वाधिकार सुरक्षित।',
      whatsappPrefill:
        'नमस्ते द स्प्रिंकलर इंडिया, मैंने sprinklerindia.com देखा है और अपने खेत के लिए सिंचाई प्रणाली के बारे में जानकारी चाहता हूँ।',
    },
    whatsappFloat: {
      enquiryLabel: 'सूची',
      whatsappLabel: 'व्हाट्सएप',
      quickMessage:
        'नमस्ते द स्प्रिंकलर इंडिया, मुझे ड्रिप और स्प्रिंकलर सिंचाई प्रणाली की जानकारी और रेट चाहिए।',
    },
    categories: {
      drip: {
        name: 'ड्रिप (टपक) सिंचाई प्रणाली',
        shortName: 'ड्रिप सिस्टम',
        description:
          'ढलान और समतल खेतों में पौधों की जड़ों तक एकसमान पानी पहुँचाने वाली इनलाइन और ऑनलाइन ड्रिप सिंचाई प्रणाली।',
      },
      sprinkler: {
        name: 'स्प्रिंकलर (फव्वारा) सिंचाई प्रणाली',
        shortName: 'स्प्रिंकलर',
        description:
          'प्याज, गेहूं, सोयाबीन और सब्जियों के लिए बारिश जैसी संतुलित सिंचाई देने वाले इम्पैक्ट स्प्रिंकलर, मिनी-स्प्रिंकलर और रेन गन।',
      },
      pipes: {
        name: 'सिंचाई पाइप',
        shortName: 'सिंचाई पाइप',
        description:
          'महाराष्ट्र की तेज धूप और खेत के दबाव में लंबे समय तक चलने वाले यूवी-स्थिर एचडीपीई कॉइल और पीवीसी मेनलाइन पाइप।',
      },
      filters: {
        name: 'फिल्ट्रेशन और फर्टिगेशन',
        shortName: 'फिल्टर',
        description:
          'ड्रिपर जाम होने से रोकने के लिए स्क्रीन व डिस्क फिल्टर और घुलनशील खाद देने के लिए वेंचुरी इंजेक्टर।',
      },
      connectors: {
        name: 'कनेक्टर्स और फिटिंग्स',
        shortName: 'कनेक्टर्स',
        description:
          'रिसाव-रहित फिटिंग के लिए ग्रोमेट टेक-ऑफ, जॉइनर, एल्बो, टी और कम्प्रेशन फिटिंग्स।',
      },
      accessories: {
        name: 'कृषि एक्सेसरीज',
        shortName: 'एक्सेसरीज',
        description:
          'पाइपलाइन सुरक्षा और दबाव संतुलन के लिए एयर रिलीज वॉल्व, फ्लश वॉल्व, प्रेशर गेज, पंच टूल और राइजर।',
      },
    },
    home: {
      heroHeadline: 'आधुनिक भारतीय खेती के लिए सटीक ड्रिप और स्प्रिंकलर सिंचाई प्रणाली।',
      heroDescription:
        'द स्प्रिंकलर इंडिया महाराष्ट्र की फसलों और जल स्रोतों के अनुसार यूवी-स्थिर ड्रिप लैटरल, मजबूत ब्रास व मिनी स्प्रिंकलर, एचडीपीई/पीवीसी पाइप और फिल्ट्रेशन सिस्टम उपलब्ध कराती है।',
      heroPrimaryCta: 'सिंचाई उत्पाद देखें',
      heroSecondaryCta: 'अपने खेत की योजना बनाएं',
      rangeEyebrow: 'संपूर्ण कृषि सिंचाई श्रृंखला',
      rangeHeadline: 'पंप हेडर से फसल की जड़ों तक हर आवश्यक घटक',
      viewFullCatalog: 'पूरा तकनीकी कैटलॉग देखें',
      dripMeta: 'जड़-क्षेत्र सूक्ष्म सिंचाई · गन्ना · बागवानी · कपास',
      exploreDrip: 'ड्रिप सिस्टम देखें',
      sprinklerMeta: 'ऊपरी फव्वारा सिंचाई · प्याज · गेहूं · सोयाबीन · दलहन',
      exploreSprinklers: 'स्प्रिंकलर सेट देखें',
      categoryLabel: 'श्रेणी',
      viewProducts: 'उत्पाद देखें',
      beyondEyebrow: 'सिर्फ उपकरण आपूर्ति से आगे',
      beyondHeadline: 'आपके जल स्रोत के अनुसार व्यावहारिक सिंचाई इंजीनियरिंग',
      beyondDescription:
        'एक सफल सिंचाई व्यवस्था अंदाजे से नहीं, बल्कि सटीक हाइड्रोलिक गणना से बनती है। महाराष्ट्र के किसानों के लिए हम खेत की ढलान, फसल दूरी और बोरवेल/कुएं के अनुसार सही पाइप व फिल्टर चुनने में मदद करते हैं।',
      exploreServices: 'सभी कृषि सेवाएं देखें',
      coreServices: [
        {
          num: '01.',
          title: 'खेत का हाइड्रोलिक सर्वे और लेआउट डिजाइन',
          summary:
            'एक भी मीटर पाइप खरीदने से पहले खेत की ढलान, दबाव और फसल कतारों के अनुसार संतुलित ड्रिप या स्प्रिंकलर जोन डिजाइन।',
        },
        {
          num: '02.',
          title: 'ड्रिप और स्प्रिंकलर आपूर्ति एवं इंस्टॉलेशन',
          summary:
            'मेनलाइन, सब-मेन, लैटरल बिछाने और हर कतार तक समान पानी सुनिश्चित करने के लिए प्रेशर टेस्टिंग सहित पूरा मार्गदर्शन।',
        },
        {
          num: '03.',
          title: 'फिल्ट्रेशन और फर्टिगेशन एकीकरण',
          summary:
            'बोरवेल, कुएं या खेत तालाब के पानी की गुणवत्ता के अनुसार स्क्रीन/डिस्क फिल्टर और वेंचुरी खाद इंजेक्टर का सही संयोजन।',
        },
        {
          num: '04.',
          title: 'रखरखाव सहायता और असली स्पेयर पार्ट्स',
          summary:
            'पूरे महाराष्ट्र में ग्रोमेट, जॉइनर, फ्लश वॉल्व, नोजल और फिल्टर कार्ट्रिज की निरंतर उपलब्धता।',
        },
      ],
      pillars: [
        {
          title: 'जल-संरक्षण आधारित डिजाइन',
          body: 'गर्मी के मौसम में कुएं या खेत तालाब के हर लीटर पानी का अधिकतम उपयोग करने के लिए सटीक ड्रिप और कम वाष्पीकरण वाले स्प्रिंकलर लेआउट।',
        },
        {
          title: 'वर्जिन यूवी-स्थिर सामग्री',
          body: 'तेज धूप, दबाव के झटकों और घुलनशील उर्वरकों का सामना करने के लिए चयनित उच्च गुणवत्ता वाले लैटरल, फिटिंग्स और पाइप।',
        },
        {
          title: 'महाराष्ट्र में सीधा तकनीकी समर्थन',
          body: 'पारदर्शी कोटेशन, स्पष्ट सामग्री सूची और बिना किसी बिचौलिए के हमारी सिंचाई टीम से सीधा फोन या व्हाट्सएप संपर्क।',
        },
      ],
      ctaEyebrow: 'द स्प्रिंकलर इंडिया से बात करें',
      ctaHeadline: 'क्या आप अगले सीजन के लिए ड्रिप या स्प्रिंकलर सिंचाई की योजना बना रहे हैं?',
      ctaDescription:
        'अपनी फसल, एकड़ क्षेत्र और महाराष्ट्र का जिला बताएं। हम सटीक उत्पाद सुझाव और स्पष्ट कोटेशन तैयार करेंगे।',
      ctaConsultation: 'निःशुल्क परामर्श लें',
      ctaWhatsApp: 'व्हाट्सएप करें',
      whatsappMessage:
        'नमस्ते द स्प्रिंकलर इंडिया, मैं अपने महाराष्ट्र स्थित खेत के लिए ड्रिप या स्प्रिंकलर सिंचाई विकल्पों पर चर्चा करना चाहता हूँ।',
    },
    about: {
      eyebrow: 'द स्प्रिंकलर इंडिया के बारे में · महाराष्ट्र, भारत',
      headline: 'आधुनिक महाराष्ट्र कृषि के लिए सटीक हाइड्रोलिक इंजीनियरिंग पर आधारित।',
      intro:
        'द स्प्रिंकलर इंडिया महाराष्ट्र में स्थापित एक आधुनिक कृषि सिंचाई उद्यम है, जिसका स्पष्ट उद्देश्य किसानों के लिए विश्वसनीय ड्रिप सिंचाई, स्प्रिंकलर सिस्टम, पाइप और फिल्ट्रेशन की योजना, खरीद और देखभाल को सरल बनाना है।',
      visionLabel: 'हमारा दृष्टिकोण (Vision)',
      visionTitle: 'स्मार्ट सिंचाई। बेहतर खेती।',
      visionBody:
        'महाराष्ट्र के किसानों को अधिक पानी खर्च करने वाली पारंपरिक सिंचाई से सटीक ड्रिप और स्प्रिंकलर प्रणाली की ओर ले जाकर भूजल बचाना, श्रम घटाना और हर एकड़ में बेहतर उपज बढ़ाना।',
      missionLabel: 'हमारा लक्ष्य (Mission)',
      missionTitle: 'विश्वसनीय उपकरण और स्पष्ट तकनीकी सलाह',
      missionBody:
        'चाहे एक एकड़ सब्जी हो या बीस एकड़ गन्ना — हर किसान को लंबे समय तक चलने वाले मानक सूक्ष्म सिंचाई उपकरण और पारदर्शी कृषि मार्गदर्शन उपलब्ध कराना।',
      standardsEyebrow: 'हमारे इंजीनियरिंग मानक',
      standardsHeadline: 'हम पहले दिन से गुणवत्ता कैसे सुनिश्चित करते हैं',
      qualityPillars: [
        {
          title: 'वर्जिन यूवी-स्थिर पॉलिमर',
          detail:
            'महाराष्ट्र की तेज गर्मी में दरार से बचने के लिए हर इनलाइन लैटरल, एलडीपीई कॉइल और फिटिंग में यूवी-स्थिर वर्जिन रेजिन का उपयोग किया जाता है।',
        },
        {
          title: 'समान जल वितरण को प्राथमिकता',
          detail:
            'पंप के दबाव और खेत की ढलान के अनुसार मेनलाइन, सब-मेन व प्रेशर कॉम्पेन्सेटिंग ड्रिपर तय किए जाते हैं ताकि पहली और आखिरी कतार को बराबर पानी मिले।',
        },
        {
          title: 'स्थानीय पानी के अनुसार फिल्ट्रेशन',
          detail:
            'बोरवेल की रेत, कुएं की गाद और खेत तालाब की काई के लिए अलग फिल्टर चाहिए। ड्रिपर जाम होने से रोकने के लिए हम सही स्क्रीन या डिस्क फिल्टर चुनते हैं।',
        },
        {
          title: 'ईमानदार और पारदर्शी सामग्री सूची',
          detail:
            'बिना किसी छिपे बदलाव के स्पष्ट मूल्य निर्धारण और भरोसेमंद स्पेयर पार्ट उपलब्धता से किसानों का दीर्घकालीन विश्वास बनाना ही हमारी पहचान है।',
        },
      ],
      howWeWorkEyebrow: 'हमारी कार्यप्रणाली',
      howWeWorkHeadline: 'पूछताछ से पहली सिंचाई तक किसान-केंद्रित पारदर्शी प्रक्रिया',
      howWeWorkBody:
        'महाराष्ट्र के किसान समुदाय के साथ दीर्घकालीन संबंध बनाने के लिए हर इंस्टॉलेशन और स्पेयर पार्ट ऑर्डर पर हमारी मुख्य टीम सीधा ध्यान देती है।',
      browseProducts: 'उत्पाद देखें',
      talkOnWhatsApp: 'व्हाट्सएप पर बात करें',
      whatsappMessage:
        'नमस्ते द स्प्रिंकलर इंडिया, मैंने आपकी कंपनी के बारे में पढ़ा है और आपसे जुड़ना चाहता हूँ।',
      workflowSteps: [
        {
          step: '01.',
          title: 'आपके खेत और फसल को समझना',
          body: 'हम आपकी फसल की दूरी, एकड़ क्षेत्र, मिट्टी की किस्म, जल स्रोत और पंप हॉर्सपावर से शुरुआत करते हैं।',
        },
        {
          step: '02.',
          title: 'विस्तृत प्रणाली और सामग्री सुझाव',
          body: 'आपको पाइप, लैटरल या स्प्रिंकलर, फिल्टर, वॉल्व और एक्सेसरीज की स्पष्ट और अनावश्यक खर्च रहित सूची मिलती है।',
        },
        {
          step: '03.',
          title: 'समय पर आपूर्ति और फील्ड सेटअप',
          body: 'महाराष्ट्र के जिलों में समय पर डिलीवरी और प्रेशर-टेस्टेड फील्ड असेंबली का पूरा मार्गदर्शन।',
        },
        {
          step: '04.',
          title: 'मौसमी फ्लशिंग और स्पेयर पार्ट्स सहायता',
          body: 'ग्रोमेट, नोजल, फिल्टर रिंग या अतिरिक्त लैटरल के लिए फोन और व्हाट्सएप पर सीधी सहायता।',
        },
      ],
    },
    productsPage: {
      eyebrow: 'कृषि सिंचाई उत्पाद कैटलॉग',
      headline: 'ड्रिप सिस्टम, स्प्रिंकलर, पाइप, फिल्टर और सटीक फिटिंग्स',
      description:
        'तकनीकी विनिर्देश देखें, कई उपकरण अपनी पूछताछ सूची में जोड़ें या अपने खेत के लिए सटीक रेट हेतु सीधे व्हाट्सएप करें।',
      plannerLink: 'फसल के लिए कौन-सा सिस्टम सही है? फार्म प्लानर आजमाएं',
    },
    catalog: {
      allProducts: 'सभी उत्पाद',
      searchPlaceholder: 'पाइप, फसल या SKU खोजें...',
      searchAria: 'सिंचाई उत्पाद खोजें',
      catalogueSummary: 'कैटलॉग सारांश',
      enquiryList: 'पूछताछ सूची',
      showingPrefix: 'दिखा रहे हैं',
      productSingular: 'उत्पाद',
      productPlural: 'उत्पाद',
      inCategoryPrefix: 'श्रेणी:',
      resetFilters: 'फिल्टर रीसेट करें',
      emptyTitle: 'कोई मेल खाने वाला सिंचाई उत्पाद नहीं मिला',
      emptyDescription:
        'फसल के नाम से खोजें (जैसे Sugarcane, Onion, Grapes) या श्रेणी फिल्टर रीसेट करें।',
      showAllProducts: 'सभी उत्पाद दिखाएं',
      idealFor: 'उपयुक्त फसलें:',
      addedToList: 'सूची में जुड़ा',
      addToEnquiry: 'सूची में जोड़ें',
      specsButton: 'विवरण',
      technicalSpecs: 'तकनीकी विनिर्देश',
      keyHighlights: 'मुख्य इंजीनियरिंग विशेषताएं',
      recommendedCrops: 'अनुशंसित फसलें:',
      addToEnquiryList: 'पूछताछ सूची में जोड़ें',
      enquireOnWhatsApp: 'व्हाट्सएप पर पूछें',
      closeSpecs: 'विवरण विंडो बंद करें',
    },
    planner: {
      eyebrow: 'इंटरैक्टिव सिंचाई सलाहकार',
      headline: 'अपने महाराष्ट्र खेत के लिए सही सिंचाई प्रणाली की योजना बनाएं',
      description:
        'कोटेशन मांगने से पहले अपनी फसल, एकड़ क्षेत्र, मिट्टी का प्रकार और जल स्रोत चुनें — और सही दूरी, मेनलाइन साइज व फिल्टर की व्यावहारिक सलाह पाएं।',
      primaryCrop: 'मुख्य फसल',
      farmArea: 'खेत का क्षेत्रफल (एकड़)',
      acreSingular: 'एकड़',
      acrePlural: 'एकड़',
      acreShort: 'एकड़',
      soilProfile: 'मिट्टी का प्रकार',
      waterSource: 'जल स्रोत',
      suggestedZones: 'सुझाए गए जोन',
      zoneSingular: 'जोन',
      zonePlural: 'जोन',
      layoutSpacing: 'लेआउट और कतार दूरी',
      emitterSizing: 'ड्रिपर / स्प्रिंकलर क्षमता',
      pipeSizing: 'अनुमानित पाइप साइज',
      filtrationLabel: 'अनुशंसित फिल्ट्रेशन',
      agronomicNoteLabel: 'कृषि नोट:',
      matchingComponents: 'उपयुक्त द स्प्रिंकलर इंडिया घटक',
      sendToForm: 'यह योजना पूछताछ फॉर्म में भेजें',
      kitAdded: 'किट जुड़ गया',
      addKitToList: 'किट सूची में जोड़ें',
      whatsappPlan: 'यह योजना व्हाट्सएप करें',
      crops: {
        sugarcane: { label: 'गन्ना (Sugarcane)', regionNote: 'पश्चिमी महाराष्ट्र और कोल्हापुर क्षेत्र' },
        grapes: { label: 'अंगूर (Grapes)', regionNote: 'नासिक, सांगली और पुणे के बाग' },
        pomegranate: { label: 'अनार (Pomegranate)', regionNote: 'सोलापुर, नासिक और अहिल्यानगर' },
        onion: { label: 'प्याज और लहसुन (Onion & Garlic)', regionNote: 'नासिक, पुणे और अहिल्यानगर' },
        cotton: { label: 'कपास (Cotton)', regionNote: 'जलगांव, मराठवाड़ा और विदर्भ' },
        banana: { label: 'केला (Banana)', regionNote: 'जलगांव और सोलापुर क्षेत्र' },
        vegetables: {
          label: 'सब्जियां (टमाटर, मिर्च, भिंडी)',
          regionNote: 'महाराष्ट्र के सभी जिले',
        },
        'wheat-soybean': {
          label: 'सोयाबीन, गेहूं और दलहन',
          regionNote: 'विस्तृत क्षेत्र की मौसमी फसलें',
        },
      },
      soils: {
        'light-sandy': 'हल्की / मुरम / रेतीली मिट्टी',
        'medium-black': 'मध्यम काली कपास मिट्टी',
        'heavy-clay': 'गहरी भारी काली चिकनी मिट्टी',
      },
      waterSources: {
        borewell: 'बोरवेल (स्वच्छ / खनिज जल)',
        'open-well': 'खुला कृषि कुआँ',
        'farm-pond-canal': 'खेत तालाब (शेततळे) या नहर',
      },
      systemBadges: {
        'Drip Irrigation': 'ड्रिप सिंचाई',
        'Mini-Sprinkler': 'मिनी-स्प्रिंकलर',
        'Impact Sprinkler': 'इम्पैक्ट स्प्रिंकलर',
      },
    },
    services: {
      eyebrow: 'कृषि सिंचाई सेवाएं',
      headline: 'संपूर्ण खेत सिंचाई योजना, इंस्टॉलेशन और तकनीकी देखभाल',
      description:
        'आपके पहले बोरवेल फिल्टर हेडर से लेकर बड़े मल्टी-जोन बागवानी ड्रिप प्रोजेक्ट तक, द स्प्रिंकलर इंडिया हर चरण में आपके साथ है।',
      items: [
        {
          number: '01.',
          title: 'खेत का हाइड्रोलिक सर्वे और सिंचाई लेआउट योजना',
          category: 'इंस्टॉलेशन-पूर्व इंजीनियरिंग',
          description:
            'हर खेत की मिट्टी की गहराई, ढलान और पानी की उपलब्धता अलग होती है। सामग्री सुझाने से पहले हम मेनलाइन प्रेशर लॉस, जोन विभाजन और दूरी की गणना करते हैं।',
          deliverables: [
            'बागवानी, गन्ना, कपास या सब्जियों के लिए फसल-विशिष्ट दूरी मानचित्र',
            'आपके पंप एचपी और जल प्रवाह के अनुरूप जोन शेड्यूल',
            'स्पष्ट पाइप और फिटिंग मात्रा के साथ पूर्ण सामग्री सूची',
          ],
        },
        {
          number: '02.',
          title: 'टर्नकी ड्रिप और स्प्रिंकलर सिस्टम इंस्टॉलेशन',
          category: 'खेत में निष्पादन',
          description:
            'पीवीसी मेनलाइन सॉल्वेंट जॉइनिंग, सब-मेन कंट्रोल वॉल्व, ग्रोमेट टेक-ऑफ, लैटरल बिछाने, राइजर सेटिंग और अंतिम प्रेशर जांच का समन्वित मार्गदर्शन।',
          deliverables: [
            'पंप आउटलेट के पास व्यवस्थित ट्रेंचिंग और हेडर असेंबली',
            'फिल्टर इनलेट, आउटलेट और अंतिम लैटरल पर प्रेशर गेज सत्यापन',
            'किसानों और ऑपरेटरों के लिए प्रत्यक्ष संचालन प्रशिक्षण',
          ],
        },
        {
          number: '03.',
          title: 'फिल्ट्रेशन और वेंचुरी फर्टिगेशन एकीकरण',
          category: 'जल गुणवत्ता और फसल पोषण',
          description:
            'ड्रिपर जाम होना सूक्ष्म सिंचाई की सबसे बड़ी समस्या है। हम आपके जल स्रोत के साथ सही स्टेनलेस स्क्रीन या वाई-डिस्क फिल्टर और वेंचुरी फर्टिगेशन जोड़ते हैं।',
          deliverables: [
            'जल स्रोत मूल्यांकन (बोरवेल रेत, कुएं की गाद या खेत तालाब की काई)',
            'घुलनशील उर्वरक के समान वितरण के लिए बायपास मैनिफोल्ड सेटअप',
            'मौसम के अनुसार स्पष्ट बैकवॉश और फ्लशिंग शेड्यूल',
          ],
        },
        {
          number: '04.',
          title: 'सिस्टम रखरखाव, फ्लशिंग और स्पेयर पार्ट्स आपूर्ति',
          category: 'बिक्री उपरांत निरंतर सहायता',
          description:
            'मौजूदा या नई ड्रिप और स्प्रिंकलर लाइनों को हर सीजन सुचारू रखने के लिए असली कनेक्टर, एंड कैप, स्प्रिंकलर नोजल, एयर वॉल्व और फिल्टर कार्ट्रिज।',
          deliverables: [
            'खनिज जमाव रोकने के लिए सुरक्षित एसिड और क्लोरीन फ्लशिंग मार्गदर्शन',
            '16 मिमी जॉइनर, ग्रोमेट, रिंग और नोजल की त्वरित आपूर्ति',
            'फोन या व्हाट्सएप पर लीकेज और प्रेशर समस्या का समाधान',
          ],
        },
        {
          number: '05.',
          title: 'सूक्ष्म सिंचाई दस्तावेज और तकनीकी मार्गदर्शन',
          category: 'किसान सलाहकार सेवा',
          description:
            'कृषि सूक्ष्म सिंचाई आवेदनों के लिए लेआउट विवरण, तकनीकी कोटेशन और घटक विनिर्देश तैयार करने में हम स्पष्ट तकनीकी कोटेशन व दस्तावेज सहायता देते हैं।',
          deliverables: [
            'फसल-वार व्यवस्थित तकनीकी कोटेशन और पाइप साइज शीट',
            'पात्र ड्रिप और स्प्रिंकलर घटकों की स्पष्ट तकनीकी चेकलिस्ट',
            'महाराष्ट्र के किसानों के लिए समर्पित समन्वय सहायता',
          ],
        },
      ],
      bookingTitle: 'खेत सिंचाई परामर्श बुक करें',
      bookingDescription:
        'हमें अपना महाराष्ट्र जिला, फसल योजना और जल स्रोत बताएं। हमारी टीम व्यावहारिक लेआउट और कोटेशन तैयार करेगी।',
      openEnquiryForm: 'पूछताछ फॉर्म खोलें',
      chatWhatsApp: 'व्हाट्सएप पर चैट करें',
      callUs: 'कॉल करें',
      whatsappMessage:
        'नमस्ते द स्प्रिंकलर इंडिया, मैं अपने खेत के लिए सिंचाई परामर्श / लेआउट चर्चा बुक करना चाहता हूँ।',
    },
    contact: {
      eyebrow: 'द स्प्रिंकलर इंडिया से संपर्क करें',
      headline: 'अपने खेत के लिए स्पष्ट सिंचाई कोटेशन प्राप्त करें',
      description:
        'हमें सीधे कॉल करें, फसल और एकड़ की जानकारी के साथ व्हाट्सएप करें या नीचे दिया गया फॉर्म भरें। हम पूरे महाराष्ट्र के किसानों को सेवा देते हैं।',
      directChannelsTitle: 'सीधे संपर्क माध्यम',
      phoneEnquiry: 'फोन पूछताछ',
      whatsappDirect: 'सीधा व्हाट्सएप',
      startWhatsAppChat: 'हमारी टीम के साथ व्हाट्सएप चैट शुरू करें',
      emailLabel: 'ईमेल',
      officeAddressLabel: 'कार्यालय का पता',
      workingHoursLabel: 'कार्य समय',
      whatsappNow: 'व्हाट्सएप करें',
      callDirectly: 'सीधे कॉल करें',
      coverageTitle: 'संपूर्ण महाराष्ट्र में आपूर्ति और सेवा क्षेत्र',
      coverageDescription:
        'हम महाराष्ट्र के प्रमुख कृषि क्षेत्रों में किसानों के लिए उत्पाद आपूर्ति और सिंचाई परामर्श समन्वित करते हैं:',
      districts: [
        'पुणे',
        'नासिक',
        'अहिल्यानगर (अहमदनगर)',
        'सातारा',
        'सांगली',
        'कोल्हापुर',
        'सोलापुर',
        'जलगांव',
        'छत्रपति संभाजीनगर',
        'नागपुर',
        'लातूर',
        'बारामती और इंदापुर',
      ],
      otherDistrict: 'महाराष्ट्र का अन्य जिला',
      whatsappMessage:
        'नमस्ते द स्प्रिंकलर इंडिया, मैं अपने महाराष्ट्र स्थित खेत के लिए सिंचाई कोटेशन चाहता हूँ।',
      formTitle: 'अपनी सिंचाई पूछताछ भेजें',
      formDescription:
        'सटीक उत्पाद सलाह और मूल्य के लिए अपनी फसल, एकड़ क्षेत्र और महाराष्ट्र का जिला साझा करें।',
      shortlistedAttached: 'चयनित उत्पाद संलग्न हैं',
      fullNameLabel: 'पूरा नाम',
      fullNamePlaceholder: 'जैसे राजेश देशमुख',
      phoneLabel: 'मोबाइल / व्हाट्सएप नंबर',
      phonePlaceholder: '10 अंकों का मोबाइल नंबर',
      emailFieldLabel: 'ईमेल पता',
      optionalTag: '(वैकल्पिक)',
      districtLabel: 'महाराष्ट्र में जिला',
      acresLabel: 'अनुमानित खेत क्षेत्र (एकड़)',
      acresPlaceholder: 'जैसे 4',
      cropLabel: 'मुख्य फसलें',
      cropPlaceholder: 'जैसे गन्ना, अंगूर, प्याज',
      interestLabel: 'आवश्यक उत्पाद या सेवा',
      interestOptions: [
        { value: 'Drip Irrigation System', label: 'ड्रिप सिंचाई प्रणाली (Drip Irrigation)' },
        { value: 'Sprinkler Irrigation System', label: 'स्प्रिंकलर सिंचाई प्रणाली (Sprinkler)' },
        { value: 'Mini-Sprinkler / Rain Gun', label: 'मिनी-स्प्रिंकलर / रेन गन' },
        { value: 'HDPE / PVC Irrigation Pipes', label: 'एचडीपीई / पीवीसी सिंचाई पाइप' },
        { value: 'Filtration & Venturi Fertigation', label: 'फिल्ट्रेशन और वेंचुरी फर्टिगेशन' },
        { value: 'Connectors & Spare Accessories', label: 'कनेक्टर्स और स्पेयर एक्सेसरीज' },
        {
          value: 'Complete Farm Survey & Installation',
          label: 'संपूर्ण खेत सर्वे और इंस्टॉलेशन',
        },
      ],
      messageLabel: 'आवश्यकता का विवरण',
      messagePlaceholder:
        'अपने जल स्रोत, कतार दूरी या आवश्यक पाइप/स्प्रिंकलर मात्रा के बारे में बताएं...',
      submittingLabel: 'पूछताछ भेजी जा रही है...',
      submitLabel: 'सिंचाई पूछताछ भेजें',
      receivedBadge: 'पूछताछ प्राप्त हुई',
      thankYouTitle: 'द स्प्रिंकलर इंडिया से संपर्क करने के लिए धन्यवाद',
      referencePrefix: 'आपका पूछताछ संदर्भ क्रमांक है',
      contactBackPrefix: 'हमारी सिंचाई टीम आपसे संपर्क करेगी',
      duringHoursPrefix: 'कार्य समय के दौरान',
      sendFasterWhatsApp: 'व्हाट्सएप से तुरंत भेजें',
      submitAnother: 'एक और पूछताछ भेजें',
      networkError:
        'पूछताछ भेजते समय नेटवर्क त्रुटि हुई। आप सीधे व्हाट्सएप पर भी संपर्क कर सकते हैं।',
      validationErrors: {
        fullName: 'कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।',
        phone: 'कृपया एक मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।',
        email: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
        district: 'कृपया महाराष्ट्र में अपना जिला चुनें।',
        farmAreaAcres: 'कृपया एकड़ में मान्य खेत क्षेत्र दर्ज करें।',
        interest: 'कृपया आवश्यक उत्पाद या सेवा चुनें।',
        message: 'कृपया अपने खेत या आवश्यकता का संक्षिप्त विवरण लिखें (कम से कम 10 अक्षर)।',
      },
    },
    drawer: {
      title: 'आपकी पूछताछ सूची',
      itemSingular: 'उत्पाद',
      itemPlural: 'उत्पाद',
      shortlistedSuffix: 'कोटेशन के लिए चयनित',
      closeAria: 'पूछताछ सूची बंद करें',
      emptyTitle: 'अभी कोई उत्पाद चयनित नहीं है',
      emptyDescription:
        'हमारा सिंचाई कैटलॉग देखें और संयुक्त कोटेशन के लिए "सूची में जोड़ें" पर क्लिक करें।',
      browseProducts: 'उत्पाद देखें',
      unitsLabel: 'सेट / संख्या:',
      sendWhatsApp: 'सूची व्हाट्सएप पर भेजें',
      completeForm: 'पूछताछ फॉर्म पूरा करें',
      downloadList: 'सूची डाउनलोड करें (.txt)',
      clearList: 'सूची खाली करें',
      whatsappHeader:
        'नमस्ते द स्प्रिंकलर इंडिया, कृपया इन सिंचाई उपकरणों की कीमत और उपलब्धता बताएं:',
    },
  },
};

const PRODUCT_LOCALIZATION: Record<
  Exclude<Locale, 'en'>,
  Record<string, { name: string; tagline: string }>
> = {
  mr: {
    'inline-flat-drip-16mm': {
      name: '१६ मिमी सिलिंड्रिकल व फ्लॅट इनलाईन ठिबक लॅटरल',
      tagline: 'लांब ओळींसाठी अँटी-क्लॉग प्रवाहासह अचूक ठिबक नळी',
    },
    'online-pc-dripper-system': {
      name: 'प्रेशर कॉम्पेन्सेटिंग (PC) ऑनलाईन ड्रीपर संच',
      tagline: 'चढ-उताराच्या फळबागांमध्ये समान पाणी वितरण',
    },
    'micro-tube-pot-drip': {
      name: 'मायक्रो-ट्यूब आणि स्टेक एमिटर संच',
      tagline: 'नर्सरी, पॉलीहाऊस आणि नवीन रोपांसाठी अचूक पाणी',
    },
    'brass-impact-sprinkler': {
      name: 'हेवी-ड्युटी ब्रास इम्पॅक्ट स्प्रिंकलर हेड (३/४")',
      tagline: 'गंजरोधक पितळी संरचनेसह ३६०° समान तुषार सिंचन',
    },
    'mini-sprinkler-assembly': {
      name: 'ओव्हरहेड मिनी-स्प्रिंकलर प्रणाली (संपूर्ण संच)',
      tagline: 'कांदा व नाजूक भाजीपाल्यासाठी सौम्य पावसाचे थेंब',
    },
    'high-throw-rain-gun': {
      name: 'गिअर व इम्पॅक्ट हाय-थ्रो कृषी रेन गन',
      tagline: 'मोठ्या क्षेत्रासाठी लांब पल्ल्याचे वेगवान सिंचन',
    },
    'hdpe-quick-coupler-pipe': {
      name: 'क्विक-कपलरसह एचडीपीई स्प्रिंकलर पाईप',
      tagline: 'रबर रिंगसह गळतीमुक्त व हलके पोर्टेबल स्प्रिंकलर पाईप',
    },
    'rigid-pvc-mainline-pipe': {
      name: 'रिजिड यूपिव्हीसी कृषी मेन व सब-मेन पाईप',
      tagline: 'कमी घर्षणासह भूमिगत पाणी वाहतुकीसाठी मजबूत पाईप',
    },
    'hdpe-coil-submain': {
      name: 'लवचिक काळा एचडीपीई सिंचन कॉइल पाईप',
      tagline: 'वळणदार शेतबांधासाठी सलग व टिकाऊ पाणी नळी',
    },
    'y-type-disc-filter': {
      name: 'उच्च क्षमतेचा वाय-टाईप डिस्क फिल्टर (२" / २.५" / ३")',
      tagline: 'बोअरवेल व शेततळ्याच्या पाण्यासाठी सखोल गाळण क्षमता',
    },
    'stainless-screen-filter': {
      name: 'स्टेनलेस स्टील मेश स्क्रीन फिल्टर संच',
      tagline: 'स्वच्छ बोअरवेल व विहिरीच्या पाण्यासाठी टिकाऊ फिल्टर',
    },
    'venturi-fertigation-injector': {
      name: 'मॅनिफोल्डसह व्हेंचुरी खत इंजेक्टर संच',
      tagline: 'वीजेशिवाय ठिबकद्वारे थेट मुळांशी विद्राव्य खते',
    },
    'grommet-takeoff-kit': {
      name: 'ग्रॉमेट आणि बार्ब्ड टेक-ऑफ कनेक्टर संच (१६ मिमी)',
      tagline: 'पीव्हीसी सब-मेनमधून गळतीमुक्त लॅटरल जोडणी',
    },
    'drip-joiners-elbows-tees': {
      name: 'ठिबक जॉईनर्स, एल्बो, टी आणि एंड कॅप्स',
      tagline: 'लॅटरल दुरुस्ती व सुबक मांडणीसाठी संपूर्ण फिटिंग्ज',
    },
    'pp-compression-fittings': {
      name: 'हेवी-ड्युटी पीपी कॉम्प्रेशन कपलर्स व एल्बो',
      tagline: 'एचडीपीई सब-मेनसाठी टूल-फ्री मजबूत जोडणी',
    },
    'air-vacuum-release-valve': {
      name: 'कायनेटिक एअर आणि व्हॅक्यूम रिलीज व्हॉल्व्ह (१" / २")',
      tagline: 'पाईपलाईनला एअर लॉक व व्हॅक्यूमपासून संरक्षण',
    },
    'flush-control-valve-set': {
      name: 'पीव्हीसी फ्लश व्हॉल्व्ह व पीपी कंट्रोल बॉल व्हॉल्व्ह',
      tagline: 'सोपे झोन नियंत्रण आणि झटपट गाळ काढणी',
    },
    'pressure-gauge-punch-kit': {
      name: 'ग्लिसरीन प्रेशर गेज व लॅटरल पंच टूल किट',
      tagline: 'अचूक दाब मोजणी आणि स्वच्छ फील्ड बसवणी साधने',
    },
  },
  hi: {
    'inline-flat-drip-16mm': {
      name: '16 मिमी सिलिंड्रिकल व फ्लैट इनलाइन ड्रिप लैटरल',
      tagline: 'लंबी कतारों के लिए एंटी-क्लॉग प्रवाह वाली सटीक ड्रिप लाइन',
    },
    'online-pc-dripper-system': {
      name: 'प्रेशर कॉम्पेन्सेटिंग (PC) ऑनलाइन ड्रिपर किट',
      tagline: 'ऊँची-नीची बागवानी भूमि में एकसमान जल वितरण',
    },
    'micro-tube-pot-drip': {
      name: 'माइक्रो-ट्यूब और स्टेक एमिटर असेंबली',
      tagline: 'नर्सरी, पॉलीहाउस और पौधों के लिए लक्षित सूक्ष्म सिंचाई',
    },
    'brass-impact-sprinkler': {
      name: 'हेवी-ड्यूटी ब्रास इम्पैक्ट स्प्रिंकलर हेड (3/4")',
      tagline: 'जंग-रोधी पीतल बॉडी के साथ 360° समान फव्वारा सिंचाई',
    },
    'mini-sprinkler-assembly': {
      name: 'ओवरहेड मिनी-स्प्रिंकलर सिस्टम (पूर्ण सेट)',
      tagline: 'प्याज और नाजुक सब्जियों के लिए कोमल बारिश जैसी बूंदें',
    },
    'high-throw-rain-gun': {
      name: 'गियर और इम्पैक्ट हाई-थ्रो कृषि रेन गन',
      tagline: 'बड़े खेतों के लिए लंबी दूरी की तेज सिंचाई',
    },
    'hdpe-quick-coupler-pipe': {
      name: 'क्विक-कपलर सहित एचडीपीई स्प्रिंकलर पाइप',
      tagline: 'रबर रिंग के साथ रिसाव-रहित पोर्टेबल स्प्रिंकलर लाइन',
    },
    'rigid-pvc-mainline-pipe': {
      name: 'रिजिड यूपीवीसी कृषि मेन और सब-मेन पाइप',
      tagline: 'कम घर्षण के साथ भूमिगत जल परिवहन के लिए मजबूत पाइप',
    },
    'hdpe-coil-submain': {
      name: 'लचीला काला एचडीपीई सिंचाई कॉइल पाइप',
      tagline: 'असमान खेत सीमाओं के लिए निरंतर और टिकाऊ पाइपलाइन',
    },
    'y-type-disc-filter': {
      name: 'हाई-कैपेसिटी वाई-टाइप डिस्क फिल्टर (2" / 2.5" / 3")',
      tagline: 'बोरवेल और खेत तालाब के पानी के लिए गहरी निस्पंदन क्षमता',
    },
    'stainless-screen-filter': {
      name: 'स्टेनलेस स्टील मेश स्क्रीन फिल्टर असेंबली',
      tagline: 'स्वच्छ बोरवेल और कुएं के पानी के लिए विश्वसनीय फिल्टर',
    },
    'venturi-fertigation-injector': {
      name: 'मैनिफोल्ड सहित वेंचुरी उर्वरक इंजेक्टर सेट',
      tagline: 'बिना बिजली के ड्रिप लाइन से सीधे जड़ों तक खाद',
    },
    'grommet-takeoff-kit': {
      name: 'ग्रोमेट और बार्ब्ड टेक-ऑफ कनेक्टर सेट (16 मिमी)',
      tagline: 'पीवीसी सब-मेन से रिसाव-रहित लैटरल कनेक्शन',
    },
    'drip-joiners-elbows-tees': {
      name: 'ड्रिप जॉइनर, एल्बो, टी और एंड कैप',
      tagline: 'लैटरल मरम्मत और व्यवस्थित लेआउट के लिए पूर्ण फिटिंग्स',
    },
    'pp-compression-fittings': {
      name: 'हेवी-ड्यूटी पीपी कम्प्रेशन कपलर और एल्बो',
      tagline: 'एचडीपीई सब-मेन के लिए टूल-फ्री मजबूत मैकेनिकल जॉइंट',
    },
    'air-vacuum-release-valve': {
      name: 'काइनेटिक एयर और वैक्यूम रिलीज वॉल्व (1" / 2")',
      tagline: 'पाइपलाइन को एयर लॉक और वैक्यूम क्षति से सुरक्षा',
    },
    'flush-control-valve-set': {
      name: 'पीवीसी फ्लश वॉल्व और पीपी कंट्रोल बॉल वॉल्व',
      tagline: 'आसान जोन नियंत्रण और त्वरित गाद फ्लशिंग',
    },
    'pressure-gauge-punch-kit': {
      name: 'ग्लिसरीन प्रेशर गेज और लैटरल पंच टूल किट',
      tagline: 'सटीक दबाव निगरानी और स्वच्छ फील्ड इंस्टॉलेशन उपकरण',
    },
  },
};

export function getLocalizedProduct(
  product: IrrigationProduct,
  locale: Locale
): { name: string; tagline: string } {
  if (locale === 'en') return { name: product.name, tagline: product.tagline };
  const entry = PRODUCT_LOCALIZATION[locale][product.id];
  return entry ?? { name: product.name, tagline: product.tagline };
}

export function localizeIrrigationPlan(
  plan: IrrigationRecommendation,
  input: PlannerInput,
  locale: Locale
): IrrigationRecommendation {
  if (locale === 'en') return plan;

  const dict = TRANSLATIONS[locale].planner;
  const cropLabel = dict.crops[input.crop].label;

  if (locale === 'mr') {
    const mainlineSize =
      input.crop === 'wheat-soybean'
        ? plan.acres <= 4
          ? '६३ मिमी एचडीपीई क्विक-कपलर लाईन'
          : '७५ मिमी एचडीपीई क्विक-कपलर लाईन'
        : plan.acres <= 2
          ? '६३ मिमी पीव्हीसी मेन / ५० मिमी सब-मेन'
          : plan.acres <= 6
            ? '७५ मिमी पीव्हीसी मेन / ६३ मिमी सब-मेन'
            : plan.acres <= 15
              ? '९० मिमी पीव्हीसी मेन / ६३ मिमी सब-मेन'
              : '११० मिमी पीव्हीसी मेन / ७५ मिमी सब-मेन';

    const filtrationRecommendation =
      input.crop === 'wheat-soybean'
        ? input.waterSource === 'farm-pond-canal'
          ? 'सक्शन फूट स्ट्रेनर + २.५" प्राथमिक स्क्रीन फिल्टर'
          : 'पंप सक्शन स्ट्रेनर + इनलाईन स्क्रीन फिल्टर'
        : input.waterSource === 'farm-pond-canal'
          ? 'सँड / हायड्रोसायक्लोन + २.५" वाय-टाईप डिस्क फिल्टर (१२० मेश) — शेवाळ व गाळासाठी'
          : input.waterSource === 'open-well'
            ? '२" / २.५" वाय-टाईप डिस्क फिल्टर (१२० मेश) आणि ड्युअल प्रेशर गेज'
            : '२" स्टेनलेस स्टील स्क्रीन फिल्टर (१२० मेश) फ्लश पोर्टसह';

    if (input.crop === 'wheat-soybean') {
      return {
        ...plan,
        cropLabel,
        recommendedSystem: 'पोर्टेबल एचडीपीई ब्रास इम्पॅक्ट स्प्रिंकलर संच',
        spacingSpec: '१२ मी × १२ मी स्प्रिंकलर अंतर (६३/७५ मिमी क्विक-कपलर एचडीपीई पाईपसह)',
        emitterOrNozzleSpec: '३/४" ब्रास इम्पॅक्ट स्प्रिंकलर (१,५०० – २,००० LPH @ २.५–३.० बार)',
        mainlineSize,
        filtrationRecommendation,
        waterEfficiencyNote:
          'मोकाट पाण्याऐवजी समान तुषार सिंचनामुळे पाण्याची मोठी बचत होते आणि जमीन भुसभुशीत राहते.',
        fertigationNote: 'पाणी पाळीसोबत फवारणी नियोजन करणे अधिक सोपे जाते.',
      };
    }

    if (input.crop === 'onion') {
      return {
        ...plan,
        cropLabel,
        recommendedSystem: 'ओव्हरहेड मिनी-स्प्रिंकलर किंवा १६ मिमी इनलाईन ठिबक',
        spacingSpec: '९ मी × ९ मी मिनी-स्प्रिंकलर (किंवा १.२ मी बेडवर ३० सेमी अंतराची इनलाईन ठिबक)',
        emitterOrNozzleSpec: '५००–६५० LPH रोटेटिंग मिनी-स्प्रिंकलर @ २.० बार — एकसारख्या कांद्यासाठी',
        mainlineSize,
        filtrationRecommendation,
        waterEfficiencyNote:
          'बारीक थेंबांमुळे उथळ मुळांवर पोपडा धरत नाही आणि कांद्याचा आकार एकसमान मिळतो.',
        fertigationNote: 'उन्हाळ्यात मिनी-स्प्रिंकलरमुळे पीक परिसर थंड राहतो; ठिबकसह व्हेंचुरी उपयुक्त ठरते.',
      };
    }

    if (input.crop === 'grapes' || input.crop === 'pomegranate') {
      return {
        ...plan,
        cropLabel,
        recommendedSystem: 'प्रेशर कॉम्पेन्सेटिंग (PC) ऑनलाईन फळबाग ठिबक प्रणाली',
        spacingSpec:
          input.crop === 'grapes'
            ? '२.४ मी – ३.० मी ओळ अंतर · १६ मिमी लॅटरल + प्रति वेल २ PC ड्रीपर्स'
            : '४.५ मी × ३.० मी बाग अंतर · १६ मिमी लॅटरल + प्रति झाड २ ते ४ PC ड्रीपर्स',
        emitterOrNozzleSpec:
          input.soil === 'heavy-clay'
            ? '४.० LPH प्रेशर कॉम्पेन्सेटिंग ऑनलाईन ड्रीपर्स'
            : '४.० / ८.० LPH प्रेशर कॉम्पेन्सेटिंग ऑनलाईन ड्रीपर्स',
        mainlineSize,
        filtrationRecommendation,
        waterEfficiencyNote:
          'उताराच्या शेतातही प्रत्येक झाडाला समान पाणी व खते मिळतात, ज्यामुळे फळांची गुणवत्ता सुधारते.',
        fertigationNote: 'टप्प्याटप्प्याने विद्राव्य खते देण्यासाठी १" व्हेंचुरी फर्टिगेशन संच शिफारसनीय.',
      };
    }

    const mrSpacing: Record<'sugarcane' | 'cotton' | 'banana' | 'vegetables', string> = {
      sugarcane: '१.५ मी (५ फूट) जोड-ओळ लॅटरल अंतर · ४० सेमी ड्रीपर अंतर',
      cotton: '१.२ मी – १.५ मी ओळ अंतर · ४० सेमी ड्रीपर अंतर',
      banana: '१.५ मी – १.८ मी ओळ अंतर · ४०–५० सेमी ड्रीपर अंतर',
      vegetables: '१.२ मी गादीवाफा अंतर · ३० सेमी ड्रीपर अंतर',
    };

    const mrDischarge =
      input.soil === 'light-sandy'
        ? 'हलक्या जमिनीत झटपट ओलाव्यासाठी ४.० LPH ड्रीपर्स'
        : input.soil === 'heavy-clay'
          ? 'भारी काळ्या जमिनीत पाणी साचू नये म्हणून २.० LPH ड्रीपर्स'
          : 'मध्यम काळ्या जमिनीसाठी संतुलित २.० – ४.० LPH ड्रीपर्स';

    return {
      ...plan,
      cropLabel,
      recommendedSystem: '१६ मिमी व्हर्जिन LLDPE इनलाईन ठिबक सिंचन प्रणाली',
      spacingSpec: mrSpacing[input.crop],
      emitterOrNozzleSpec: mrDischarge,
      mainlineSize,
      filtrationRecommendation,
      waterEfficiencyNote:
        'थेट मुळाशी पाणी दिल्यामुळे तण वाढ कमी होते आणि प्रत्येक लिटर पाण्याचा उत्तम उपयोग होतो.',
      fertigationNote: 'विद्राव्य खते देण्यासाठी ३/४" किंवा १" व्हेंचुरी फर्टिगेशन मॅनिफोल्ड जोडा.',
    };
  }

  // Hindi (hi)
  const hiMainline =
    input.crop === 'wheat-soybean'
      ? plan.acres <= 4
        ? '63 मिमी एचडीपीई क्विक-कपलर लाइन'
        : '75 मिमी एचडीपीई क्विक-कपलर लाइन'
      : plan.acres <= 2
        ? '63 मिमी पीवीसी मेन / 50 मिमी सब-मेन'
        : plan.acres <= 6
          ? '75 मिमी पीवीसी मेन / 63 मिमी सब-मेन'
          : plan.acres <= 15
            ? '90 मिमी पीवीसी मेन / 63 मिमी सब-मेन'
            : '110 मिमी पीवीसी मेन / 75 मिमी सब-मेन';

  const hiFiltration =
    input.crop === 'wheat-soybean'
      ? input.waterSource === 'farm-pond-canal'
        ? 'सक्शन फुट स्ट्रेनर + 2.5" प्राइमरी स्क्रीन फिल्टर'
        : 'पंप सक्शन स्ट्रेनर + इनलाइन स्क्रीन फिल्टर'
      : input.waterSource === 'farm-pond-canal'
        ? 'सैंड / हाइड्रोसाइक्लोन + 2.5" वाई-टाइप डिस्क फिल्टर (120 मेश) — काई व गाद सुरक्षा हेतु'
        : input.waterSource === 'open-well'
          ? '2" / 2.5" वाई-टाइप डिस्क फिल्टर (120 मेश) ड्यूल प्रेशर गेज सहित'
          : '2" स्टेनलेस स्टील स्क्रीन फिल्टर (120 मेश) फ्लश पोर्ट सहित';

  if (input.crop === 'wheat-soybean') {
    return {
      ...plan,
      cropLabel,
      recommendedSystem: 'पोर्टेबल एचडीपीई ब्रास इम्पैक्ट स्प्रिंकलर सेट',
      spacingSpec: '12 मी × 12 मी स्प्रिंकलर ग्रिड (63/75 मिमी क्विक-कपलर एचडीपीई पाइप के साथ)',
      emitterOrNozzleSpec: '3/4" ब्रास इम्पैक्ट स्प्रिंकलर (1,500 – 2,000 LPH @ 2.5–3.0 बार)',
      mainlineSize: hiMainline,
      filtrationRecommendation: hiFiltration,
      waterEfficiencyNote:
        'खुली सिंचाई के बजाय संतुलित फव्वारा सिंचाई से पानी की बचत होती है और मिट्टी भुरभुरी रहती है।',
      fertigationNote: 'समान ऊपरी सिंचाई के साथ पत्तियों पर छिड़काव शेड्यूल करना आसान होता है।',
    };
  }

  if (input.crop === 'onion') {
    return {
      ...plan,
      cropLabel,
      recommendedSystem: 'ओवरहेड मिनी-स्प्रिंकलर या 16 मिमी इनलाइन ड्रिप',
      spacingSpec: '9 मी × 9 मी मिनी-स्प्रिंकलर ग्रिड (या 1.2 मी बेड पर 30 सेमी इनलाइन ड्रिप)',
      emitterOrNozzleSpec: '500–650 LPH रोटेटिंग मिनी-स्प्रिंकलर @ 2.0 बार — समान कंद विकास हेतु',
      mainlineSize: hiMainline,
      filtrationRecommendation: hiFiltration,
      waterEfficiencyNote:
        'बारीक बूंदें उथली जड़ों के ऊपर पपड़ी नहीं बनने देतीं और प्याज का आकार एकसमान बनता है।',
      fertigationNote: 'गर्मियों में मिनी-स्प्रिंकलर फसल का तापमान ठंडा रखते हैं; ड्रिप के साथ वेंचुरी उत्तम है।',
    };
  }

  if (input.crop === 'grapes' || input.crop === 'pomegranate') {
    return {
      ...plan,
      cropLabel,
      recommendedSystem: 'प्रेशर कॉम्पेन्सेटिंग (PC) ऑनलाइन बागवानी ड्रिप सिस्टम',
      spacingSpec:
        input.crop === 'grapes'
          ? '2.4 मी – 3.0 मी कतार दूरी · 16 मिमी लैटरल + प्रति बेल 2 PC ड्रिपर'
          : '4.5 मी × 3.0 मी बाग दूरी · 16 मिमी लैटरल + प्रति पौधा 2 से 4 PC ड्रिपर',
      emitterOrNozzleSpec:
        input.soil === 'heavy-clay'
          ? '4.0 LPH प्रेशर कॉम्पेन्सेटिंग ऑनलाइन ड्रिपर'
          : '4.0 / 8.0 LPH प्रेशर कॉम्पेन्सेटिंग ऑनलाइन ड्रिपर',
      mainlineSize: hiMainline,
      filtrationRecommendation: hiFiltration,
      waterEfficiencyNote:
        'ढलान वाले खेतों में भी हर पौधे को बराबर पानी व पोषण मिलता है, जिससे फल की गुणवत्ता बेहतर होती है।',
      fertigationNote: 'चरणबद्ध घुलनशील खाद के लिए 1" वेंचुरी फर्टिगेशन यूनिट की सलाह दी जाती है।',
    };
  }

  const hiSpacing: Record<'sugarcane' | 'cotton' | 'banana' | 'vegetables', string> = {
    sugarcane: '1.5 मी (5 फीट) पेयर्ड-रो लैटरल दूरी · 40 सेमी ड्रिपर अंतराल',
    cotton: '1.2 मी – 1.5 मी कतार दूरी · 40 सेमी ड्रिपर अंतराल',
    banana: '1.5 मी – 1.8 मी कतार दूरी · 40–50 सेमी ड्रिपर अंतराल',
    vegetables: '1.2 मी उठी हुई क्यारी दूरी · 30 सेमी ड्रिपर अंतराल',
  };

  const hiDischarge =
    input.soil === 'light-sandy'
      ? 'हल्की मिट्टी में तेज नमी के लिए 4.0 LPH ड्रिपर'
      : input.soil === 'heavy-clay'
        ? 'भारी काली मिट्टी में जलभराव रोकने हेतु 2.0 LPH ड्रिपर'
        : 'मध्यम काली मिट्टी के लिए संतुलित 2.0 – 4.0 LPH ड्रिपर';

  return {
    ...plan,
    cropLabel,
    recommendedSystem: '16 मिमी वर्जिन LLDPE इनलाइन ड्रिप सिंचाई प्रणाली',
    spacingSpec: hiSpacing[input.crop],
    emitterOrNozzleSpec: hiDischarge,
    mainlineSize: hiMainline,
    filtrationRecommendation: hiFiltration,
    waterEfficiencyNote:
      'सीधे जड़ों तक पानी पहुँचने से खरपतवार कम उगते हैं और हर लीटर पानी का अधिकतम उपयोग होता है।',
    fertigationNote: 'घुलनशील खाद सीधे जड़ों तक देने के लिए 3/4" या 1" वेंचुरी फर्टिगेशन मैनिफोल्ड जोड़ें।',
  };
}
