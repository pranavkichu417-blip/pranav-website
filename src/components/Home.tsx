import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { ui, useLanguage } from '@/i18n/LanguageContext';
import type { Profile } from '@/lib/supabase';

export default function Home({ profile }: { profile: Profile | null }) {
  const { t } = useLanguage();
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (bgRef.current && y < window.innerHeight * 1.2) {
        bgRef.current.style.transform = `translateY(${y * 0.35}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="home" className="hero-mesh relative min-h-screen overflow-hidden bg-ink">
      <div ref={bgRef} className="parallax-bg absolute inset-0 -z-0">
        {profile?.hero_url && (
          <img
            src={profile.hero_url}
            alt=""
            className="h-[120%] w-full object-cover opacity-20 mix-blend-luminosity"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/10 to-ink/55" />
      </div>
      <div className="absolute -right-24 top-24 h-72 w-72 rounded-full border-[48px] border-turmeric/15" />
      <div className="absolute -left-20 bottom-16 h-56 w-56 rounded-full bg-bronze/15 blur-2xl" />

      <div className="page-gutter relative z-10 min-h-screen flex flex-col justify-center pt-28 pb-24">
        <div className="grid md:grid-cols-5 gap-12 lg:gap-16 items-center">
          <div className="md:col-span-3">
            <p className="animate-fade-in mb-7 inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/10 px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-widest2 text-bronze-light backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-turmeric" />
              {t('Poet · Author · Storyteller', 'കവി · എഴുത്തുകാരൻ · കഥാകാരൻ')}
            </p>
            <h1 className="animate-fade-in-up font-serif text-6xl sm:text-7xl lg:text-[5.7rem] font-semibold tracking-[-0.045em] text-ivory leading-[0.95] mb-7">
              {profile?.name || t('Pranav Payyanur ', 'പ്രണവ് പയ്യന്നൂർ')}
            </h1>
            <p
              className="animate-fade-in-up font-serif text-xl sm:text-2xl text-bronze-light leading-relaxed max-w-xl mb-7"
              style={{ animationDelay: '150ms' }}
            >
              {profile ? t(profile.tagline_en, profile.tagline_ml) : ''}
            </p>
            <p
              className="animate-fade-in-up font-sans text-sm sm:text-base text-ivory/70 leading-relaxed max-w-lg mb-10"
              style={{ animationDelay: '300ms' }}
            >
              {profile ? t(profile.intro_en, profile.intro_ml) : ''}
            </p>
            <div className="animate-fade-in-up flex flex-wrap gap-4" style={{ animationDelay: '450ms' }}>
              <a
                href="#books"
                className="inline-flex items-center rounded-full bg-bronze px-7 py-3.5 text-white shadow-coral hover:-translate-y-0.5 hover:bg-bronze-dark font-sans text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300"
              >
                {t(ui.navBooks.en, ui.navBooks.ml)}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-ivory/25 bg-ivory/5 px-7 py-3.5 text-ivory hover:bg-ivory/10 hover:border-ivory/40 font-sans text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300"
              >
                {t(ui.connectTitle.en, ui.connectTitle.ml)}
              </a>
            </div>
          </div>

          <div className="hidden md:block md:col-span-2 animate-fade-in" style={{ animationDelay: '300ms' }}>
            {profile?.portrait_url && (
              <div className="relative mx-auto max-w-xs lg:max-w-sm">
                <div className="absolute -inset-3 rounded-[2.75rem] bg-turmeric rotate-3" />
                <div className="absolute -inset-3 rounded-[2.75rem] border-2 border-ivory/20 -rotate-3" />
                <img
                  src={profile.portrait_url}
                  alt={profile.name}
                  className="relative w-full aspect-[3/4] rounded-[2.5rem] object-cover shadow-2xl"
                />
                <p className="mt-5 text-center font-sans text-[11px] font-bold uppercase tracking-widest2 text-ivory/60">
                  {t(profile.location_en, profile.location_ml)}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ivory/55 hover:text-ivory transition-colors"
      >
        <span className="font-sans text-[11px] uppercase tracking-widest2">
          {t(ui.scrollHint.en, ui.scrollHint.ml)}
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
