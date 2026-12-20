import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ui, useLanguage } from '@/i18n/LanguageContext';

const RECOGNITIONS = [
  {
    id: 'chief-minister-letter-2017',
    year: '2017',
    titleEn: 'Letter from the Former Chief Minister of Kerala',
    titleMl: 'കേരള മുൻ മുഖ്യമന്ത്രിയുടെ കത്ത്',
    org: 'Pinarayi Vijayan',
    descriptionEn:
      'A letter from Mr Pinarayi Vijayan after reading the books published by Pranav.',
    descriptionMl:
      'പ്രണവ് പ്രസിദ്ധീകരിച്ച പുസ്തകങ്ങൾ വായിച്ചതിന് ശേഷം ശ്രീ പിണറായി വിജയൻ അയച്ച കത്ത്.',
    photo: `${import.meta.env.BASE_URL}recognition/chief-minister-letter-2017.jpeg`,
    showFullImage: true,
  },
  {
    id: 'dr-anoop-award-2018',
    year: '2018',
    titleEn: 'Dr Anoop Award',
    titleMl: 'ഡോ. അനൂപ് പുരസ്കാരം',
    org: '',
    descriptionEn: 'Pranav received the Dr Anoop Award in recognition of his achievements.',
    descriptionMl: 'പ്രണവിന്റെ നേട്ടങ്ങളെ ആദരിച്ച് ഡോ. അനൂപ് പുരസ്കാരം സമ്മാനിച്ചു.',
    photo: `${import.meta.env.BASE_URL}recognition/dr-anoop-award-2018.jpeg`,
  },
  {
    id: 'hope-award-2019',
    year: '2019',
    titleEn: 'Hope Award',
    titleMl: 'ഹോപ്പ് അവാർഡ്',
    org: 'Presented by Suresh Gopi',
    descriptionEn: 'Pranav received the Hope Award from Mr Suresh Gopi.',
    descriptionMl: 'ശ്രീ സുരേഷ് ഗോപിയിൽ നിന്ന് പ്രണവ് ഹോപ്പ് അവാർഡ് ഏറ്റുവാങ്ങി.',
    photo: `${import.meta.env.BASE_URL}recognition/hope-award-2019.jpeg`,
  },
  {
    id: 'balasahitya-award-2021',
    year: '2021',
    titleEn: 'Balasahitya Award',
    titleMl: 'ബാലസാഹിത്യ പുരസ്കാരം',
    org: 'Saparya Samsthana Samithi',
    descriptionEn: 'saparya balasahitya jury award for amma mazha book',
    descriptionMl: 'അമ്മ മഴ പുസ്തകത്തിന് സപര്യ ബാലസാഹിത്യ ജൂറി അവാർഡ്',
    photo: `${import.meta.env.BASE_URL}recognition/balasahitya-award-2021.jpeg`,
  },
] as const;

export default function Recognition() {
  const { t } = useLanguage();

  return (
    <section id="recognition" className="hero-mesh relative overflow-hidden py-24 sm:py-32 text-ivory">
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-ivory/30 to-transparent" />
      <div className="page-gutter relative">
        <SectionHeading
          dark
          eyebrow={t('Honours', 'ബഹുമതികൾ')}
          titleEn={ui.navAwards.en}
          titleMl={ui.navAwards.ml}
          subtitleEn="Moments of appreciation, from people and institutions that mattered."
          subtitleMl="നന്ദിയുടെ നിമിഷങ്ങൾ — പ്രധാന്യമുള്ള വ്യക്തികളിൽ നിന്നും സ്ഥാപനങ്ങളിൽ നിന്നും."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {RECOGNITIONS.map((recognition, i) => (
            <Reveal key={recognition.id} delay={i * 80}>
              <article className="group h-full overflow-hidden rounded-[2rem] border border-ivory/10 bg-ivory/[0.07] p-3 backdrop-blur-sm transition-colors hover:bg-ivory/[0.11]">
                  <div className="overflow-hidden rounded-[1.4rem]">
                    <img
                      src={recognition.photo}
                      alt={t(recognition.titleEn, recognition.titleMl)}
                      loading="lazy"
                      className={`w-full aspect-[16/10] transition-transform duration-500 group-hover:scale-[1.02] ${
                        'showFullImage' in recognition && recognition.showFullImage
                          ? 'object-contain bg-ivory p-2'
                          : 'object-cover'
                      }`}
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="mb-4 inline-flex rounded-full bg-turmeric px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-widest2 text-ink">
                      {recognition.year}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ivory mb-2 leading-snug">
                      {t(recognition.titleEn, recognition.titleMl)}
                    </h3>
                    {recognition.org && (
                      <p className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-bronze-light mb-4">{recognition.org}</p>
                    )}
                    <p className="font-sans text-sm sm:text-base text-ivory/70 leading-relaxed">
                      {t(recognition.descriptionEn, recognition.descriptionMl)}
                    </p>
                  </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
