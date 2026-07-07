import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const columns = [
    { title: t('footer.company'), links: [t('footer.aboutUs'), t('footer.careers'), t('footer.contact')] },
    { title: t('footer.resources'), links: [t('footer.support'), t('footer.faq'), t('footer.terms')] },
  ];

  return (
    <footer className="border-t border-black/5 bg-card dark:border-white/5 dark:bg-card-dark">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-4">
          <div className="sm:col-span-2">
            <p className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gold text-navy">🏠</span>
              {t('nav.logo')}
            </p>
            <p className="mt-3 max-w-xs text-sm text-navy/60 dark:text-white/60">{t('footer.tagline')}</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-semibold">{col.title}</h4>
              <ul className="space-y-2 text-sm text-navy/60 dark:text-white/60">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-emerald">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/5 pt-6 text-xs text-navy/50 sm:flex-row dark:border-white/5 dark:text-white/50">
          <p>© {new Date().getFullYear()} {t('nav.logo')}. {t('footer.rights')}</p>
          <p>{t('footer.followUs')}: 🌐 📘 🐦 📸</p>
        </div>
      </div>
    </footer>
  );
}
