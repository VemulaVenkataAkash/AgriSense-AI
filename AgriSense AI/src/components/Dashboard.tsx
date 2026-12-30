import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { GlassCard } from './ui/GlassCard';
import { CircularProgress } from './ui/CircularProgress';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { useWeather, weatherInfo, type GeoLocation } from '../hooks/useWeather';
import { getMarketData } from '../lib/market';
import { topTwoRecommendations, type CropInput } from '../lib/recommend';
import {
  CloudRain, Sprout, ShieldAlert, Coins, TrendingUp, Activity, Sun, Cloud, AlertTriangle, Bell,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function MiniCard({ icon: Icon, label, value, sub, gradient }: { icon: LucideIcon; label: string; value: React.ReactNode; sub?: string; gradient: string }) {
  return (
    <GlassCard hover className="p-5">
      <div className="flex items-center gap-3">
        <div className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-glass`}>
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <div className="text-[11px] font-medium uppercase tracking-wide text-gray-400">{label}</div>
          <div className="truncate text-lg font-bold text-gray-900">{value}</div>
          {sub && <div className="truncate text-[11px] text-gray-500">{sub}</div>}
        </div>
      </div>
    </GlassCard>
  );
}

export function Dashboard({ location }: { location: GeoLocation | null }) {
  const { t } = useTranslation();
  const { data } = useWeather(location);

  const rec = useMemo(() => {
    if (!location) return null;
    const input: CropInput = {
      state: location.state ?? 'Telangana',
      landArea: 1,
      season: 'kharif',
      soilType: 'alluvial',
      irrigation: 'canal',
      tempC: data?.current.temperature,
      rainfallMm: data?.daily.reduce((s, d) => s + d.precipitation, 0),
    };
    return topTwoRecommendations(input)[0];
  }, [location, data]);

  const market = useMemo(() => (rec ? getMarketData(rec.crop.id, 1) : null), [rec]);

  const upcomingRain = data?.daily.find((d) => d.precipitationProbability >= 50);

  if (!location) {
    return (
      <section id="dashboard" className="relative px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{t('dashboard.title')}</h2>
            <p className="mt-4 text-gray-600">{t('dashboard.subtitle')}</p>
          </div>
          <GlassCard className="mt-10 p-12 text-center">
            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-3xl bg-brand-blue-soft text-3xl">📊</div>
            <p className="text-sm text-gray-500">{t('dashboard.setFarm')}</p>
          </GlassCard>
        </div>
      </section>
    );
  }

  const weatherInfoStr = data ? weatherInfo(data.current.weatherCode).label : '—';

  return (
    <section id="dashboard" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-green-soft px-4 py-1.5 text-xs font-semibold text-brand-green">
            <Activity size={14} /> {t('dashboard.title')}
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{t('dashboard.title')}</h2>
          <p className="mt-4 text-gray-600">{t('dashboard.subtitle')}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Circular scores */}
          <GlassCard strong className="p-7">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wide text-gray-500">Farm Scores</h3>
            <div className="flex flex-wrap items-center justify-around gap-4">
              <CircularProgress value={rec?.score ?? 0} size={110} stroke={10} label={t('dashboard.yieldScore')} color="#2E7D32" />
              <CircularProgress value={rec?.profitability ?? 0} size={110} stroke={10} label={t('dashboard.profitScore')} color="#F59E0B" />
              <CircularProgress value={100 - (rec?.score ?? 50)} size={110} stroke={10} label={t('dashboard.riskScore')} color="#E11D48" />
            </div>
          </GlassCard>

          {/* Weather + alert */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <MiniCard
              icon={data?.current.isDay ? Sun : Cloud}
              label={t('dashboard.currentWeather')}
              value={data ? `${Math.round(data.current.temperature)}°C` : '—'}
              sub={weatherInfoStr}
              gradient="from-brand-blue to-brand-sky"
            />
            <MiniCard
              icon={AlertTriangle}
              label={t('dashboard.weatherAlert')}
              value={data && data.current.weatherCode >= 95 ? 'Active' : 'Clear'}
              sub={data && data.current.weatherCode >= 95 ? 'Thunderstorm nearby' : 'No active alerts'}
              gradient={data && data.current.weatherCode >= 95 ? 'from-rose-500 to-red-500' : 'from-emerald-500 to-brand-green'}
            />
          </div>

          {/* Recommended crop + market */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <MiniCard
              icon={Sprout}
              label={t('dashboard.recommendedCrop')}
              value={rec ? `${rec.crop.emoji} ${rec.crop.name}` : '—'}
              sub={rec ? `Score ${rec.score}/100` : undefined}
              gradient="from-brand-green to-brand-green-light"
            />
            <MiniCard
              icon={Coins}
              label={t('dashboard.currentPrice')}
              value={market ? `₹${market.currentPrice.toLocaleString('en-IN')}` : '—'}
              sub={market ? `${t('market.perQuintal')} · ${t(`market.${market.trend}`)}` : undefined}
              gradient="from-amber-500 to-orange-500"
            />
          </div>
        </div>

        {/* Lower row */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <MiniCard icon={TrendingUp} label={t('dashboard.forecast')} value={rec ? `${rec.weatherCompat}/100` : '—'} sub="Weather compatibility" gradient="from-brand-blue to-brand-sky" />
          <MiniCard icon={CloudRain} label={t('dashboard.upcomingRain')} value={upcomingRain ? `${upcomingRain.precipitationProbability}%` : '0%'} sub={upcomingRain ? new Date(upcomingRain.date).toLocaleDateString('en', { weekday: 'short' }) : 'Dry week'} gradient="from-sky-500 to-brand-blue" />
          <MiniCard icon={ShieldAlert} label={t('dashboard.riskScore')} value={<AnimatedCounter value={100 - (rec?.score ?? 50)} suffix="/100" />} sub={rec?.riskLevel} gradient="from-rose-500 to-red-500" />
          <MiniCard icon={Coins} label="Expected Profit" value={rec ? `₹${rec.expectedProfit.toLocaleString('en-IN')}` : '—'} sub="per acre" gradient="from-brand-green to-brand-blue" />
        </div>

        {/* 7-day mini forecast strip */}
        {data && (
          <GlassCard className="mt-5 p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gray-500">
              <Bell size={14} /> {t('climate.forecast')}
            </h3>
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {data.daily.map((d, i) => (
                <motion.div
                  key={d.date}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="min-w-[88px] flex-shrink-0 rounded-2xl border border-white/60 bg-white/50 p-3 text-center"
                >
                  <div className="text-xs font-semibold text-gray-500">{new Date(d.date).toLocaleDateString('en', { weekday: 'short' })}</div>
                  <div className="my-1 text-2xl">{weatherInfo(d.weatherCode).icon === 'sun' ? '☀️' : weatherInfo(d.weatherCode).icon === 'cloud' ? '☁️' : '🌧️'}</div>
                  <div className="text-sm font-bold text-gray-800">{Math.round(d.tempMax)}°</div>
                  <div className="text-[10px] text-brand-blue">{d.precipitationProbability}%</div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        )}
      </div>
    </section>
  );
}
