import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { GlassCard } from './ui/GlassCard';
import { CloudRain, Sprout, TrendingUp, AlertTriangle, Languages, ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Feature {
  icon: LucideIcon;
  key: 'climate' | 'crop' | 'market' | 'alerts' | 'language';
  gradient: string;
  points: string[];
}

const FEATURES: Feature[] = [
  {
    icon: CloudRain,
    key: 'climate',
    gradient: 'from-brand-blue to-brand-sky',
    points: ['Historical climate trends', 'Current weather + forecast', 'Rainfall, temp, humidity, wind'],
  },
  {
    icon: Sprout,
    key: 'crop',
    gradient: 'from-brand-green to-brand-green-light',
    points: ['State, district, soil inputs', 'Season & irrigation aware', 'Yield, risk, profitability'],
  },
  {
    icon: TrendingUp,
    key: 'market',
    gradient: 'from-amber-500 to-orange-500',
    points: ['Historical + current prices', 'Demand, supply, trends', 'Future price forecasts'],
  },
  {
    icon: AlertTriangle,
    key: 'alerts',
    gradient: 'from-rose-500 to-red-500',
    points: ['Heavy rain, flood, cyclone', 'Heat wave, cold wave', 'Lightning early warnings'],
  },
  {
    icon: Languages,
    key: 'language',
    gradient: 'from-violet-500 to-fuchsia-500',
    points: ['English', 'తెలుగు (Telugu)', 'हिन्दी (Hindi)'],
  },
];

export function Features({ onTry }: { onTry: (id: string) => void }) {
  const { t } = useTranslation();

  return (
    <section id="features" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
          >
            {t('features.title')}
          </motion.h2>
          <p className="mt-4 text-gray-600">{t('features.subtitle')}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <GlassCard
                key={f.key}
                hover
                className={`group p-7 ${i === FEATURES.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <button onClick={() => onTry(f.key === 'language' ? 'crop' : f.key)} className="block w-full text-left">
                  <div
                    className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${f.gradient} text-white shadow-glass transition-transform group-hover:scale-110 group-hover:-rotate-3`}
                  >
                    <Icon size={26} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{t(`features.${f.key}.title`)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{t(`features.${f.key}.desc`)}</p>
                  <ul className="mt-4 space-y-1.5">
                    {f.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-green to-brand-blue" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-brand-blue opacity-0 transition-opacity group-hover:opacity-100">
                    Explore <ArrowUpRight size={16} />
                  </div>
                </button>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
