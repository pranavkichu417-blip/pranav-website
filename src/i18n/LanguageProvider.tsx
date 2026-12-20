import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { languageContext, type Lang } from '@/i18n/LanguageContext';

const STORAGE_KEY = 'portfolio-lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'ml' ? 'ml' : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const t = useCallback(
    (en: string, ml: string) => (lang === 'ml' ? ml : en),
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <languageContext.Provider value={value}>{children}</languageContext.Provider>;
}
