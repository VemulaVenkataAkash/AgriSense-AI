import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Line } from 'react-chartjs-2';
import '../lib/chartSetup';
import { GlassCard } from './ui/GlassCard';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { CROPS } from '../data/crops';
import { getMarketData, type MarketData } from '../lib/market';
import {
  TrendingUp, TrendingDown, Minus, Store, Coins, BarChart3,
  ArrowUp, ArrowDown, Info,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function TrendBadge({ trend }: { trend: MarketData['trend'] }) {
  const { t } = useTranslation();
  const map: Record<MarketData['trend'], { icon: LucideIcon; cls: string; label: string }> = {
    rising: { icon: TrendingUp, cls: 'bg-green-100 text-green-700', label: t('market.rising') },
    falling: { icon: TrendingDown, cls: 'bg-rose-100 text-rose-700', label: t('market.falling') },
    stable: { icon: Minus, cls: 'bg-gray-100 text-gray-600', label: t('market.stable') },
  };
  const { icon: Icon, cls, label } = map[trend];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${cls}`}><Icon size={12} /> {label}</span>;
}

function LevelPill({ label, level }: { label: string; level: MarketData['demand'] }) {
  const cls = level === 'high' ? 'bg-green-100 text-green-700' : level === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700';
  const text = level === 'high' ? 'High' : level === 'medium' ? 'Medium' : 'Low';
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/50 p-3">
      <span className="text-xs font-medium uppercase tracking-wide text-gray-400">{label}</span>
      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${cls}`}>{text}</span>
    </div>
  );
}

export function MarketIntelligence() {
  const { t } = useTranslation();
  const [cropId, setCropId] = useState<string>('rice');
  const [landArea, setLandArea] = useState(1);

  const data = useMemo(() => getMarketData(cropId, landArea), [cropId, landArea]);

  const chartData = useMemo(() => {
    if (!data) return null;
    const histLabels = data.history.map((h) => h.month);
    const histPrices = data.history.map((h) => h.price);
    const foreLabels = [...histLabels, ...data.forecast.map((f) => f.month)];
    const forePrices = [
      ...histLabels.map(() => null as number | null),
      ...data.forecast.map((f) => f.price),
    ];
    return {
      labels: foreLabels,
      datasets: [
        {
          label: t('market.priceHistory'),
          data: histPrices.concat(Array(data.forecast.length).fill(null)) as (number | null)[],
          borderColor: '#1976D2',
          backgroundColor: 'rgba(25,118,210,0.12)',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2,
        },
        {
          label: t('market.forecast'),
          data: forePrices,
          borderColor: '#2E7D32',
          backgroundColor: 'rgba(46,125,50,0.10)',
          borderDash: [6, 6],
          fill: false,
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2,
        },
      ],
    };
  }, [data, t]);

  return (
    <section id="market" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-1.5 text-xs font-semibold text-amber-600">
            <BarChart3 size={14} /> {t('market.title')}
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{t('market.title')}</h2>
          <p className="mt-4 text-gray-600">{t('market.subtitle')}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Crop picker */}
          <GlassCard className="p-6">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">{t('market.selectCrop')}</label>
            <div className="grid grid-cols-3 gap-2">
              {CROPS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCropId(c.id)}
                  className={`flex flex-col items-center gap-1 rounded-2xl border p-2.5 text-center transition ${
                    cropId === c.id
                      ? 'border-brand-blue bg-brand-blue-soft shadow-glass'
                      : 'border-white/60 bg-white/40 hover:bg-white/70'
                  }`}
                >
                  <span className="text-2xl">{c.emoji}</span>
                  <span className="text-[10px] font-semibold text-gray-700">{c.name}</span>
                </button>
              ))}
            </div>
            <label className="mb-2 mt-5 block text-xs font-semibold uppercase tracking-wide text-gray-500">{t('crop.landArea')}</label>
            <input
              type="range" min="0.5" max="10" step="0.5" value={landArea}
              onChange={(e) => setLandArea(Number(e.target.value))}
              className="w-full accent-brand-blue"
            />
            <p className="mt-1 text-sm font-semibold text-gray-700">{landArea} acres</p>
          </GlassCard>

          {/* Price cards */}
          {data && (
            <>
              <GlassCard strong className="p-6 lg:col-span-2">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{data.crop.emoji}</span>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{data.crop.name}</h3>
                        <TrendBadge trend={data.trend} />
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium uppercase tracking-wide text-gray-400">{t('market.currentPrice')}</div>
                    <div className="text-3xl font-bold gradient-text">
                      <AnimatedCounter value={data.currentPrice} prefix="₹" />
                    </div>
                    <div className="text-[11px] text-gray-400">{t('market.perQuintal')}</div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-white/60 bg-white/50 p-3 text-center">
                    <div className="text-[10px] uppercase tracking-wide text-gray-400">{t('market.averagePrice')}</div>
                    <div className="text-lg font-bold text-gray-800">₹{data.averagePrice.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="rounded-2xl border border-white/60 bg-white/50 p-3 text-center">
                    <div className="text-[10px] uppercase tracking-wide text-gray-400">{t('market.highestPrice')}</div>
                    <div className="text-lg font-bold text-green-600">₹{data.highestPrice.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="rounded-2xl border border-white/60 bg-white/50 p-3 text-center">
                    <div className="text-[10px] uppercase tracking-wide text-gray-400">{t('market.lowestPrice')}</div>
                    <div className="text-lg font-bold text-rose-600">₹{data.lowestPrice.toLocaleString('en-IN')}</div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <LevelPill label={t('market.demand')} level={data.demand} />
                  <LevelPill label={t('market.supply')} level={data.supply} />
                </div>

                <div className="mt-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-brand-green-soft to-brand-blue-soft p-4">
                  <div className="flex items-center gap-2">
                    <Coins size={20} className="text-brand-green" />
                    <span className="text-sm font-semibold text-gray-700">{t('market.expectedProfit')} ({landArea} ac)</span>
                  </div>
                  <span className="text-2xl font-bold text-brand-green">₹{data.expectedProfit.toLocaleString('en-IN')}</span>
                </div>
              </GlassCard>

              <GlassCard className="p-6 lg:col-span-2">
                <h3 className="mb-1 text-sm font-bold uppercase tracking-wide text-gray-500">{t('market.priceHistory')} + {t('market.forecast')}</h3>
                <p className="mb-4 flex items-center gap-1 text-[11px] text-gray-400">
                  <Info size={11} /> {t('market.forecastNote')}
                </p>
                {chartData && (
                  <Line
                    data={chartData}
                    options={{
                      responsive: true,
                      plugins: { legend: { position: 'top', labels: { boxWidth: 12, font: { size: 11 } } } },
                      scales: { y: { beginAtZero: false } },
                    }}
                  />
                )}
              </GlassCard>

              <GlassCard className="p-6">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gray-500">
                  <Store size={14} /> {t('market.nearbyMarkets')}
                </h3>
                <div className="space-y-2">
                  {data.nearbyMarkets.map((m) => (
                    <div key={m.name} className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/50 p-3">
                      <div>
                        <div className="text-sm font-semibold text-gray-800">{m.name}</div>
                        <div className="text-[11px] text-gray-400">{m.distance} km away</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-gray-800">₹{m.price.toLocaleString('en-IN')}</div>
                        <div className={`text-[10px] ${m.price >= data.currentPrice ? 'text-green-600' : 'text-rose-600'}`}>
                          {m.price >= data.currentPrice ? <ArrowUp size={10} className="inline" /> : <ArrowDown size={10} className="inline" />}
                          {Math.abs(((m.price - data.currentPrice) / data.currentPrice) * 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
