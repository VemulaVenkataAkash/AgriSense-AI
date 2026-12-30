import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Logo } from './ui/Logo';
import { MagneticButton } from './ui/MagneticButton';
import { LanguageSwitcher } from './ui/LanguageSwitcher';

const SECTIONS = [
  { id: 'home', key: 'nav.home' },
  { id: 'features', key: 'nav.features' },
  { id: 'crop', key: 'nav.crop' },
  { id: 'climate', key: 'nav.climate' },
  { id: 'market', key: 'nav.market' },
  { id: 'dashboard', key: 'nav.dashboard' },
  { id: 'contact', key: 'nav.contact' },
] as const;

export function Navbar({ onStart }: { onStart: () => void }) {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3"
    >
      <nav
        className={`flex w-full max-w-7xl items-center justify-between rounded-3xl px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled ? 'glass-strong shadow-glass-lg' : 'bg-white/30 backdrop-blur-md'
        }`}
      >
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => go(s.id)}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-gray-600 transition hover:bg-brand-blue-soft hover:text-brand-blue"
              >
                {t(s.key)}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2.5">
          <LanguageSwitcher />
          <div className="hidden sm:block">
            <MagneticButton onClick={onStart} className="px-5 py-2.5 text-sm">
              {t('nav.cta')}
            </MagneticButton>
          </div>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/70 text-gray-700 lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-4 right-4 top-20 z-50 rounded-3xl glass-strong p-3 lg:hidden"
        >
          <ul className="flex flex-col">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => go(s.id)}
                  className="w-full rounded-2xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-brand-blue-soft"
                >
                  {t(s.key)}
                </button>
              </li>
            ))}
            <li className="mt-2">
              <MagneticButton onClick={onStart} className="w-full justify-center">
                {t('nav.cta')}
              </MagneticButton>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
