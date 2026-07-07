import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t('common.lightMode') : t('common.darkMode')}
      title={isDark ? t('common.lightMode') : t('common.darkMode')}
      className="flex h-9 w-9 items-center justify-center rounded-full text-lg
        text-navy/70 transition-colors hover:bg-navy/5
        dark:text-white/80 dark:hover:bg-white/10"
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
