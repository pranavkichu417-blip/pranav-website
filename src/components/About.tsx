import { Quote } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ui, useLanguage } from '@/i18n/LanguageContext';
import type { Profile } from '@/lib/supabase';

export default function About({ profile }: { profile: Profile | null }) {
  const { t } = useLanguage();
  if (!profile) return null;

  return (
    <section id="about" className="paper-grid relative overflow-hidden bg-ivory py-24 sm:py-32 text-ink">
      <div className="absolute right-0 top-20 h-48 w-24 rounded-l-full bg-turmeric/20" />
      <div className="page-gutter relative">
        <SectionHeading
          eyebrow={t('The Journey', 'യാത്ര')}
          titleEn={ui.navAbout.en}
          titleMl={ui.navAbout.ml}
          subtitleEn="The life behind the words — where it began, and where it is going."
          subtitleMl="വാക്കുകൾക്ക് പിന്നിലെ ജീവിതം — അത് എവിടെ നിന്ന് തുടങ്ങി, എവിടേക്ക് പോകുന്നു."
        />

        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="md:col-span-5">
            <div className="relative pr-3 pb-3">
              <img
                src={`${import.meta.env.BASE_URL}about/pranav-reading.jpeg`}
                alt={`${profile.name} reading a book`}
                className="relative z-10 w-full aspect-[3/4] rounded-[2.5rem] object-cover shadow-soft"
              />
              <div className="absolute bottom-0 right-0 h-full w-full rounded-[2.5rem] bg-bronze" />
              <div className="absolute -left-5 -top-5 z-20 grid h-16 w-16 place-items-center rounded-2xl bg-turmeric shadow-lg">
                <Quote className="h-7 w-7 text-ink" />
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-7 space-y-7">
            <Reveal delay={100}>
              <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium leading-snug text-ink">
                {t(profile.about_en, profile.about_ml)}
              </p>
            </Reveal>

            <Reveal delay={300}>
              <p className="rounded-3xl border border-ink/10 bg-white/70 p-6 font-sans text-base leading-relaxed text-ink/70 shadow-sm backdrop-blur whitespace-pre-line">
                {t(profile.journey_en, profile.journey_ml)}
              </p>
            </Reveal>

            <Reveal delay={400}>
              <div className="grid sm:grid-cols-3 gap-3 pt-2">
                {[
                  { label: t('Books', 'പുസ്തകങ്ങൾ'), value: t('Three published', 'മൂന്ന് പുസ്തകങ്ങൾ') },
                  { label: t('Writing', 'രചന'), value: t('Poems & stories', 'കവിതകളും കഥകളും') },
                  { label: t('Honours', 'ബഹുമതികൾ'), value: t('Several awards', 'നിരവധി അവാർഡുകൾ') },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl bg-ink p-5 text-ivory shadow-sm">
                    <p className="font-sans text-[10px] font-bold uppercase tracking-widest2 text-bronze-light mb-2">
                      {item.label}
                    </p>
                    <p className="font-serif text-lg text-ivory">{item.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
