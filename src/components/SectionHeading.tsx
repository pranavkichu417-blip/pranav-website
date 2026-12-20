import Reveal from '@/components/Reveal';
import { useLanguage } from '@/i18n/LanguageContext';

export default function SectionHeading({
  eyebrow,
  titleEn,
  titleMl,
  subtitleEn,
  subtitleMl,
  dark = false,
}: {
  eyebrow?: string;
  titleEn: string;
  titleMl: string;
  subtitleEn?: string;
  subtitleMl?: string;
  dark?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <Reveal>
      <div className="mb-14 max-w-3xl">
        {eyebrow && (
          <div className={`mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-widest2 ${
            dark ? 'bg-ivory/10 text-bronze-light' : 'bg-bronze/10 text-clay'
          }`}>
            <span className="h-2 w-2 rounded-full bg-turmeric" />
            {eyebrow}
          </div>
        )}
        <h2
          className={`font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-[1.02] ${
            dark ? 'text-ivory' : 'text-ink'
          }`}
        >
          {t(titleEn, titleMl)}
        </h2>
        {(subtitleEn || subtitleMl) && (
          <p
            className={`mt-5 max-w-2xl font-sans text-base sm:text-lg leading-relaxed ${
              dark ? 'text-ivory/65' : 'text-ink/65'
            }`}
          >
            {t(subtitleEn || '', subtitleMl || '')}
          </p>
        )}
        <div className="mt-7 flex items-center gap-2">
          <span className="h-1.5 w-12 rounded-full bg-bronze" />
          <span className="h-1.5 w-5 rounded-full bg-turmeric" />
        </div>
      </div>
    </Reveal>
  );
}
