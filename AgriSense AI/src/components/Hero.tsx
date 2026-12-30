import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MagneticButton } from './ui/MagneticButton';
import { FloatingParticles } from './ui/FloatingParticles';
import { AnimatedBlobs } from './ui/AnimatedBlobs';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { Cloud, CloudRain, Droplets, Sun, Wind, Sparkles, ArrowRight } from 'lucide-react';

const FLOATING_CARDS = [
  { icon: Sun, label: 'Temp', value: '28°C', color: 'text-amber-500', delay: 0.2, pos: 'left-[6%] top-[18%]' },
  { icon: CloudRain, label: 'Rain', value: '12mm', color: 'text-brand-blue', delay: 0.5, pos: 'right-[8%] top-[22%]' },
  { icon: Droplets, label: 'Humidity', value: '68%', color: 'text-sky-500', delay: 0.8, pos: 'left-[12%] bottom-[20%]' },
  { icon: Wind, label: 'Wind', value: '14 km/h', color: 'text-emerald-500', delay: 1.1, pos: 'right-[10%] bottom-[18%]' },
];

const STATS = [
  { value: 20, suffix: '+', key: 'hero.stat1' },
  { value: 1.2, decimals: 1, suffix: 'M+', key: 'hero.stat2' },
  { value: 500, suffix: '+', key: 'hero.stat3' },
  { value: 3, suffix: '', key: 'hero.stat4' },
];

export function Hero({ onStart, onExplore }: { onStart: () => void; onExplore: () => void }) {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28 pb-16">
      <AnimatedBlobs />
      <FloatingParticles count={20} />

      {/* Drifting clouds */}
      <motion.div
        className="pointer-events-none absolute top-32 left-0 text-white/70"
        animate={{ x: ['-10%', '120%'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        <Cloud size={64} />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute top-52 left-0 text-white/60"
        animate={{ x: ['-30%', '110%'] }}
        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
      >
        <Cloud size={44} />
      </motion.div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/60 px-4 py-2 text-xs font-semibold text-brand-green backdrop-blur"
          >
            <Sparkles size={14} /> {t('hero.badge')}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
          >
            {t('hero.title').split('&').map((part, i) => (
              <span key={i}>
                {i === 1 ? <span className="gradient-text">&{part}</span> : part}
              </span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg"
          >
            {t('hero.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton onClick={onStart}>
              {t('hero.ctaPrimary')} <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton variant="secondary" onClick={onExplore}>
              {t('hero.ctaSecondary')}
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {STATS.map((s) => (
              <div key={s.key} className="rounded-2xl border border-white/60 bg-white/50 p-3 text-center backdrop-blur">
                <div className="text-xl font-bold gradient-text">
                  <AnimatedCounter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-[11px] font-medium text-gray-500">{t(s.key)}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual side */}
        <div className="relative hidden h-[520px] lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand-green-soft to-brand-blue-soft blur-2xl"
          />
          <motion.div
            drag
            dragMomentum={false}
            dragConstraints={{ left: -40, right: 40, top: -40, bottom: 40 }}
            whileDrag={{ scale: 1.05 }}
            className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-3xl glass-strong p-6 active:cursor-grabbing"
          >
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-green to-brand-blue text-white shadow-glass">
                <Sparkles size={28} />
              </div>
              <p className="mt-4 text-sm font-semibold text-gray-700">AI Recommendation</p>
              <p className="mt-1 text-3xl font-bold gradient-text">Rice + Cotton</p>
              <p className="mt-1 text-xs text-gray-500">Drag me around</p>
            </div>
          </motion.div>

          {FLOATING_CARDS.map((c) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: c.delay, duration: 0.6 }}
                className={`absolute ${c.pos}`}
              >
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4 + c.delay, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-2 rounded-2xl border border-white/70 bg-white/70 px-4 py-3 shadow-glass backdrop-blur"
                >
                  <Icon size={20} className={c.color} />
                  <div>
                    <div className="text-[10px] font-medium uppercase tracking-wide text-gray-400">{c.label}</div>
                    <div className="text-sm font-bold text-gray-800">{c.value}</div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Wave divider */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="h-20 w-full" preserveAspectRatio="none">
          <path d="M0,60 C360,120 720,0 1080,40 C1260,60 1380,80 1440,60 L1440,120 L0,120 Z" fill="#F0F7F2" opacity="0.6" />
        </svg>
      </div>
    </section>
  );
}
