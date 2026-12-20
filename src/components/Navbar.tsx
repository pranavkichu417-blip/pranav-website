import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ui, useLanguage } from '@/i18n/LanguageContext';
import LanguageToggle from '@/components/LanguageToggle';
import type { Profile } from '@/lib/supabase';

const links = [
  { href: '#home', key: 'navHome' },
  { href: '#about', key: 'navAbout' },
  { href: '#books', key: 'navBooks' },
  { href: '#recognition', key: 'navAwards' },
  { href: '#gallery', key: 'navGallery' },
  { href: '#contact', key: 'navContact' },
] as const;

export default function Navbar({ profile }: { profile: Profile | null }) {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-3 transition-all duration-500"
    >
      <nav className={`max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 h-16 rounded-2xl transition-all duration-500 ${
        scrolled || open
          ? 'bg-ink/95 backdrop-blur-xl shadow-soft border border-ivory/10'
          : 'bg-ink/35 backdrop-blur-md border border-ivory/10'
      }`}>
        <a href="#home" className="font-serif text-xl font-semibold tracking-tight text-ivory">
          {profile?.name || t('Pranav Payyanur', 'പ്രണവ് പയ്യന്നൂർ')}
        </a>

        <div className="hidden lg:flex items-center gap-1 rounded-full bg-ivory/5 p-1">
          {links.map(({ href, key }) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-3 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory/75 hover:bg-ivory/10 hover:text-ivory transition-colors"
            >
              {t(ui[key].en, ui[key].ml)}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <LanguageToggle dark />
        </div>

        <button
          className="lg:hidden text-ivory p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden mt-2 mx-auto max-w-6xl rounded-2xl bg-ink/95 backdrop-blur-xl border border-ivory/10 p-3 shadow-soft flex flex-col gap-1">
          {links.map(({ href, key }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-ivory/85 hover:bg-ivory/10 hover:text-ivory font-sans text-sm uppercase tracking-[0.12em]"
            >
              {t(ui[key].en, ui[key].ml)}
            </a>
          ))}
          <div className="pt-3">
            <LanguageToggle dark />
          </div>
        </div>
      )}
    </header>
  );
}
