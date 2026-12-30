import { CROPS, type CropProfile, type Season, type SoilType, type Irrigation } from '../data/crops';

export interface CropInput {
  state: string;
  district?: string;
  village?: string;
  landArea: number;
  season: Season;
  soilType: SoilType;
  irrigation: Irrigation;
  currentCrop?: string;
  tempC?: number; // current temperature
  rainfallMm?: number; // current/forecast rainfall
}

export interface CropRecommendation {
  crop: CropProfile;
  score: number; // 0–100
  profitability: number; // 0–100
  weatherCompat: number; // 0–100
  riskLevel: 'low' | 'medium' | 'high';
  expectedYield: string;
  waterRequirement: string;
  growingDuration: string;
  diseaseRisk: 'low' | 'medium' | 'high';
  fertilizer: string;
  harvestTime: string;
  expectedProfit: number; // ₹
  profitPerAcre: number;
}

const waterLabel = (w: CropProfile['waterNeed']) =>
  w === 'low' ? 'Low' : w === 'medium' ? 'Medium' : 'High';

function scoreCrop(crop: CropProfile, input: CropInput): number {
  let score = 50;
  if (crop.seasons.includes(input.season)) score += 18;
  else score -= 25;
  if (crop.soils.includes(input.soilType)) score += 12;
  else score -= 10;
  if (crop.irrigation.includes(input.irrigation)) score += 10;
  else score -= 8;
  if (crop.states.length === 0 || crop.states.includes(input.state)) score += 8;
  else score -= 6;

  if (input.tempC !== undefined) {
    const [lo, hi] = crop.tempOpt;
    if (input.tempC >= lo && input.tempC <= hi) score += 10;
    else {
      const dist = input.tempC < lo ? lo - input.tempC : input.tempC - hi;
      score -= Math.min(12, dist * 0.8);
    }
  }
  if (input.rainfallMm !== undefined) {
    const [lo, hi] = crop.rainfallOpt;
    if (input.rainfallMm >= lo && input.rainfallMm <= hi) score += 8;
    else {
      const dist = input.rainfallMm < lo ? lo - input.rainfallMm : input.rainfallMm - hi;
      score -= Math.min(10, dist * 0.05);
    }
  }
  // small penalty if same as current crop (encourage rotation)
  if (input.currentCrop && input.currentCrop.toLowerCase() === crop.name.toLowerCase()) score -= 5;

  return Math.max(5, Math.min(99, Math.round(score)));
}

export function recommendCrops(input: CropInput): CropRecommendation[] {
  const ranked = CROPS.map((crop) => {
    const score = scoreCrop(crop, input);
    const acres = Math.max(0.5, input.landArea || 1);
    const avgYield = (crop.yieldPerAcre[0] + crop.yieldPerAcre[1]) / 2;
    const totalYield = avgYield * acres;
    const grossIncome = totalYield * crop.basePricePerQuintal;
    // estimate input cost ~35% of gross for high water, 25% low
    const costRatio = crop.waterNeed === 'high' ? 0.4 : crop.waterNeed === 'medium' ? 0.32 : 0.25;
    const expectedProfit = Math.round(grossIncome * (1 - costRatio));
    const profitPerAcre = Math.round(expectedProfit / acres);

    const profitability = Math.min(99, Math.round((expectedProfit / acres) / 600));
    const weatherCompat = Math.min(99, Math.max(20, score + (input.tempC ? 4 : 0)));
    const riskLevel: CropRecommendation['riskLevel'] =
      score >= 75 ? 'low' : score >= 55 ? 'medium' : 'high';

    return {
      crop,
      score,
      profitability,
      weatherCompat,
      riskLevel,
      expectedYield: `${(crop.yieldPerAcre[0] * acres).toFixed(0)}–${(crop.yieldPerAcre[1] * acres).toFixed(0)} quintal`,
      waterRequirement: `${waterLabel(crop.waterNeed)} (${crop.waterNeed === 'high' ? '900–1500 mm' : crop.waterNeed === 'medium' ? '500–900 mm' : '300–600 mm'})`,
      growingDuration: `${crop.durationDays[0]}–${crop.durationDays[1]} days`,
      diseaseRisk: crop.diseaseRisk,
      fertilizer: crop.fertilizer,
      harvestTime: crop.harvestNote,
      expectedProfit,
      profitPerAcre,
    } as CropRecommendation;
  }).sort((a, b) => b.score - a.score);

  return ranked;
}

export function topTwoRecommendations(input: CropInput): CropRecommendation[] {
  return recommendCrops(input).slice(0, 2);
}
