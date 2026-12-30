export type Season = 'kharif' | 'rabi' | 'zaid';
export type SoilType = 'alluvial' | 'black' | 'red' | 'laterite' | 'sandy' | 'clay' | 'loamy';
export type Irrigation = 'canal' | 'borewell' | 'rainfed' | 'drip' | 'river';

export interface CropProfile {
  id: string;
  name: string;
  emoji: string;
  seasons: Season[];
  soils: SoilType[];
  irrigation: Irrigation[];
  tempOpt: [number, number]; // °C ideal range
  rainfallOpt: [number, number]; // mm per season ideal
  waterNeed: 'low' | 'medium' | 'high';
  durationDays: [number, number];
  yieldPerAcre: [number, number]; // quintal per acre
  basePricePerQuintal: number; // ₹
  diseaseRisk: 'low' | 'medium' | 'high';
  fertilizer: string;
  harvestNote: string;
  states: string[]; // preferred states (empty = pan-India)
}

export const SOIL_TYPES: { id: SoilType; label: string }[] = [
  { id: 'alluvial', label: 'Alluvial' },
  { id: 'black', label: 'Black (Regur)' },
  { id: 'red', label: 'Red' },
  { id: 'laterite', label: 'Laterite' },
  { id: 'sandy', label: 'Sandy' },
  { id: 'clay', label: 'Clay' },
  { id: 'loamy', label: 'Loamy' },
];

export const IRRIGATION_TYPES: { id: Irrigation; label: string }[] = [
  { id: 'canal', label: 'Canal' },
  { id: 'borewell', label: 'Borewell' },
  { id: 'rainfed', label: 'Rainfed' },
  { id: 'drip', label: 'Drip' },
  { id: 'river', label: 'River / Tank' },
];

export const SEASONS: { id: Season; label: string }[] = [
  { id: 'kharif', label: 'Kharif' },
  { id: 'rabi', label: 'Rabi' },
  { id: 'zaid', label: 'Zaid' },
];

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Kerala',
  'Maharashtra', 'Gujarat', 'Madhya Pradesh', 'Uttar Pradesh', 'Punjab',
  'Haryana', 'Rajasthan', 'Bihar', 'West Bengal', 'Odisha', 'Chhattisgarh',
  'Jharkhand', 'Assam', 'Himachal Pradesh', 'Uttarakhand',
];

export const CROPS: CropProfile[] = [
  {
    id: 'rice', name: 'Rice', emoji: '🌾',
    seasons: ['kharif', 'zaid'], soils: ['alluvial', 'clay', 'loamy'],
    irrigation: ['canal', 'borewell', 'river', 'drip'],
    tempOpt: [22, 32], rainfallOpt: [600, 1200], waterNeed: 'high',
    durationDays: [110, 150], yieldPerAcre: [20, 30], basePricePerQuintal: 2200,
    diseaseRisk: 'medium', fertilizer: 'NPK 120:60:60 kg/ha + ZnSO4',
    harvestNote: 'Harvest when grains turn golden and moisture drops below 20%.',
    states: ['Andhra Pradesh', 'Telangana', 'Punjab', 'West Bengal', 'Tamil Nadu', 'Karnataka'],
  },
  {
    id: 'wheat', name: 'Wheat', emoji: '🌾',
    seasons: ['rabi'], soils: ['alluvial', 'loamy', 'clay'],
    irrigation: ['canal', 'borewell', 'drip'],
    tempOpt: [10, 25], rainfallOpt: [300, 500], waterNeed: 'medium',
    durationDays: [120, 150], yieldPerAcre: [15, 25], basePricePerQuintal: 2125,
    diseaseRisk: 'low', fertilizer: 'NPK 150:75:40 kg/ha',
    harvestNote: 'Harvest when grain moisture is 25–30%, before the hot winds.',
    states: ['Punjab', 'Haryana', 'Uttar Pradesh', 'Madhya Pradesh', 'Rajasthan'],
  },
  {
    id: 'cotton', name: 'Cotton', emoji: '🌱',
    seasons: ['kharif'], soils: ['black', 'alluvial', 'sandy'],
    irrigation: ['canal', 'borewell', 'drip', 'rainfed'],
    tempOpt: [22, 35], rainfallOpt: [500, 900], waterNeed: 'medium',
    durationDays: [150, 180], yieldPerAcre: [8, 15], basePricePerQuintal: 6800,
    diseaseRisk: 'high', fertilizer: 'NPK 120:60:60 kg/ha + micronutrients',
    harvestNote: 'Pick when bolls crack open fully, on clear dry days.',
    states: ['Gujarat', 'Maharashtra', 'Telangana', 'Andhra Pradesh', 'Punjab', 'Rajasthan'],
  },
  {
    id: 'groundnut', name: 'Groundnut', emoji: '🥜',
    seasons: ['kharif', 'rabi'], soils: ['red', 'sandy', 'alluvial'],
    irrigation: ['rainfed', 'borewell', 'drip'],
    tempOpt: [22, 30], rainfallOpt: [400, 800], waterNeed: 'low',
    durationDays: [100, 130], yieldPerAcre: [8, 14], basePricePerQuintal: 6377,
    diseaseRisk: 'medium', fertilizer: 'Gypsum 500 kg/ha + SSP',
    harvestNote: 'Harvest when leaves yellow and pods darken inside.',
    states: ['Gujarat', 'Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Karnataka'],
  },
  {
    id: 'sugarcane', name: 'Sugarcane', emoji: '🎋',
    seasons: ['kharif', 'rabi'], soils: ['alluvial', 'loamy', 'black'],
    irrigation: ['canal', 'borewell', 'drip', 'river'],
    tempOpt: [24, 34], rainfallOpt: [800, 1500], waterNeed: 'high',
    durationDays: [300, 360], yieldPerAcre: [300, 500], basePricePerQuintal: 310,
    diseaseRisk: 'medium', fertilizer: 'NPK 150:80:60 kg/ha',
    harvestNote: 'Harvest at 10–12 months when sucrose peaks; avoid monsoon harvest.',
    states: ['Uttar Pradesh', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh'],
  },
  {
    id: 'soybean', name: 'Soybean', emoji: '🫘',
    seasons: ['kharif'], soils: ['alluvial', 'loamy', 'black'],
    irrigation: ['rainfed', 'borewell', 'drip'],
    tempOpt: [20, 32], rainfallOpt: [500, 900], waterNeed: 'medium',
    durationDays: [90, 120], yieldPerAcre: [8, 14], basePricePerQuintal: 4892,
    diseaseRisk: 'medium', fertilizer: 'Rhizobium inoculation + P 60 kg/ha',
    harvestNote: 'Harvest when pods dry and leaves drop, before shattering.',
    states: ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Telangana'],
  },
  {
    id: 'maize', name: 'Maize', emoji: '🌽',
    seasons: ['kharif', 'rabi', 'zaid'], soils: ['alluvial', 'loamy', 'sandy'],
    irrigation: ['canal', 'borewell', 'drip', 'rainfed'],
    tempOpt: [18, 32], rainfallOpt: [500, 900], waterNeed: 'medium',
    durationDays: [90, 120], yieldPerAcre: [25, 40], basePricePerQuintal: 1962,
    diseaseRisk: 'low', fertilizer: 'NPK 120:60:40 kg/ha',
    harvestNote: 'Harvest when kernels are hard and black layer forms.',
    states: ['Karnataka', 'Andhra Pradesh', 'Telangana', 'Maharashtra', 'Bihar'],
  },
  {
    id: 'millets', name: 'Millets (Bajra)', emoji: '🌾',
    seasons: ['kharif', 'zaid'], soils: ['sandy', 'red', 'laterite'],
    irrigation: ['rainfed', 'borewell'],
    tempOpt: [25, 38], rainfallOpt: [300, 600], waterNeed: 'low',
    durationDays: [80, 110], yieldPerAcre: [8, 14], basePricePerQuintal: 2500,
    diseaseRisk: 'low', fertilizer: 'NPK 60:30:30 kg/ha',
    harvestNote: 'Harvest when grains are firm and stalks dry.',
    states: ['Rajasthan', 'Maharashtra', 'Karnataka', 'Gujarat', 'Haryana'],
  },
  {
    id: 'turmeric', name: 'Turmeric', emoji: '🫚',
    seasons: ['kharif'], soils: ['alluvial', 'loamy', 'clay'],
    irrigation: ['canal', 'borewell', 'drip'],
    tempOpt: [20, 30], rainfallOpt: [1000, 2000], waterNeed: 'high',
    durationDays: [240, 270], yieldPerAcre: [10, 18], basePricePerQuintal: 12000,
    diseaseRisk: 'medium', fertilizer: 'NPK 60:40:40 + FYM 25 t/ha',
    harvestNote: 'Harvest when leaves yellow and rhizomes deepen in color.',
    states: ['Telangana', 'Andhra Pradesh', 'Tamil Nadu', 'Karnataka', 'Odisha'],
  },
  {
    id: 'tomato', name: 'Tomato', emoji: '🍅',
    seasons: ['kharif', 'rabi', 'zaid'], soils: ['alluvial', 'loamy', 'red'],
    irrigation: ['drip', 'borewell', 'canal'],
    tempOpt: [18, 28], rainfallOpt: [400, 800], waterNeed: 'medium',
    durationDays: [90, 120], yieldPerAcre: [120, 200], basePricePerQuintal: 1800,
    diseaseRisk: 'high', fertilizer: 'NPK 120:80:80 + FYM',
    harvestNote: 'Pick at breaker stage for transport, fully red for local sale.',
    states: ['Andhra Pradesh', 'Telangana', 'Karnataka', 'Maharashtra', 'Odisha'],
  },
  {
    id: 'potato', name: 'Potato', emoji: '🥔',
    seasons: ['rabi'], soils: ['alluvial', 'loamy', 'sandy'],
    irrigation: ['canal', 'borewell', 'drip'],
    tempOpt: [15, 25], rainfallOpt: [300, 600], waterNeed: 'medium',
    durationDays: [90, 120], yieldPerAcre: [100, 180], basePricePerQuintal: 1400,
    diseaseRisk: 'medium', fertilizer: 'NPK 150:100:120 + FYM',
    harvestNote: 'Harvest when vines yellow and skins set firmly.',
    states: ['Uttar Pradesh', 'West Bengal', 'Bihar', 'Punjab', 'Gujarat'],
  },
  {
    id: 'onion', name: 'Onion', emoji: '🧅',
    seasons: ['rabi', 'kharif'], soils: ['alluvial', 'loamy', 'sandy'],
    irrigation: ['drip', 'borewell', 'canal'],
    tempOpt: [15, 27], rainfallOpt: [300, 700], waterNeed: 'medium',
    durationDays: [100, 130], yieldPerAcre: [100, 160], basePricePerQuintal: 2400,
    diseaseRisk: 'high', fertilizer: 'NPK 100:50:75 + S',
    harvestNote: 'Harvest when 70% tops fall over; cure 5–7 days in shade.',
    states: ['Maharashtra', 'Karnataka', 'Madhya Pradesh', 'Andhra Pradesh', 'Telangana'],
  },
  {
    id: 'chilli', name: 'Chilli', emoji: '🌶️',
    seasons: ['kharif', 'rabi'], soils: ['alluvial', 'loamy', 'red'],
    irrigation: ['drip', 'borewell', 'canal'],
    tempOpt: [20, 32], rainfallOpt: [500, 900], waterNeed: 'medium',
    durationDays: [150, 180], yieldPerAcre: [12, 20], basePricePerQuintal: 14000,
    diseaseRisk: 'high', fertilizer: 'NPK 120:60:60 + FYM',
    harvestNote: 'Pick when pods turn deep red and glossy; dry in shade.',
    states: ['Andhra Pradesh', 'Telangana', 'Karnataka', 'Maharashtra'],
  },
  {
    id: 'pulses', name: 'Pulses (Red Gram)', emoji: '🫘',
    seasons: ['kharif', 'rabi'], soils: ['alluvial', 'black', 'red', 'loamy'],
    irrigation: ['rainfed', 'borewell', 'drip'],
    tempOpt: [18, 32], rainfallOpt: [400, 800], waterNeed: 'low',
    durationDays: [120, 160], yieldPerAcre: [6, 12], basePricePerQuintal: 7000,
    diseaseRisk: 'medium', fertilizer: 'P 40 kg/ha + Rhizobium',
    harvestNote: 'Harvest when pods brown and seeds rattle.',
    states: ['Maharashtra', 'Karnataka', 'Andhra Pradesh', 'Telangana', 'Uttar Pradesh'],
  },
  {
    id: 'mustard', name: 'Mustard', emoji: '🌼',
    seasons: ['rabi'], soils: ['alluvial', 'loamy', 'sandy'],
    irrigation: ['canal', 'borewell', 'rainfed'],
    tempOpt: [15, 25], rainfallOpt: [250, 500], waterNeed: 'low',
    durationDays: [100, 130], yieldPerAcre: [8, 14], basePricePerQuintal: 5650,
    diseaseRisk: 'low', fertilizer: 'NPK 80:40:20 + S 20',
    harvestNote: 'Harvest when pods turn yellow-brown, before shattering.',
    states: ['Rajasthan', 'Uttar Pradesh', 'Madhya Pradesh', 'Haryana', 'Punjab'],
  },
  {
    id: 'sunflower', name: 'Sunflower', emoji: '🌻',
    seasons: ['kharif', 'rabi', 'zaid'], soils: ['alluvial', 'loamy', 'black'],
    irrigation: ['rainfed', 'borewell', 'drip'],
    tempOpt: [20, 30], rainfallOpt: [400, 700], waterNeed: 'medium',
    durationDays: [90, 120], yieldPerAcre: [8, 14], basePricePerQuintal: 7280,
    diseaseRisk: 'low', fertilizer: 'NPK 60:60:60 + S',
    harvestNote: 'Harvest when back of head turns yellow-brown and seeds dark.',
    states: ['Karnataka', 'Andhra Pradesh', 'Maharashtra', 'Punjab', 'Haryana'],
  },
  {
    id: 'banana', name: 'Banana', emoji: '🍌',
    seasons: ['kharif', 'rabi'], soils: ['alluvial', 'loamy', 'clay'],
    irrigation: ['drip', 'canal', 'borewell'],
    tempOpt: [24, 32], rainfallOpt: [800, 1500], waterNeed: 'high',
    durationDays: [300, 360], yieldPerAcre: [250, 400], basePricePerQuintal: 1800,
    diseaseRisk: 'high', fertilizer: 'NPK 200:90:300 + FYM 25 t/ha',
    harvestNote: 'Harvest when fruits are plump, 3-angled, dull green.',
    states: ['Maharashtra', 'Tamil Nadu', 'Gujarat', 'Andhra Pradesh', 'Karnataka'],
  },
  {
    id: 'mango', name: 'Mango', emoji: '🥭',
    seasons: ['kharif'], soils: ['alluvial', 'loamy', 'laterite', 'red'],
    irrigation: ['canal', 'borewell', 'rainfed', 'drip'],
    tempOpt: [22, 35], rainfallOpt: [500, 1200], waterNeed: 'medium',
    durationDays: [330, 365], yieldPerAcre: [40, 80], basePricePerQuintal: 4500,
    diseaseRisk: 'medium', fertilizer: 'NPK 700:350:700 g/tree + FYM',
    harvestNote: 'Harvest at mature green stage with shoulder fill; ripen off-tree.',
    states: ['Uttar Pradesh', 'Andhra Pradesh', 'Maharashtra', 'Karnataka', 'Gujarat'],
  },
  {
    id: 'coconut', name: 'Coconut', emoji: '🥥',
    seasons: ['kharif', 'rabi', 'zaid'], soils: ['sandy', 'alluvial', 'laterite'],
    irrigation: ['canal', 'borewell', 'drip', 'rainfed'],
    tempOpt: [25, 34], rainfallOpt: [1000, 2500], waterNeed: 'high',
    durationDays: [330, 365], yieldPerAcre: [60, 120], basePricePerQuintal: 3200,
    diseaseRisk: 'medium', fertilizer: 'NPK 1.0:0.5:2.0 kg/palm + Mg',
    harvestNote: 'Harvest every 45–60 days; tender nuts at 6–7 months.',
    states: ['Kerala', 'Tamil Nadu', 'Karnataka', 'Andhra Pradesh', 'Karnataka'],
  },
];

export const CROP_BY_ID = Object.fromEntries(CROPS.map((c) => [c.id, c]));
