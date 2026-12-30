import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { GlassCard } from './ui/GlassCard';
import { MagneticButton } from './ui/MagneticButton';
import { CircularProgress } from './ui/CircularProgress';
import {
  INDIAN_STATES, SOIL_TYPES, IRRIGATION_TYPES, SEASONS,
} from '../data/crops';
import { topTwoRecommendations, type CropInput, type CropRecommendation } from '../lib/recommend';
import {
  Sprout, Droplets, Calendar, ShieldAlert, FlaskConical, Coins,
  CloudSun, Activity, Clock, Trophy, Sparkles, Loader2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface FormValues {
  state: string;
  district: string;
  village: string;
  landArea: number;
  season: string;
  soilType: string;
  irrigation: string;
  currentCrop: string;
}

function ResultRow({ icon: Icon, label, value, color = 'text-gray-800' }: { icon: LucideIcon; label: string; value: string; color?: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-white/60 bg-white/50 p-3">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-blue-soft text-brand-blue">
        <Icon size={18} />
      </div>
      <div>
        <div className="text-[11px] font-medium uppercase tracking-wide text-gray-400">{label}</div>
        <div className={`text-sm font-semibold ${color}`}>{value}</div>
      </div>
    </div>
  );
}

function ResultCard({ rec, rank }: { rec: CropRecommendation; rank: number }) {
  const { t } = useTranslation();
  const isTop = rank === 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: rank * 0.12 }}
      className={`relative overflow-hidden rounded-3xl p-6 ${isTop ? 'glass-strong' : 'glass'}`}
    >
      {isTop && (
        <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-brand-green to-brand-blue px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
          <Trophy size={12} className="mr-1 inline" /> Best Pick
        </div>
      )}
      <div className="flex items-center gap-4">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-green-soft to-brand-blue-soft text-3xl">
          {rec.crop.emoji}
        </div>
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {isTop ? t('crop.recommended') : t('crop.secondBest')}
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{rec.crop.name}</h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="rounded-full bg-brand-green-soft px-2 py-0.5 text-xs font-semibold text-brand-green">
              Score {rec.score}/100
            </span>
            <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
              rec.riskLevel === 'low' ? 'bg-green-100 text-green-700' :
              rec.riskLevel === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
            }`}>
              {t('crop.riskLevel')}: {rec.riskLevel}
            </span>
          </div>
        </div>
      </div>

      <div className="my-5 flex justify-around">
        <CircularProgress value={rec.score} size={92} stroke={8} label={t('crop.profitability').replace(' Score', '')} color="#2E7D32" />
        <CircularProgress value={rec.weatherCompat} size={92} stroke={8} label={t('crop.weatherCompat')} color="#1976D2" />
        <CircularProgress value={rec.profitability} size={92} stroke={8} label="Profit" color="#F59E0B" />
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <ResultRow icon={Sprout} label={t('crop.expectedYield')} value={rec.expectedYield} />
        <ResultRow icon={Droplets} label={t('crop.waterRequirement')} value={rec.waterRequirement} />
        <ResultRow icon={Calendar} label={t('crop.growingDuration')} value={rec.growingDuration} />
        <ResultRow icon={ShieldAlert} label={t('crop.diseaseRisk')} value={rec.diseaseRisk} color={rec.diseaseRisk === 'high' ? 'text-rose-600' : rec.diseaseRisk === 'medium' ? 'text-amber-600' : 'text-green-600'} />
        <ResultRow icon={FlaskConical} label={t('crop.fertilizer')} value={rec.fertilizer} />
        <ResultRow icon={Clock} label={t('crop.harvestTime')} value={rec.harvestTime} />
        <ResultRow icon={Coins} label="Expected Profit" value={`₹${rec.expectedProfit.toLocaleString('en-IN')} (${rec.profitPerAcre.toLocaleString('en-IN')}/acre)`} color="text-brand-green" />
        <ResultRow icon={CloudSun} label={t('crop.weatherCompat')} value={`${rec.weatherCompat}/100`} />
      </div>
    </motion.div>
  );
}

export function CropRecommendationSection({ weatherTemp, weatherRain }: { weatherTemp?: number; weatherRain?: number }) {
  const { t } = useTranslation();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    defaultValues: { state: '', district: '', village: '', landArea: 1, season: 'kharif', soilType: 'alluvial', irrigation: 'canal', currentCrop: '' },
  });
  const [results, setResults] = useState<CropRecommendation[] | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = (v: FormValues) => {
    setLoading(true);
    setResults(null);
    setTimeout(() => {
      const input: CropInput = {
        state: v.state,
        district: v.district,
        village: v.village,
        landArea: Number(v.landArea) || 1,
        season: v.season as CropInput['season'],
        soilType: v.soilType as CropInput['soilType'],
        irrigation: v.irrigation as CropInput['irrigation'],
        currentCrop: v.currentCrop,
        tempC: weatherTemp,
        rainfallMm: weatherRain,
      };
      setResults(topTwoRecommendations(input));
      setLoading(false);
    }, 1100);
  };

  const fieldClass = 'w-full rounded-2xl border border-white/70 bg-white/70 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 backdrop-blur';
  const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500';

  return (
    <section id="crop" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-green-soft px-4 py-1.5 text-xs font-semibold text-brand-green">
            <Sparkles size={14} /> AI Engine
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{t('crop.title')}</h2>
          <p className="mt-4 text-gray-600">{t('crop.subtitle')}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <GlassCard className="p-7 lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className={labelClass}>{t('crop.state')} *</label>
                <select className={fieldClass} {...register('state', { required: true })}>
                  <option value="">{t('crop.selectState')}</option>
                  {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.state && <p className="mt-1 text-xs text-rose-500">Required</p>}
              </div>
              <div>
                <label className={labelClass}>{t('crop.district')}</label>
                <input className={fieldClass} placeholder="e.g. Karimnagar" {...register('district')} />
              </div>
              <div>
                <label className={labelClass}>{t('crop.village')}</label>
                <input className={fieldClass} placeholder="e.g. Manakondur" {...register('village')} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>{t('crop.landArea')} *</label>
                  <input type="number" step="0.1" min="0.1" className={fieldClass} {...register('landArea', { required: true, min: 0.1 })} />
                </div>
                <div>
                  <label className={labelClass}>{t('crop.season')} *</label>
                  <select className={fieldClass} {...register('season', { required: true })}>
                    {SEASONS.map((s) => <option key={s.id} value={s.id}>{t(`crop.seasons.${s.id}`)}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>{t('crop.soilType')} *</label>
                  <select className={fieldClass} {...register('soilType', { required: true })}>
                    {SOIL_TYPES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>{t('crop.irrigation')} *</label>
                  <select className={fieldClass} {...register('irrigation', { required: true })}>
                    {IRRIGATION_TYPES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>{t('crop.currentCrop')}</label>
                <input className={fieldClass} placeholder="e.g. Rice" {...register('currentCrop')} />
              </div>
              <MagneticButton type="submit" className="w-full justify-center" disabled={loading}>
                {loading ? (
                  <><Loader2 size={18} className="animate-spin" /> {t('crop.analyzing')}</>
                ) : (
                  <><Activity size={18} /> {t('crop.analyze')}</>
                )}
              </MagneticButton>
            </form>
          </GlassCard>

          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid h-full place-items-center">
                  <div className="space-y-4 text-center">
                    <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-brand-blue-soft border-t-brand-blue" />
                    <p className="text-sm font-medium text-gray-500">{t('crop.analyzing')}</p>
                    <div className="grid gap-3">
                      {[0, 1].map((i) => <div key={i} className="h-40 w-full rounded-3xl skeleton" />)}
                    </div>
                  </div>
                </motion.div>
              )}
              {!loading && results && (
                <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                  <h3 className="text-lg font-bold text-gray-800">{t('crop.results')}</h3>
                  {results.map((r, i) => <ResultCard key={r.crop.id} rec={r} rank={i} />)}
                </motion.div>
              )}
              {!loading && !results && (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid h-full place-items-center">
                  <div className="max-w-sm text-center">
                    <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-brand-green-soft to-brand-blue-soft text-4xl">🌱</div>
                    <p className="text-sm text-gray-500">Fill the form and run the AI engine to see your best crop picks with yield, profit and risk analysis.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
