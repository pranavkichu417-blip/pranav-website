import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { ui, useLanguage } from '@/i18n/LanguageContext';

interface GalleryEntry {
  id: string;
  imageUrl: string;
  captionEn: string;
  captionMl: string;
}

const GALLERY_ITEMS: GalleryEntry[] = [
  {
    id: 'ambikasuthan-mangad',
    imageUrl: `${import.meta.env.BASE_URL}gallery/ambikasuthan-mangad.jpeg`,
    captionEn: 'With Ambikasuthan Mangad',
    captionMl: 'അംബികാസുതൻ മാങ്ങാടിനൊപ്പം',
  },
  {
    id: 't-padmanabhan',
    imageUrl: `${import.meta.env.BASE_URL}gallery/t-padmanabhan.jpeg`,
    captionEn: 'With T. Padmanabhan',
    captionMl: 'ടി. പത്മനാഭനൊപ്പം',
  },
  {
    id: 'shihabuddin-poythumkadavu',
    imageUrl: `${import.meta.env.BASE_URL}gallery/shihabuddin-poythumkadavu.jpeg`,
    captionEn: 'With Shihabuddin Poythumkadavu',
    captionMl: 'ശിഹാബുദ്ദീൻ പൊയ്ത്തുംകടവിനൊപ്പം',
  },
  {
    id: 'uk-kumaran',
    imageUrl: `${import.meta.env.BASE_URL}gallery/uk-kumaran.jpeg`,
    captionEn: 'With U. K. Kumaran',
    captionMl: 'യു. കെ. കുമാരനൊപ്പം',
  },
  {
    id: 'deepa-nishanth',
    imageUrl: `${import.meta.env.BASE_URL}gallery/deepa-nishanth.jpeg`,
    captionEn: 'With Deepa Nishanth',
    captionMl: 'ദീപ നിശാന്തിനൊപ്പം',
  },
];

export default function Gallery() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<GalleryEntry | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  // Asymmetric editorial grid: alternate tall / wide tiles.
  const spanFor = (i: number) =>
    ['row-span-2', 'row-span-1', 'row-span-1', 'row-span-2', 'row-span-1', 'row-span-2'][
      i % 6
    ];

  return (
    <section id="gallery" className="paper-grid relative overflow-hidden bg-ivory py-24 sm:py-32 text-ink">
      <div className="absolute -right-20 bottom-24 h-64 w-64 rounded-full bg-turmeric/20 blur-2xl" />
      <div className="page-gutter relative">
        <SectionHeading
          eyebrow={t('Moments', 'നിമിഷങ്ങൾ')}
          titleEn={ui.navGallery.en}
          titleMl={ui.navGallery.ml}
          subtitleEn="Launches, ceremonies, stages, and quiet moments in between."
          subtitleMl="പ്രകാശനങ്ങൾ, ചടങ്ങുകൾ, വേദികൾ, അതിനിടയിലെ ശാന്തമായ നിമിഷങ്ങൾ."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[180px] sm:auto-rows-[220px] gap-3 sm:gap-5">
          {GALLERY_ITEMS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className={`group relative overflow-hidden rounded-2xl sm:rounded-[1.75rem] shadow-soft ${spanFor(i)} text-left focus:outline-none focus:ring-2 focus:ring-bronze`}
            >
              <img
                src={item.imageUrl}
                alt={t(item.captionEn, item.captionMl)}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/5 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-sans text-[9px] sm:text-[10px] font-bold uppercase tracking-widest2 text-turmeric">
                  {t('Literary Encounters', 'സാഹിത്യ സംഗമങ്ങൾ')}
                </p>
                <p className="mt-1 font-serif font-medium text-ivory text-sm sm:text-lg leading-tight">{t(item.captionEn, item.captionMl)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 animate-fade-in"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-6 right-6 w-11 h-11 rounded-full flex items-center justify-center border border-ivory/20 bg-ivory/10 text-ivory hover:bg-ivory/20 transition-colors"
            aria-label={t(ui.close.en, ui.close.ml)}
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={selected.imageUrl}
            alt={t(selected.captionEn, selected.captionMl)}
            className="max-h-[78vh] max-w-full rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-5 font-serif text-lg text-ivory/85 text-center">
            {t(selected.captionEn, selected.captionMl)}
          </p>
        </div>
      )}
    </section>
  );
}
