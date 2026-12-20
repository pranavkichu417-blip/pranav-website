import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Home from '@/components/Home';
import About from '@/components/About';
import Books from '@/components/Books';
import Recognition from '@/components/Recognition';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import { ui, useLanguage } from '@/i18n/LanguageContext';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import { usePortfolioData } from '@/lib/usePortfolioData';

function AppInner() {
  const { t } = useLanguage();
  const { profile, books, loading } = usePortfolioData();

  useEffect(() => {
    document.title = profile?.name
      ? `${profile.name} — ${t('Poet & Author', 'കവിയും എഴുത്തുകാരനും')}`
      : t('Poet & Author', 'കവിയും എഴുത്തുകാരനും');
  }, [profile?.name, t]);

  if (loading) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center">
        <p className="font-serif italic text-ivory/60 animate-pulse text-xl">
          {t(ui.loading.en, ui.loading.ml)}
        </p>
      </div>
    );
  }

  return (
    <div>
      <Navbar profile={profile} />
      <main>
        <Home profile={profile} />
        <About profile={profile} />
        <Books books={books} />
        <Recognition />
        <Gallery />
        <Contact />
      </main>
      <footer className="bg-ink-soft border-t border-ivory/10 py-8">
        <div className="page-gutter flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-ivory/55 text-sm">
            © {new Date().getFullYear()} {profile?.name || t('Pranav Payyanur', 'പ്രണവ് പയ്യന്നൂർ')}
          </p>
          <p className="font-sans text-[10px] font-bold uppercase tracking-widest2 text-bronze-light/70">
            {t('Poet · Author · Storyteller', 'കവി · എഴുത്തുകാരൻ · കഥാകാരൻ')}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  );
}
