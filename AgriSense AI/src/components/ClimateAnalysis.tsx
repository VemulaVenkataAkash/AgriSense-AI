import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Line, Bar } from 'react-chartjs-2';
import '../lib/chartSetup';
import { GlassCard } from './ui/GlassCard';
import { MagneticButton } from './ui/MagneticButton';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { useWeather, weatherInfo, geocode, type GeoLocation } from '../hooks/useWeather';
import {
  Search, MapPin, Thermometer, Droplets, Wind, Gauge, Sun, Sunset,
  CloudRain, Loader2, Sunrise, Cloud,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function WeatherIcon({ code, size = 28 }: { code: number; size?: number }) {
  const info = weatherInfo(code);
  const map: Record<string, LucideIcon> = {
    sun: Sun, 'cloud-sun': Sun, cloud: Cloud, fog: Cloud,
    'cloud-drizzle': CloudRain, 'cloud-rain': CloudRain, 'cloud-snow': CloudRain,
    'cloud-lightning': CloudRain,
  };
  const Icon = map[info.icon] ?? Cloud;
  return <Icon size={size} className="text-brand-blue" />;
}

function StatTile({ icon: Icon, label, value, unit, color = 'text-brand-blue' }: { icon: LucideIcon; label: string; value: number; unit: string; color?: string }) {
  return (
    <div className="rounded-2xl border border-white/60 bg-white/50 p-4 backdrop-blur">
      <div className="flex items-center gap-2">
        <Icon size={18} className={color} />
        <span className="text-xs font-medium uppercase tracking-wide text-gray-400">{label}</span>
      </div>
      <div className="mt-2 text-2xl font-bold text-gray-800">
        <AnimatedCounter value={value} decimals={unit === '°C' || unit === '%' ? 0 : 0} suffix={unit} />
      </div>
    </div>
  );
}

export function ClimateAnalysis({ location, setLocation }: { location: GeoLocation | null; setLocation: (l: GeoLocation) => void }) {
  const { t } = useTranslation();
  const { data, loading, error, refetch } = useWeather(location);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeoLocation[]>([]);
  const [showSug, setShowSug] = useState(false);

  useEffect(() => {
    const id = setTimeout(async () => {
      if (query.trim().length < 3) { setSuggestions([]); return; }
      try {
        const r = await geocode(query);
        setSuggestions(r);
        setShowSug(true);
      } catch { setSuggestions([]); }
    }, 350);
    return () => clearTimeout(id);
  }, [query]);

  const lineData = useMemo(() => {
    if (!data) return null;
    const labels = data.hourly.slice(0, 168).map((h) => h.time.slice(5, 10));
    return {
      labels,
      datasets: [
        {
          label: t('climate.temperature'),
          data: data.hourly.map((h) => h.temp),
          borderColor: '#1976D2',
          backgroundColor: 'rgba(25,118,210,0.12)',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2,
        },
        {
          label: t('climate.rainfall'),
          data: data.hourly.map((h) => h.precip),
          borderColor: '#2E7D32',
          backgroundColor: 'rgba(46,125,50,0.12)',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2,
          yAxisID: 'y1',
        },
      ],
    };
  }, [data, t]);

  const barData = useMemo(() => {
    if (!data) return null;
    return {
      labels: data.daily.map((d) => d.date.slice(8)),
      datasets: [{
        label: t('climate.rainfall'),
        data: data.daily.map((d) => d.precipitation),
        backgroundColor: 'rgba(25,118,210,0.6)',
        borderRadius: 8,
      }],
    };
  }, [data, t]);

  return (
    <section id="climate" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-blue-soft px-4 py-1.5 text-xs font-semibold text-brand-blue">
            <CloudRain size={14} /> Open-Meteo Live
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{t('climate.title')}</h2>
          <p className="mt-4 text-gray-600">{t('climate.subtitle')}</p>
        </div>

        <div className="mx-auto mt-10 max-w-xl">
          <div className="relative">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setShowSug(true)}
                  placeholder={t('climate.searchPlaceholder')}
                  className="w-full rounded-full border border-white/70 bg-white/70 py-3 pl-11 pr-4 text-sm outline-none backdrop-blur focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
              <MagneticButton onClick={() => location && refetch()} className="px-5">
                {t('climate.search')}
              </MagneticButton>
            </div>
            <AnimatePresence>
              {showSug && suggestions.length > 0 && (
                <motion.ul
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-white/70 bg-white/90 p-1.5 shadow-glass-lg backdrop-blur-xl"
                >
                  {suggestions.map((s, i) => (
                    <li key={i}>
                      <button
                        onClick={() => { setLocation(s); setQuery(s.name); setShowSug(false); }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-gray-700 hover:bg-brand-blue-soft"
                      >
                        <MapPin size={14} className="text-brand-blue" />
                        <span className="truncate">{s.name}{s.state ? `, ${s.state}` : ''}</span>
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
          {location && (
            <p className="mt-2 text-center text-xs text-gray-500">
              <MapPin size={12} className="mr-1 inline" />
              {location.name}{location.state ? `, ${location.state}` : ''} · {location.lat.toFixed(2)}, {location.lon.toFixed(2)}
            </p>
          )}
        </div>

        <div className="mt-10">
          {!location && (
            <GlassCard className="p-12 text-center">
              <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-3xl bg-brand-blue-soft text-3xl">📍</div>
              <p className="text-sm text-gray-500">{t('climate.searchPlaceholder')}</p>
            </GlassCard>
          )}
          {loading && (
            <div className="grid place-items-center py-20">
              <Loader2 className="animate-spin text-brand-blue" size={32} />
              <p className="mt-3 text-sm text-gray-500">{t('climate.loading')}</p>
            </div>
          )}
          {error && (
            <GlassCard className="p-8 text-center">
              <p className="text-sm text-rose-500">{t('climate.error')}</p>
              <MagneticButton variant="secondary" onClick={refetch} className="mt-4">{t('common.retry')}</MagneticButton>
            </GlassCard>
          )}
          {data && !loading && !error && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              {/* Current weather hero */}
              <GlassCard strong className="overflow-hidden p-7">
                <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-brand-blue-soft to-brand-green-soft">
                      <WeatherIcon code={data.current.weatherCode} size={40} />
                    </div>
                    <div>
                      <div className="text-xs font-medium uppercase tracking-wide text-gray-400">{t('climate.current')}</div>
                      <div className="text-4xl font-bold text-gray-900">{Math.round(data.current.temperature)}°C</div>
                      <div className="text-sm text-gray-500">{weatherInfo(data.current.weatherCode).label} · {t('climate.feelsLike')} {Math.round(data.current.apparentTemperature)}°C</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <StatTile icon={Thermometer} label={t('climate.temperature')} value={data.current.temperature} unit="°C" />
                    <StatTile icon={Droplets} label={t('climate.humidity')} value={data.current.humidity} unit="%" color="text-sky-500" />
                    <StatTile icon={Wind} label={t('climate.wind')} value={data.current.windSpeed} unit=" km/h" color="text-emerald-500" />
                    <StatTile icon={Gauge} label={t('climate.pressure')} value={data.current.pressure} unit=" hPa" color="text-amber-500" />
                    <StatTile icon={CloudRain} label={t('climate.rainfall')} value={data.current.precipitation} unit=" mm" color="text-brand-blue" />
                  </div>
                </div>
              </GlassCard>

              {/* 7-day forecast */}
              <div>
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-500">{t('climate.forecast')}</h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                  {data.daily.map((d, i) => (
                    <motion.div
                      key={d.date}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="rounded-2xl border border-white/60 bg-white/60 p-3 text-center backdrop-blur"
                    >
                      <div className="text-xs font-semibold text-gray-500">{new Date(d.date).toLocaleDateString('en', { weekday: 'short' })}</div>
                      <div className="my-2 grid place-items-center"><WeatherIcon code={d.weatherCode} size={26} /></div>
                      <div className="text-sm font-bold text-gray-800">{Math.round(d.tempMax)}° / <span className="text-gray-400">{Math.round(d.tempMin)}°</span></div>
                      <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-brand-blue">
                        <CloudRain size={10} /> {d.precipitationProbability}%
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <GlassCard className="p-6">
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-500">{t('climate.temperature')} & {t('climate.rainfall')}</h3>
                  {lineData && (
                    <Line
                      data={lineData}
                      options={{
                        responsive: true,
                        plugins: { legend: { position: 'top', labels: { boxWidth: 12, font: { size: 11 } } } },
                        scales: {
                          y: { position: 'left', title: { display: true, text: '°C' } },
                          y1: { position: 'right', title: { display: true, text: 'mm' }, grid: { drawOnChartArea: false } },
                        },
                        elements: { line: { borderJoinStyle: 'round' } },
                      }}
                    />
                  )}
                </GlassCard>
                <GlassCard className="p-6">
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-500">{t('climate.rainfall')} (7d)</h3>
                  {barData && (
                    <Bar
                      data={barData}
                      options={{
                        responsive: true,
                        plugins: { legend: { display: false } },
                        scales: { y: { beginAtZero: true } },
                      }}
                    />
                  )}
                </GlassCard>
              </div>

              {/* Sunrise / sunset */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <StatTile icon={Sunrise} label={t('climate.sunrise')} value={0} unit="" />
                <StatTile icon={Sunset} label={t('climate.sunset')} value={0} unit="" />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
