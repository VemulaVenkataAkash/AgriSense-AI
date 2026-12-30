import { useEffect, useRef, useState } from 'react';
import { Globe, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LANGUAGES, type LangCode } from '../../i18n';
import { motion, AnimatePresence } from 'framer-motion';

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = (i18n.language as LangCode) || 'en';

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const change = (code: LangCode) => {
    i18n.changeLanguage(code);
    localStorage.setItem('agrisense-lang', code);
    setOpen(false);
  };

  const active = LANGUAGES.find((l) => l.code === current) ?? LANGUAGES[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-full border border-white/60 bg-white/60 px-3 py-2 text-sm font-medium text-gray-700 backdrop-blur transition hover:bg-white/80"
      >
        <Globe size={16} className="text-brand-blue" />
        <span className="hidden sm:inline">{active.native}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 mt-2 w-44 overflow-hidden rounded-2xl border border-white/70 bg-white/90 p-1.5 shadow-glass-lg backdrop-blur-xl"
          >
            {LANGUAGES.map((l) => (
              <li key={l.code}>
                <button
                  onClick={() => change(l.code)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-brand-blue-soft"
                >
                  <span className="flex items-center gap-2">
                    <span>{l.flag}</span>
                    {l.native}
                  </span>
                  {l.code === current && <Check size={16} className="text-brand-green" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
