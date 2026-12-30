import { useTranslation } from 'react-i18next';
import { Logo } from './ui/Logo';
import { Leaf, Twitter, Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="relative mt-10 border-t border-white/60 bg-white/40 px-6 py-12 backdrop-blur">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-gray-500">{t('footer.tagline')}</p>
            <div className="mt-4 flex gap-2">
              {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/70 text-gray-600 transition hover:bg-brand-blue-soft hover:text-brand-blue">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500">{t('footer.product')}</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#features" className="hover:text-brand-blue">{t('nav.features')}</a></li>
              <li><a href="#crop" className="hover:text-brand-blue">{t('nav.crop')}</a></li>
              <li><a href="#market" className="hover:text-brand-blue">{t('nav.market')}</a></li>
              <li><a href="#dashboard" className="hover:text-brand-blue">{t('nav.dashboard')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500">{t('footer.resources')}</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-brand-blue">{t('footer.docs')}</a></li>
              <li><a href="#" className="hover:text-brand-blue">{t('footer.api')}</a></li>
              <li><a href="#" className="hover:text-brand-blue">{t('footer.blog')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500">{t('footer.company')}</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-brand-blue">{t('footer.about')}</a></li>
              <li><a href="#" className="hover:text-brand-blue">{t('footer.careers')}</a></li>
              <li><a href="#" className="hover:text-brand-blue">{t('footer.privacy')}</a></li>
              <li><a href="#" className="hover:text-brand-blue">{t('footer.terms')}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/60 pt-6 text-xs text-gray-500 sm:flex-row">
          <p className="flex items-center gap-1.5"><Leaf size={12} className="text-brand-green" /> © {new Date().getFullYear()} AgriSense AI. {t('footer.rights')}</p>
          <p>Built with Open-Meteo · OpenStreetMap · i18next</p>
        </div>
      </div>
    </footer>
  );
}
