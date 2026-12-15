export type ProductCategoryId =
  | 'drip'
  | 'sprinkler'
  | 'pipes'
  | 'filters'
  | 'connectors'
  | 'accessories';

export interface ProductCategory {
  id: ProductCategoryId;
  name: string;
  shortName: string;
  description: string;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface IrrigationProduct {
  id: string;
  name: string;
  category: ProductCategoryId;
  sku: string;
  tagline: string;
  description: string;
  image: string;
  idealCrops: string[];
  highlights: string[];
  specs: ProductSpec[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'drip',
    name: 'Drip Irrigation Systems',
    shortName: 'Drip Systems',
    description:
      'Precision inline and online root-zone watering systems engineered for uniform discharge across varied field slopes.',
    image: '/images/product-drip.jpg',
  },
  {
    id: 'sprinkler',
    name: 'Sprinkler Irrigation Systems',
    shortName: 'Sprinklers',
    description:
      'Impact sprinklers, rain guns, and micro-sprinklers delivering balanced overhead moisture for field and vegetable crops.',
    image: '/images/product-sprinkler.jpg',
  },
  {
    id: 'pipes',
    name: 'Irrigation Pipes',
    shortName: 'Irrigation Pipes',
    description:
      'UV-stabilized HDPE coils, rigid PVC mainlines, and flexible delivery pipes built for Maharashtra summers and field pressure.',
    image: '/images/product-pipes-filtration.jpg',
  },
  {
    id: 'filters',
    name: 'Filtration & Fertigation',
    shortName: 'Filters',
    description:
      'Screen, disc, and hydrocyclone filters paired with venturi injectors to prevent emitter clogging and nourish crops cleanly.',
    image: '/images/product-pipes-filtration.jpg',
  },
  {
    id: 'connectors',
    name: 'Connectors & Fittings',
    shortName: 'Connectors',
    description:
      'Leak-resistant grommet take-offs, barbed joiners, elbows, tees, and compression fittings for rapid field assembly.',
    image: '/images/product-connectors.jpg',
  },
  {
    id: 'accessories',
    name: 'Agricultural Accessories',
    shortName: 'Accessories',
    description:
      'Air release valves, flush valves, pressure gauges, punch tools, and risers that protect system longevity and pressure balance.',
    image: '/images/product-connectors.jpg',
  },
];

export const PRODUCTS: IrrigationProduct[] = [
  {
    id: 'inline-flat-drip-16mm',
    name: '16mm Cylindrical & Flat Inline Drip Lateral',
    category: 'drip',
    sku: 'SI-DRP-1604',
    tagline: 'Anti-clog turbulent flow path for long row runs',
    description:
      'Extruded from 100% virgin UV-stabilized LLDPE with integrated precision emitters molded inside the wall. Designed for uniform root-zone moisture in sugarcane, cotton, banana, and row vegetables.',
    image: '/images/product-drip.jpg',
    idealCrops: ['Sugarcane', 'Cotton', 'Onion', 'Vegetables', 'Banana'],
    highlights: [
      'Wide turbulent labyrinth flow path resists silt and salt deposits',
      'UV-stabilized virgin polymer built for high ambient heat',
      'Available in 30 cm, 40 cm, 50 cm, and 60 cm emitter spacing',
    ],
    specs: [
      { label: 'Outer Diameter', value: '16 mm' },
      { label: 'Emitter Discharge', value: '2.0 / 4.0 LPH' },
      { label: 'Operating Pressure', value: '0.8 – 2.5 bar' },
      { label: 'Wall Thickness', value: '0.4 – 0.9 mm' },
      { label: 'Coil Length', value: '500 m / 1000 m' },
    ],
  },
  {
    id: 'online-pc-dripper-system',
    name: 'Pressure Compensating (PC) Online Dripper Kit',
    category: 'drip',
    sku: 'SI-DRP-PC08',
    tagline: 'Constant discharge across undulating orchard terrain',
    description:
      'Silicone-diaphragm pressure compensating emitters paired with plain LDPE laterals for orchards and sloping land. Ensures identical water volume reaches both the first tree and the last tree on the slope.',
    image: '/images/product-drip.jpg',
    idealCrops: ['Grapes', 'Pomegranate', 'Mango', 'Citrus', 'Guava'],
    highlights: [
      'Self-flushing silicone diaphragm maintains uniform flow on slopes',
      'Snap-fit barbed inlet locks securely into 12mm or 16mm laterals',
      'Color-coded caps for quick field verification of discharge rate',
    ],
    specs: [
      { label: 'Discharge Options', value: '4.0 / 8.0 LPH' },
      { label: 'Pressure Range', value: '0.7 – 3.5 bar' },
      { label: 'Recommended Filtration', value: '120 Mesh (130 micron)' },
      { label: 'Lateral Compatibility', value: '12 mm / 16 mm LDPE' },
    ],
  },
  {
    id: 'micro-tube-pot-drip',
    name: 'Micro-Tube & Stake Emitter Assembly',
    category: 'drip',
    sku: 'SI-DRP-MT05',
    tagline: 'Targeted nursery, polyhouse, and orchard micro-delivery',
    description:
      'Flexible 5.5 mm micro-tubes paired with angled arrow stakes for nurseries, greenhouse grow bags, and young fruit saplings requiring localized moisture without wetting walkways.',
    image: '/images/product-drip.jpg',
    idealCrops: ['Nursery Saplings', 'Polyhouse Capsicum', 'Flowers', 'Pomegranate'],
    highlights: [
      'Direct root-zone placement minimizes evaporation loss',
      'Zero-kink flexible PVC/LDPE micro-tubing',
      'Easy visual inspection of drip output at every plant',
    ],
    specs: [
      { label: 'Tube Diameter', value: '5.5 mm OD' },
      { label: 'Flow Rate', value: '2.0 – 4.0 LPH' },
      { label: 'Operating Pressure', value: '1.0 bar' },
      { label: 'Stake Material', value: 'UV-stabilized Acetal / PP' },
    ],
  },
  {
    id: 'brass-impact-sprinkler',
    name: 'Heavy-Duty Brass Impact Sprinkler Head (3/4")',
    category: 'sprinkler',
    sku: 'SI-SPR-BR20',
    tagline: 'Uniform full-circle precipitation with corrosion-proof brass body',
    description:
      'Precision-machined brass impact sprinkler with stainless steel pivot pin and spring. Delivers balanced droplet distribution across broad field crops while withstanding dusty agricultural operating conditions.',
    image: '/images/product-sprinkler.jpg',
    idealCrops: ['Wheat', 'Soybean', 'Groundnut', 'Gram', 'Onion', 'Fodder'],
    highlights: [
      'Dual-nozzle design covers both close-in and outer throw radius evenly',
      'Stainless steel fulcrum pin and heavy tension spring for steady rotation',
      'Quick-coupler compatibility with 63 mm and 75 mm HDPE sprinkler sets',
    ],
    specs: [
      { label: 'Inlet Connection', value: '3/4" BSP Male' },
      { label: 'Wetted Diameter', value: '24 – 30 m' },
      { label: 'Operating Pressure', value: '2.0 – 4.0 bar' },
      { label: 'Discharge Rate', value: '1,250 – 2,400 LPH' },
      { label: 'Recommended Spacing', value: '12 m × 12 m' },
    ],
  },
  {
    id: 'mini-sprinkler-assembly',
    name: 'Overhead Mini-Sprinkler System (Complete Set)',
    category: 'sprinkler',
    sku: 'SI-SPR-MN10',
    tagline: 'Gentle rain-like droplets for delicate leafy and bulb crops',
    description:
      'Low-pressure rotating polymer mini-sprinklers mounted on 1.2 m riser stakes with quick-connect extension tubes. Creates a cool micro-climate and fine uniform spray ideal for onions, garlic, potatoes, and leafy vegetables.',
    image: '/images/product-sprinkler.jpg',
    idealCrops: ['Onion', 'Garlic', 'Potato', 'Spinach & Leafy Greens', 'Nursery'],
    highlights: [
      'Fine droplet spectrum protects tender seedlings from soil crusting',
      'Operates efficiently at lower pump pressure (1.5 – 2.5 bar)',
      'Tool-free twist-apart nozzle makes field cleaning effortless',
    ],
    specs: [
      { label: 'Wetted Diameter', value: '16 – 20 m' },
      { label: 'Operating Pressure', value: '1.5 – 2.5 bar' },
      { label: 'Discharge Rate', value: '450 – 750 LPH' },
      { label: 'Recommended Spacing', value: '9 m × 9 m or 10 m × 10 m' },
    ],
  },
  {
    id: 'high-throw-rain-gun',
    name: 'Gear & Impact High-Throw Agricultural Rain Gun',
    category: 'sprinkler',
    sku: 'SI-SPR-RG40',
    tagline: 'Wide-radius rapid coverage for large open acreage',
    description:
      'Part-circle and full-circle adjustable rain gun engineered for rapid irrigation of tall crops, pastures, and dust suppression. Interchangeable nozzle rings adapt easily to your existing pump capacity.',
    image: '/images/product-sprinkler.jpg',
    idealCrops: ['Sugarcane', 'Maize', 'Pasture & Fodder', 'Pulses'],
    highlights: [
      'Adjustable sector stops switch cleanly between part-circle and 360° coverage',
      'Interchangeable jet-breaker screw fine-tunes droplet size',
      'Supplied with tripod riser stand option for portable field shifting',
    ],
    specs: [
      { label: 'Inlet Size', value: '1.25" / 1.5" BSP Female' },
      { label: 'Throw Radius', value: '22 – 34 m' },
      { label: 'Operating Pressure', value: '2.5 – 5.0 bar' },
      { label: 'Flow Range', value: '6,500 – 16,000 LPH' },
    ],
  },
  {
    id: 'hdpe-quick-coupler-pipe',
    name: 'HDPE Sprinkler Pipe with Quick-Action Coupler',
    category: 'pipes',
    sku: 'SI-PIP-HD63',
    tagline: 'Lightweight portable sprinkler lines with leak-tight rubber rings',
    description:
      'Manufactured from PE-63 / PE-80 grade high-density polyethylene with factory-welded C-clamp or latch quick couplers. Enables rapid shifting between field plots without tools or glue.',
    image: '/images/product-pipes-filtration.jpg',
    idealCrops: ['All Field Crops', 'Pulses', 'Oilseeds', 'Wheat'],
    highlights: [
      'Self-sealing EPDM rubber gasket prevents joint leakage under pressure',
      'Carbon-black UV masterbatch prevents sun cracking in open fields',
      'Standard 6-meter pipe lengths with integrated riser saddle tees',
    ],
    specs: [
      { label: 'Available Sizes', value: '63 mm / 75 mm / 90 mm' },
      { label: 'Pressure Class', value: '2.5 / 3.2 / 4.0 kg/cm²' },
      { label: 'Standard Length', value: '6.0 m per pipe' },
      { label: 'Material Grade', value: 'Virgin PE-63 / PE-80 HDPE' },
    ],
  },
  {
    id: 'rigid-pvc-mainline-pipe',
    name: 'Rigid uPVC Agricultural Main & Sub-Main Pipe',
    category: 'pipes',
    sku: 'SI-PIP-PV75',
    tagline: 'Smooth low-friction underground water conveyance',
    description:
      'High-strength unplasticized PVC pipes engineered for buried farm mainlines and sub-mains feeding drip and sprinkler blocks. Mirror-smooth internal bore minimizes friction loss and saves pump electricity.',
    image: '/images/product-pipes-filtration.jpg',
    idealCrops: ['All Drip & Sprinkler Layouts', 'Orchards', 'Sugarcane'],
    highlights: [
      'Low Hazen-Williams friction coefficient reduces pumping power bills',
      'Corrosion-free and resistant to acidic or alkaline agricultural soils',
      'Precision solvent-cemented bell ends for watertight underground runs',
    ],
    specs: [
      { label: 'Available Diameters', value: '50 / 63 / 75 / 90 / 110 mm' },
      { label: 'Pressure Rating', value: '4.0 / 6.0 kg/cm²' },
      { label: 'Standard Length', value: '6.0 m' },
      { label: 'Joint Type', value: 'Solvent Cement Socket' },
    ],
  },
  {
    id: 'hdpe-coil-submain',
    name: 'Flexible Black HDPE Irrigation Coil Pipe',
    category: 'pipes',
    sku: 'SI-PIP-CL32',
    tagline: 'Continuous bendable water lines for uneven farm boundaries',
    description:
      'Tough flexible HDPE coils suited for borewell delivery, farm-pond transfer, and curved orchard sub-mains where rigid pipes require excessive elbow fittings.',
    image: '/images/product-pipes-filtration.jpg',
    idealCrops: ['Orchards', 'Hilly Terrain', 'Borewell Delivery'],
    highlights: [
      'Long continuous coil lengths reduce underground joint failure points',
      'High impact toughness handles tractor crossings when buried properly',
      'Compatible with compression fittings and barbed take-offs',
    ],
    specs: [
      { label: 'Available Diameters', value: '25 / 32 / 40 / 50 / 63 mm' },
      { label: 'Pressure Rating', value: '4.0 – 6.0 bar (PN6)' },
      { label: 'Coil Length', value: '100 m / 200 m' },
      { label: 'UV Resistance', value: 'Stabilized Black PE' },
    ],
  },
  {
    id: 'y-type-disc-filter',
    name: 'High-Capacity Y-Type Disc Filter (2" / 2.5" / 3")',
    category: 'filters',
    sku: 'SI-FLT-DC20',
    tagline: 'Deep three-dimensional filtration for borewell and farm-pond water',
    description:
      'Precision grooved polypropylene discs compress into a deep filtration cylinder that traps organic algae, silt, and fine particles before they reach your drip emitters.',
    image: '/images/product-pipes-filtration.jpg',
    idealCrops: ['All Drip Systems', 'Orchards', 'Micro-Sprinklers'],
    highlights: [
      'Heavy-duty glass-reinforced nylon body resists chemical fertilizers',
      'Quick-release clamp ring allows flushing and disc inspection in 2 minutes',
      'Dual pressure-gauge ports show exact backwash timing',
    ],
    specs: [
      { label: 'Inlet / Outlet Size', value: '2" / 2.5" / 3" BSP Male' },
      { label: 'Flow Capacity', value: '20 – 45 m³/hr' },
      { label: 'Filtration Degree', value: '120 Mesh (130 Micron)' },
      { label: 'Max Operating Pressure', value: '8.0 bar' },
    ],
  },
  {
    id: 'stainless-screen-filter',
    name: 'Stainless Steel Mesh Screen Filter Assembly',
    category: 'filters',
    sku: 'SI-FLT-SC20',
    tagline: 'Reliable primary filtration for clean borewell and well water',
    description:
      'Corrosion-resistant SS-304 woven wire mesh cartridge housed inside a pressure-tested polymer or powder-coated metal body. Ideal for borewells with fine mineral sediment.',
    image: '/images/product-pipes-filtration.jpg',
    idealCrops: ['Sugarcane', 'Cotton', 'Vegetables', 'Orchards'],
    highlights: [
      '304-grade stainless steel mesh screen resists tearing and corrosion',
      'Bottom flush port drains trapped sand without opening the lid',
      'Low initial head loss preserves pump discharge pressure',
    ],
    specs: [
      { label: 'Connection Size', value: '2" / 2.5" / 3" BSP' },
      { label: 'Flow Capacity', value: '25 – 50 m³/hr' },
      { label: 'Mesh Rating', value: '120 Mesh SS-304' },
      { label: 'Max Pressure', value: '6.0 – 8.0 bar' },
    ],
  },
  {
    id: 'venturi-fertigation-injector',
    name: 'Venturi Fertilizer Injector Assembly with Manifold',
    category: 'filters',
    sku: 'SI-FLT-VN07',
    tagline: 'Uniform root-zone nutrition through your existing drip lines',
    description:
      'Chemical-resistant PVDF/PP venturi injector supplied with suction tube, foot strainer, metering valve, and bypass manifold. Delivers water-soluble fertilizers evenly with zero extra electric motor.',
    image: '/images/product-pipes-filtration.jpg',
    idealCrops: ['Grapes', 'Pomegranate', 'Banana', 'Sugarcane', 'Vegetables'],
    highlights: [
      'Operates purely on pressure differential — zero electricity needed',
      'Accurate flow control prevents fertilizer wastage and root burn',
      'Complete bypass assembly ready to install beside your main filter',
    ],
    specs: [
      { label: 'Venturi Size', value: '3/4" / 1" / 1.5" BSP' },
      { label: 'Suction Capacity', value: '35 – 220 LPH' },
      { label: 'Pressure Differential', value: '0.8 – 1.5 bar' },
      { label: 'Body Material', value: 'Chemical-resistant Virgin PP' },
    ],
  },
  {
    id: 'grommet-takeoff-kit',
    name: 'Grommet & Barbed Take-Off Connector Set (16mm)',
    category: 'connectors',
    sku: 'SI-CON-GT16',
    tagline: 'Watertight lateral connections from PVC sub-mains',
    description:
      'Virgin EPDM rubber grommets paired with precision-molded acetal/PP barbed take-offs. Forms a clean leak-free transition from rigid PVC sub-mains directly to 16 mm drip laterals.',
    image: '/images/product-connectors.jpg',
    idealCrops: ['All Drip Irrigation Layouts'],
    highlights: [
      'Elastic EPDM rubber seals tightly without glue or sealant',
      'Sharp double-barb profile holds laterals firmly under pressure surges',
      'UV-resistant material prevents brittleness across multi-year seasons',
    ],
    specs: [
      { label: 'Lateral Size', value: '12 mm / 16 mm' },
      { label: 'Drill Hole Size', value: '16 mm on PVC Sub-Main' },
      { label: 'Grommet Material', value: 'High-Elasticity EPDM Rubber' },
      { label: 'Pack Size', value: '100 / 500 Pieces' },
    ],
  },
  {
    id: 'drip-joiners-elbows-tees',
    name: 'Barbed Drip Joiners, Elbows, Tees & End Caps',
    category: 'connectors',
    sku: 'SI-CON-JT16',
    tagline: 'Complete lateral repair and layout shaping fittings',
    description:
      'High-grip barbed straight joiners, 90° elbows, equal tees, and figure-8 end stops molded from virgin engineering polymer for quick field repairs and neat bed layouts.',
    image: '/images/product-connectors.jpg',
    idealCrops: ['All Drip & Micro-Irrigation Farms'],
    highlights: [
      'Precision barbs install effortlessly by hand yet resist pull-out',
      'Figure-8 end caps open quickly for periodic lateral flushing',
      'Consistent dimensional tolerance matches all standard 16 mm laterals',
    ],
    specs: [
      { label: 'Compatibility', value: '12 mm / 16 mm / 20 mm Laterals' },
      { label: 'Operating Pressure', value: 'Up to 4.0 bar' },
      { label: 'Material', value: 'Virgin UV-Stabilized PP' },
      { label: 'Pack Options', value: '100 / 250 / 500 Pieces' },
    ],
  },
  {
    id: 'pp-compression-fittings',
    name: 'Heavy-Duty PP Compression Couplers & Elbows',
    category: 'connectors',
    sku: 'SI-CON-CP63',
    tagline: 'Tool-free mechanical joints for HDPE sub-mains and risers',
    description:
      'High-pressure polypropylene compression fittings with split grip rings and NBR O-rings. Connect HDPE coils and threaded valve assemblies reliably without heat fusion machines.',
    image: '/images/product-connectors.jpg',
    idealCrops: ['Orchards', 'Mainlines', 'Pump Headers'],
    highlights: [
      'Rated for high agricultural mainline pressures up to PN10 / PN16',
      'Reusable mechanical nut disassembles easily for seasonal maintenance',
      'Available in straight couplers, 90° elbows, reducing tees, and male adapters',
    ],
    specs: [
      { label: 'Pipe Sizes', value: '25 / 32 / 40 / 50 / 63 mm' },
      { label: 'Pressure Rating', value: 'PN10 / PN16' },
      { label: 'Seal Ring', value: 'Nitrile (NBR) O-Ring' },
    ],
  },
  {
    id: 'air-vacuum-release-valve',
    name: 'Kinetic Air & Vacuum Release Valve (1" / 2")',
    category: 'accessories',
    sku: 'SI-ACC-AV10',
    tagline: 'Protects buried pipelines from air locks and vacuum collapse',
    description:
      'Essential pipeline protection installed at pump headers and high-elevation points. Automatically expels trapped air during startup and admits air during shutdown so soil is never sucked back into drip emitters.',
    image: '/images/product-connectors.jpg',
    idealCrops: ['All Pressurized Drip & Sprinkler Farms'],
    highlights: [
      'Prevents water-hammer pipe bursts during pump switch-on',
      'Eliminates vacuum suction that clogs underground or surface drippers',
      'UV-stabilized fiberglass-reinforced body with corrosion-free float',
    ],
    specs: [
      { label: 'Connection Size', value: '1" / 1.5" / 2" BSP Male' },
      { label: 'Working Pressure', value: '0.2 – 10.0 bar' },
      { label: 'Housing Material', value: 'Reinforced Nylon / PP' },
    ],
  },
  {
    id: 'flush-control-valve-set',
    name: 'PVC Flush Valves & PP Control Ball Valves',
    category: 'accessories',
    sku: 'SI-ACC-FV63',
    tagline: 'Smooth zone isolation and effortless sub-main sediment flushing',
    description:
      'Quarter-turn agricultural ball valves for zone scheduling paired with end-of-line sub-main flush valves so farmers can clear accumulated silt in seconds.',
    image: '/images/product-connectors.jpg',
    idealCrops: ['Multi-Zone Farms', 'Orchards', 'Sugarcane'],
    highlights: [
      'Ergonomic high-visibility handle turns smoothly even after seasons outdoors',
      'Full-bore port minimizes flow restriction across irrigation zones',
      'EPDM seats ensure drip-free shutoff during fertigation',
    ],
    specs: [
      { label: 'Sizes Available', value: '40 / 50 / 63 / 75 / 90 mm' },
      { label: 'Pressure Rating', value: 'Up to 10 bar' },
      { label: 'Operation', value: 'Quarter-Turn Manual Lever' },
    ],
  },
  {
    id: 'pressure-gauge-punch-kit',
    name: 'Glycerin Pressure Gauge & Lateral Punch Tool Kit',
    category: 'accessories',
    sku: 'SI-ACC-PG06',
    tagline: 'Accurate pressure monitoring and clean field installation tools',
    description:
      'Liquid-filled 0–7 bar brass-stem pressure gauge for filter headers paired with ergonomic 3 mm / 4 mm drip emitter punch tools for clean, leak-free field installation.',
    image: '/images/product-connectors.jpg',
    idealCrops: ['All Drip & Sprinkler Installations'],
    highlights: [
      'Glycerin-damped needle eliminates pump vibration flutter for clear readings',
      'Hardened stainless tip punch creates clean round holes without tearing tubing',
      'Helps detect filter clogging early by monitoring inlet vs outlet pressure',
    ],
    specs: [
      { label: 'Gauge Range', value: '0 – 7 bar (0 – 100 PSI)' },
      { label: 'Gauge Thread', value: '1/4" BSP Bottom Brass Stem' },
      { label: 'Punch Sizes', value: '3 mm / 4 mm / 16 mm Sub-Main Drill' },
    ],
  },
];

export function getCategoryById(id: ProductCategoryId): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((cat) => cat.id === id);
}

export function getProductsByCategory(
  category: ProductCategoryId | 'all',
  searchQuery = ''
): IrrigationProduct[] {
  const normalized = searchQuery.trim().toLowerCase();
  return PRODUCTS.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    const haystack = [
      item.name,
      item.sku,
      item.tagline,
      item.description,
      ...item.idealCrops,
      ...item.specs.map((s) => `${s.label} ${s.value}`),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}
