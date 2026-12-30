import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { GlassCard } from './ui/GlassCard';
import { MagneticButton } from './ui/MagneticButton';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';

export function Contact() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    (e.target as HTMLFormElement).reset();
  };

  const fieldClass = 'w-full rounded-2xl border border-white/70 bg-white/70 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 backdrop-blur';
  const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500';

  return (
    <section id="contact" className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{t('contact.title')}</h2>
          <p className="mt-4 text-gray-600">{t('contact.subtitle')}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <GlassCard className="p-7 lg:col-span-3">
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className={labelClass}>{t('contact.name')}</label>
                <input required className={fieldClass} placeholder="Ramesh Kumar" />
              </div>
              <div>
                <label className={labelClass}>{t('contact.email')}</label>
                <input required type="email" className={fieldClass} placeholder="ramesh@example.com" />
              </div>
              <div>
                <label className={labelClass}>{t('contact.message')}</label>
                <textarea required rows={4} className={fieldClass} placeholder="How can we help your farm?" />
              </div>
              <MagneticButton type="submit" className="w-full justify-center">
                <Send size={18} /> {t('contact.send')}
              </MagneticButton>
              <AnimatePresence>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 rounded-2xl bg-green-50 p-3 text-sm font-medium text-green-700"
                  >
                    <CheckCircle2 size={18} /> {t('contact.sent')}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </GlassCard>

          <div className="space-y-5 lg:col-span-2">
            <GlassCard className="p-6">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-blue-soft text-brand-blue"><MapPin size={20} /></div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-gray-400">Address</div>
                  <div className="text-sm font-semibold text-gray-800">{t('contact.address')}</div>
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-green-soft text-brand-green"><Mail size={20} /></div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-gray-400">Email</div>
                  <div className="text-sm font-semibold text-gray-800">hello@agrisense.ai</div>
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-100 text-amber-600"><Phone size={20} /></div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-gray-400">Helpline</div>
                  <div className="text-sm font-semibold text-gray-800">1800-200-AGRI</div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
