import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ui, useLanguage } from '@/i18n/LanguageContext';
import type { Book } from '@/lib/supabase';

const BOOK_CATALOG = [
  {
    title_en: 'Amma Mazha',
    title_ml: 'അമ്മ മഴ',
    cover_url: `${import.meta.env.BASE_URL}books/amma-mazha.jpeg`,
  },
  {
    title_en: 'Snehavasantham',
    title_ml: 'സ്നേഹവസന്തം',
    cover_url: `${import.meta.env.BASE_URL}books/snehavasantham.jpeg`,
  },
  {
    title_en: 'Kannimanga',
    title_ml: 'കണ്ണിമാങ്ങ',
    cover_url: `${import.meta.env.BASE_URL}books/kannimanga.jpeg`,
  },
] as const;

export default function Books({ books }: { books: Book[] }) {
  const { t } = useLanguage();
  const displayedBooks = books.slice(0, BOOK_CATALOG.length).map((book, index) => ({
    ...book,
    ...BOOK_CATALOG[index],
  }));

  return (
    <section id="books" className="relative overflow-hidden bg-ivory-dim py-24 sm:py-32 text-ink">
      <div className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-bronze/10" />
      <div className="page-gutter relative">
        <SectionHeading
          eyebrow={t('Published Works', 'പ്രസിദ്ധീകരിച്ച കൃതികൾ')}
          titleEn={ui.navBooks.en}
          titleMl={ui.navBooks.ml}
          subtitleEn="Three books — each one a room of its own."
          subtitleMl="മൂന്ന് പുസ്തകങ്ങൾ — ഓരോന്നും അതിന്റേതായ ഒരു മുറി."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayedBooks.map((book, i) => (
            <Reveal key={book.id} delay={i * 120}>
              <article className="group h-full rounded-[2rem] bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-coral">
                <div className="relative aspect-[2/3] overflow-hidden rounded-[1.4rem] mb-5 bg-ivory-dim">
                  <img
                    src={book.cover_url}
                    alt={t(book.title_en, book.title_ml)}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-2 pb-3">
                <p className="font-sans text-[10px] font-bold uppercase tracking-widest2 text-clay mb-2">
                  {t(book.subtitle_en, book.subtitle_ml)}
                </p>
                <h3 className="font-serif text-3xl font-semibold text-ink">
                  {t(book.title_en, book.title_ml)}
                </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
