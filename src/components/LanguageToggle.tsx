import { useLanguage } from '@/i18n/LanguageContext';

export default function LanguageToggle({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLanguage();
  const base = dark
    ? 'border-ivory/20 bg-ivory/5 text-ivory hover:bg-ivory/10'
    : 'border-ink/30 text-ink hover:bg-ink/10';

  return (
    <div
      className={`flex items-center rounded-xl border ${base} overflow-hidden text-xs font-sans font-semibold transition-colors`}
      role="group"
      aria-label="Language"
    >
      {(['en', 'ml'] as const).map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          className={`px-3 py-1.5 transition-colors ${
            lang === code
              ? 'bg-bronze text-white'
              : dark
                ? 'text-ivory/75 hover:text-ivory'
                : 'text-ink/60 hover:text-ink'
          }`}
          aria-pressed={lang === code}
        >
          {code === 'en' ? 'EN' : 'മലയാളം'}
        </button>
      ))}
    </div>
  );
}
