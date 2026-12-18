import { SITE_CONFIG } from './site-config';

export type CropType =
  | 'sugarcane'
  | 'grapes'
  | 'pomegranate'
  | 'onion'
  | 'cotton'
  | 'banana'
  | 'vegetables'
  | 'wheat-soybean';

export type SoilType = 'light-sandy' | 'medium-black' | 'heavy-clay';
export type WaterSourceType = 'borewell' | 'open-well' | 'farm-pond-canal';

export interface PlannerInput {
  crop: CropType;
  acres: number;
  soil: SoilType;
  waterSource: WaterSourceType;
}

export interface IrrigationRecommendation {
  cropLabel: string;
  acres: number;
  recommendedSystem: string;
  systemBadge: 'Drip Irrigation' | 'Mini-Sprinkler' | 'Impact Sprinkler';
  spacingSpec: string;
  emitterOrNozzleSpec: string;
  mainlineSize: string;
  filtrationRecommendation: string;
  fertigationNote: string;
  waterEfficiencyNote: string;
  estimatedZones: number;
  suggestedProductIds: string[];
}

export const CROP_OPTIONS: { id: CropType; label: string; regionNote: string }[] = [
  { id: 'sugarcane', label: 'Sugarcane', regionNote: 'Western Maharashtra & Kolhapur belt' },
  { id: 'grapes', label: 'Grapes', regionNote: 'Nashik, Sangli & Pune vineyards' },
  { id: 'pomegranate', label: 'Pomegranate', regionNote: 'Solapur, Nashik & Ahilyanagar' },
  { id: 'onion', label: 'Onion & Garlic', regionNote: 'Nashik, Pune & Ahilyanagar' },
  { id: 'cotton', label: 'Cotton', regionNote: 'Jalgaon, Marathwada & Vidarbha' },
  { id: 'banana', label: 'Banana', regionNote: 'Jalgaon & Solapur plantations' },
  { id: 'vegetables', label: 'Vegetables (Tomato, Chilli, Okra)', regionNote: 'All Maharashtra districts' },
  { id: 'wheat-soybean', label: 'Soybean, Wheat & Pulses', regionNote: 'Broad-acre field crops' },
];

export const SOIL_OPTIONS: { id: SoilType; label: string }[] = [
  { id: 'light-sandy', label: 'Light / Murum / Sandy Soil' },
  { id: 'medium-black', label: 'Medium Black Cotton Soil' },
  { id: 'heavy-clay', label: 'Deep Heavy Black Clay' },
];

export const WATER_SOURCE_OPTIONS: { id: WaterSourceType; label: string }[] = [
  { id: 'borewell', label: 'Borewell (Clean / Mineral Water)' },
  { id: 'open-well', label: 'Open Agricultural Well' },
  { id: 'farm-pond-canal', label: 'Farm Pond (Shet-Tale) or Canal' },
];

function clampAcres(acres: number): number {
  if (!Number.isFinite(acres) || acres <= 0) return 1;
  return Math.min(Math.max(Math.round(acres * 2) / 2, 0.5), 100);
}

export function calculateIrrigationPlan(input: PlannerInput): IrrigationRecommendation {
  const acres = clampAcres(input.acres);
  const cropMeta = CROP_OPTIONS.find((c) => c.id === input.crop) ?? CROP_OPTIONS[0];

  const mainlineSize =
    acres <= 2
      ? '63 mm PVC Main / 50 mm Sub-Main'
      : acres <= 6
        ? '75 mm PVC Main / 63 mm Sub-Main'
        : acres <= 15
          ? '90 mm PVC Main / 63 mm Sub-Main'
          : '110 mm PVC Main / 75 mm Sub-Main';

  const estimatedZones = Math.max(1, Math.ceil(acres / 2.5));

  const filtrationRecommendation =
    input.waterSource === 'farm-pond-canal'
      ? 'Primary Sand / Hydrocyclone + 2.5" Y-Type Disc Filter (120 Mesh) for algae & organic silt protection'
      : input.waterSource === 'open-well'
        ? '2" / 2.5" Y-Type Disc Filter (120 Mesh) with dual pressure gauges'
        : '2" Stainless Steel Screen Filter (120 Mesh) with flush port';

  const dischargeBySoil =
    input.soil === 'light-sandy'
      ? '4.0 LPH emitters for rapid root-zone wetting in porous soil'
      : input.soil === 'heavy-clay'
        ? '2.0 LPH low-discharge emitters to avoid surface runoff on heavy clay'
        : '2.0 – 4.0 LPH emitters balanced for medium black soil absorption';

  if (input.crop === 'wheat-soybean') {
    return {
      cropLabel: cropMeta.label,
      acres,
      recommendedSystem: 'Portable HDPE Brass Impact Sprinkler Set',
      systemBadge: 'Impact Sprinkler',
      spacingSpec: '12 m × 12 m sprinkler grid with 63 mm / 75 mm quick-coupler HDPE pipes',
      emitterOrNozzleSpec: '3/4" Brass Impact Sprinkler (1,500 – 2,000 LPH @ 2.5–3.0 bar)',
      mainlineSize: acres <= 4 ? '63 mm HDPE Quick-Coupler Line' : '75 mm HDPE Quick-Coupler Line',
      filtrationRecommendation:
        input.waterSource === 'farm-pond-canal'
          ? 'Suction Foot Strainer + 2.5" Primary Screen Filter to protect sprinkler nozzles'
          : 'Pump Suction Strainer + Inline Coarse Screen Filter',
      fertigationNote: 'Supports foliar spray scheduling alongside uniform overhead irrigation cycles.',
      waterEfficiencyNote:
        'Replaces flood irrigation with balanced overhead precipitation, reducing water loss and soil compaction.',
      estimatedZones: Math.max(1, Math.ceil(acres / 3)),
      suggestedProductIds: [
        'brass-impact-sprinkler',
        'hdpe-quick-coupler-pipe',
        'air-vacuum-release-valve',
        'pressure-gauge-punch-kit',
      ],
    };
  }

  if (input.crop === 'onion') {
    return {
      cropLabel: cropMeta.label,
      acres,
      recommendedSystem: 'Overhead Mini-Sprinkler or 16mm Inline Drip (Close Spacing)',
      systemBadge: 'Mini-Sprinkler',
      spacingSpec: '9 m × 9 m mini-sprinkler grid (or 1.2 m bed inline drip @ 30 cm spacing)',
      emitterOrNozzleSpec: '500–650 LPH Rotating Mini-Sprinklers @ 2.0 bar for gentle bulb development',
      mainlineSize,
      filtrationRecommendation,
      fertigationNote:
        'Venturi fertigation pairs cleanly with inline drip; mini-sprinklers keep canopy micro-climate cool in summer.',
      waterEfficiencyNote:
        'Fine droplet pattern prevents soil crusting above shallow onion roots and promotes uniform bulb size.',
      estimatedZones,
      suggestedProductIds: [
        'mini-sprinkler-assembly',
        'inline-flat-drip-16mm',
        'y-type-disc-filter',
        'rigid-pvc-mainline-pipe',
      ],
    };
  }

  if (input.crop === 'grapes' || input.crop === 'pomegranate') {
    return {
      cropLabel: cropMeta.label,
      acres,
      recommendedSystem: 'Pressure Compensating (PC) Online Orchard Drip System',
      systemBadge: 'Drip Irrigation',
      spacingSpec:
        input.crop === 'grapes'
          ? '2.4 m – 3.0 m row spacing with 16 mm plain lateral + dual PC drippers per vine'
          : '4.5 m × 3.0 m orchard grid with 16 mm lateral + 2 to 4 PC drippers per tree',
      emitterOrNozzleSpec:
        input.soil === 'heavy-clay'
          ? '4.0 LPH Pressure Compensating Online Drippers'
          : '4.0 / 8.0 LPH Pressure Compensating Online Drippers',
      mainlineSize,
      filtrationRecommendation,
      fertigationNote:
        'Strongly recommend 1" Venturi Fertigation Unit for precise stage-wise soluble nutrition.',
      waterEfficiencyNote:
        'Delivers identical water & nutrients to every plant regardless of field slope, protecting fruit uniformity.',
      estimatedZones,
      suggestedProductIds: [
        'online-pc-dripper-system',
        'y-type-disc-filter',
        'venturi-fertigation-injector',
        'air-vacuum-release-valve',
      ],
    };
  }

  const spacingByCrop: Record<'sugarcane' | 'cotton' | 'banana' | 'vegetables', string> = {
    sugarcane: '1.5 m (5 ft) paired-row lateral spacing · 40 cm emitter interval',
    cotton: '1.2 m – 1.5 m row spacing · 40 cm emitter interval',
    banana: '1.5 m – 1.8 m row spacing · 40 cm – 50 cm emitter interval',
    vegetables: '1.2 m raised bed spacing · 30 cm emitter interval',
  };

  return {
    cropLabel: cropMeta.label,
    acres,
    recommendedSystem: '16mm Virgin LLDPE Inline Drip Irrigation System',
    systemBadge: 'Drip Irrigation',
    spacingSpec: spacingByCrop[input.crop],
    emitterOrNozzleSpec: dischargeBySoil,
    mainlineSize,
    filtrationRecommendation,
    fertigationNote:
      'Add a 3/4" or 1" Venturi Fertigation Manifold to deliver water-soluble fertilizers directly to the root zone.',
    waterEfficiencyNote:
      'Direct root-zone delivery cuts weed growth between rows and maximizes crop uptake per liter pumped.',
    estimatedZones,
    suggestedProductIds: [
      'inline-flat-drip-16mm',
      input.waterSource === 'borewell' ? 'stainless-screen-filter' : 'y-type-disc-filter',
      'venturi-fertigation-injector',
      'grommet-takeoff-kit',
    ],
  };
}

export function formatPlanSummary(plan: IrrigationRecommendation): string {
  return [
    `Crop: ${plan.cropLabel} (${plan.acres} Acres)`,
    `Recommended System: ${plan.recommendedSystem}`,
    `Layout Spacing: ${plan.spacingSpec}`,
    `Mainline Guidance: ${plan.mainlineSize}`,
    `Filtration: ${plan.filtrationRecommendation}`,
    `Estimated Operating Zones: ${plan.estimatedZones}`,
  ].join('\n');
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = SITE_CONFIG.whatsappNumber): string {
  const cleanPhone = phoneNumber.replace(/[^\d]/g, '');
  const trimmed = message.trim() || `Hello ${SITE_CONFIG.displayName}, I would like to enquire about irrigation systems.`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(trimmed)}`;
}
