import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

// Global 🌐 language switcher. Rendered once inside Navbar so it appears
// on every page. Changing language here updates every translated string
// instantly, everywhere, because all text reads from LanguageContext.
export default function LanguageSwitcher() {
  const { language, setLanguage, languages } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Change language"
        className="flex h-9 w-9 items-center justify-center rounded-full text-lg
          text-navy/70 transition-colors hover:bg-navy/5
          dark:text-white/80 dark:hover:bg-white/10"
      >
        🌐
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border
            border-black/5 bg-card py-1 shadow-lg dark:border-white/10 dark:bg-card-dark"
        >
          {languages.map((lang) => (
            <li key={lang.code}>
              <button
                type="button"
                role="option"
                aria-selected={language === lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors
                  hover:bg-navy/5 dark:hover:bg-white/10
                  ${language === lang.code ? 'font-semibold text-emerald' : 'text-navy dark:text-white'}`}
              >
                <span>{lang.flag}</span>
                <span>{lang.label}</span>
                {language === lang.code && <span className="ml-auto text-emerald">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
