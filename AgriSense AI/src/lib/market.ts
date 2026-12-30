import { CROPS, type CropProfile } from '../data/crops';

export interface MarketData {
  crop: CropProfile;
  currentPrice: number;
  averagePrice: number;
  highestPrice: number;
  lowestPrice: number;
  demand: 'high' | 'medium' | 'low';
  supply: 'high' | 'medium' | 'low';
  trend: 'rising' | 'falling' | 'stable';
  history: { month: string; price: number }[];
  forecast: { month: string; price: number }[];
  nearbyMarkets: { name: string; distance: number; price: number }[];
  expectedProfit: number;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Deterministic pseudo-random based on crop id so the data is stable across renders
function seededRand(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getMarketData(cropId: string, landArea = 1): MarketData | null {
  const crop = CROPS.find((c) => c.id === cropId);
  if (!crop) return null;

  const rand = seededRand(crop.id);
  const base = crop.basePricePerQuintal;
  const volatility = base * 0.18;

  // 12 months history ending "this month"
  const history = MONTHS.map((m, i) => {
    const seasonal = Math.sin((i / 12) * Math.PI * 2) * volatility * 0.5;
    const noise = (rand() - 0.5) * volatility;
    return { month: m, price: Math.round(base + seasonal + noise) };
  });

  const currentPrice = history[history.length - 1].price;
  const averagePrice = Math.round(history.reduce((s, h) => s + h.price, 0) / history.length);
  const highestPrice = Math.max(...history.map((h) => h.price));
  const lowestPrice = Math.min(...history.map((h) => h.price));

  // 6 month forecast from trend + seasonal
  const lastChange = currentPrice - history[history.length - 4].price;
  const trendDir = lastChange > volatility * 0.3 ? 'rising' : lastChange < -volatility * 0.3 ? 'falling' : 'stable';
  const forecast = MONTHS.slice(0, 6).map((m, i) => {
    const seasonal = Math.sin(((i + 12) / 12) * Math.PI * 2) * volatility * 0.5;
    const trend = trendDir === 'rising' ? i * volatility * 0.08 : trendDir === 'falling' ? -i * volatility * 0.08 : 0;
    const noise = (rand() - 0.5) * volatility * 0.4;
    return { month: m, price: Math.round(currentPrice + seasonal + trend + noise) };
  });

  const demand: MarketData['demand'] = currentPrice > averagePrice * 1.05 ? 'high' : currentPrice < averagePrice * 0.95 ? 'low' : 'medium';
  const supply: MarketData['supply'] = currentPrice < averagePrice * 0.95 ? 'high' : currentPrice > averagePrice * 1.05 ? 'low' : 'medium';

  const markets = ['Local APMC', 'District Mandi', 'Wholesale Yard', 'Nearest Town Yard'];
  const nearbyMarkets = markets.map((name, i) => ({
    name,
    distance: Math.round(5 + i * 12 + rand() * 8),
    price: Math.round(currentPrice * (1 + (rand() - 0.5) * 0.1)),
  }));

  const avgYield = (crop.yieldPerAcre[0] + crop.yieldPerAcre[1]) / 2;
  const totalYield = avgYield * Math.max(0.5, landArea);
  const grossIncome = totalYield * currentPrice;
  const costRatio = crop.waterNeed === 'high' ? 0.4 : crop.waterNeed === 'medium' ? 0.32 : 0.25;
  const expectedProfit = Math.round(grossIncome * (1 - costRatio));

  return {
    crop,
    currentPrice,
    averagePrice,
    highestPrice,
    lowestPrice,
    demand,
    supply,
    trend: trendDir,
    history,
    forecast,
    nearbyMarkets,
    expectedProfit,
  };
}
