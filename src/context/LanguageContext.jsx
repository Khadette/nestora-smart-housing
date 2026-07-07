import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { en } from '../translations/en';
import { fr } from '../translations/fr';
import { rw } from '../translations/rw';

// All available languages live here. To add a new one:
// 1. Create src/translations/xx.js with the same keys as en.js
// 2. Import it above and add it to this map
const dictionaries = { en, fr, rw };

export const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'rw', label: 'Kinyarwanda', flag: '🇷🇼' },
];

const LanguageContext = createContext(null);

// Reads a nested key like "navbar.discover" out of a dictionary object
function resolveKey(dict, key) {
  return key.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dict);
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('nestora-lang') || 'en');

  useEffect(() => {
    localStorage.setItem('nestora-lang', language);
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  const t = useMemo(() => {
    return (key) => {
      const value = resolveKey(dictionaries[language], key);
      if (value !== undefined) return value;
      // Fallback to English so the layout never shows a raw key if a translation is missing
      const fallback = resolveKey(dictionaries.en, key);
      return fallback !== undefined ? fallback : key;
    };
  }, [language]);

  const value = { language, setLanguage, t, languages: LANGUAGES };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
