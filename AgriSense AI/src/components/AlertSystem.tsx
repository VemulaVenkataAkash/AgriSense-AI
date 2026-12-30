import { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { GlassCard } from './ui/GlassCard';
import { MagneticButton } from './ui/MagneticButton';
import { useWeather, weatherInfo, type GeoLocation } from '../hooks/useWeather';
import {
  AlertTriangle, CloudRain, Waves, CloudLightning, Zap, Sun, Snowflake, Bell, BellRing, ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Alert {
  type: 'heavyRain' | 'flood' | 'cyclone' | 'storm' | 'lightning' | 'heatwave' | 'coldwave';
  severity: 'low' | 'medium' | 'high';
  time: string;
  safety: string;
}

const ALERT_ICONS: Record<Alert['type'], LucideIcon> = {
  heavyRain: CloudRain,
  flood: Waves,
  cyclone: CloudRain,
  storm: CloudRain,
  lightning: Zap,
  heatwave: Sun,
  coldwave: Snowflake,
};

const SAFETY: Record<Alert['type'], string> = {
  heavyRain: 'Avoid low-lying fields. Delay fertilizer application. Ensure drainage channels are clear.',
  flood: 'Move livestock to higher ground. Harvest mature crops early if possible. Avoid river banks.',
  cyclone: 'Secure farm structures. Stake young plants. Store harvested produce safely indoors.',
  storm: 'Delay pesticide spraying. Inspect young seedlings for lodging after the storm passes.',
  lightning: 'Avoid open fields and tall trees. Move indoors immediately. Keep metal tools away.',
  heatwave: 'Irrigate early morning or evening. Use mulch to retain soil moisture. Provide shade to livestock.',
  coldwave: 'Use light irrigation to protect from frost. Cover sensitive crops with polythene at night.',
};

export function AlertSystem({ location }: { location: GeoLocation | null }) {
  const { t } = useTranslation();
  const { data } = useWeather(location);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if ('Notification' in window) {
      setEnabled(Notification.permission === 'granted');
    }
  }, []);

  const alerts = useMemo<Alert[]>(() => {
    if (!data) return [];
    const out: Alert[] = [];
    const today = data.daily[0];
    const tomorrow = data.daily[1];
    const maxTempWeek = Math.max(...data.daily.map((d) => d.tempMax));
    const minTempWeek = Math.min(...data.daily.map((d) => d.tempMin));
    const totalRain = data.daily.reduce((s, d) => s + d.precipitation, 0);

    if (today.precipitation >= 30 || today.precipitationProbability >= 80) {
      out.push({ type: 'heavyRain', severity: today.precipitation >= 50 ? 'high' : 'medium', time: 'Next 24 hours', safety: SAFETY.heavyRain });
    }
    if (totalRain >= 100) {
      out.push({ type: 'flood', severity: totalRain >= 150 ? 'high' : 'medium', time: 'This week', safety: SAFETY.flood });
    }
    if (data.current.weatherCode >= 95) {
      out.push({ type: 'lightning', severity: 'high', time: 'Now', safety: SAFETY.lightning });
    }
    if (maxTempWeek >= 40) {
      out.push({ type: 'heatwave', severity: maxTempWeek >= 44 ? 'high' : 'medium', time: 'This week', safety: SAFETY.heatwave });
    }
    if (minTempWeek <= 5) {
      out.push({ type: 'coldwave', severity: minTempWeek <= 0 ? 'high' : 'medium', time: 'This week', safety: SAFETY.coldwave });
    }
    if (tomorrow && tomorrow.windSpeedMax >= 40) {
      out.push({ type: 'storm', severity: tomorrow.windSpeedMax >= 60 ? 'high' : 'medium', time: 'Tomorrow', safety: SAFETY.storm });
    }
    return out;
  }, [data]);

  const enableNotifications = async () => {
    if (!('Notification' in window)) return;
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      setEnabled(true);
      new Notification('AgriSense AI', { body: 'Weather alerts are now active for your farm.' });
    }
  };

  useEffect(() => {
    if (enabled && alerts.length > 0 && 'Notification' in window && Notification.permission === 'granted') {
      alerts.forEach((a) => {
        new Notification(`⚠️ ${t(`alerts.${a.type}`)}`, { body: `${a.severity.toUpperCase()} · ${a.time}\n${a.safety}` });
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, alerts.length]);

  return (
    <section id="alerts" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-1.5 text-xs font-semibold text-rose-600">
            <AlertTriangle size={14} /> {t('alerts.title')}
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{t('alerts.title')}</h2>
          <p className="mt-4 text-gray-600">{t('alerts.subtitle')}</p>
        </div>

        <div className="mt-8 flex justify-center">
          <MagneticButton variant={enabled ? 'secondary' : 'primary'} onClick={enableNotifications}>
            {enabled ? <><BellRing size={18} /> {t('alerts.enabled')}</> : <><Bell size={18} /> {t('alerts.enable')}</>}
          </MagneticButton>
        </div>

        <div className="mt-10">
          {!location && (
            <GlassCard className="p-10 text-center text-sm text-gray-500">Set your location in Climate Analysis to see live alerts.</GlassCard>
          )}
          {location && alerts.length === 0 && (
            <GlassCard className="p-10 text-center">
              <ShieldCheck size={40} className="mx-auto text-brand-green" />
              <p className="mt-3 text-sm font-medium text-gray-600">{t('alerts.noAlerts')}</p>
            </GlassCard>
          )}
          <AnimatePresence>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {alerts.map((a, i) => {
                const Icon = ALERT_ICONS[a.type];
                const sevCls = a.severity === 'high' ? 'from-rose-500 to-red-500' : a.severity === 'medium' ? 'from-amber-500 to-orange-500' : 'from-sky-500 to-brand-blue';
                return (
                  <motion.div
                    key={a.type + i}
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <GlassCard hover className="overflow-hidden p-5">
                      <div className="flex items-start gap-3">
                        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${sevCls} text-white shadow-glass`}>
                          <Icon size={22} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="text-base font-bold text-gray-900">{t(`alerts.${a.type}`)}</h3>
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              a.severity === 'high' ? 'bg-rose-100 text-rose-700' : a.severity === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700'
                            }`}>{a.severity}</span>
                          </div>
                          <div className="mt-1 text-xs text-gray-500">{t('alerts.expectedTime')}: <span className="font-semibold text-gray-700">{a.time}</span></div>
                        </div>
                      </div>
                      <div className="mt-3 rounded-2xl bg-white/50 p-3 text-xs text-gray-600">
                        <span className="font-semibold text-gray-700">{t('alerts.safety')}: </span>{a.safety}
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
