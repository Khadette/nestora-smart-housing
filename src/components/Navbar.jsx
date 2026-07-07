import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive
      ? 'text-emerald'
      : 'text-navy/70 hover:text-navy dark:text-white/70 dark:hover:text-white'
  }`;

export default function Navbar() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-card/90 backdrop-blur
      dark:border-white/5 dark:bg-card-dark/90">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-navy dark:text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gold text-navy">🏠</span>
          {t('nav.logo')}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            {t('nav.discover')}
          </NavLink>
          <NavLink to="/landlord" className={navLinkClass}>
            {t('nav.management')}
          </NavLink>
          <NavLink to="/property/1" className={navLinkClass}>
            {t('nav.about')}
          </NavLink>
        </div>

        <div className="flex items-center gap-1.5">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link to="/tenant" className="btn-primary ml-2 hidden sm:inline-flex">
            {t('nav.login')}
          </Link>
        </div>
      </nav>
    </header>
  );
}
