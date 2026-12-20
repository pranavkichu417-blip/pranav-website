import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle, Mail, Send } from 'lucide-react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ui, useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/lib/supabase';

const CONTACT_EMAIL = 'pranavkichu417@gmail.com';

const SOCIALS = [
  { url: 'https://www.facebook.com/pranav.mavila.39/', icon: Facebook, label: 'Facebook' },
  { url: 'https://www.instagram.com/p/C_8hbAoTEke/', icon: Instagram, label: 'Instagram' },
  { url: 'https://www.youtube.com/@Pranavpayyannur', icon: Youtube, label: 'YouTube' },
] as const;

export default function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'invalid'>('idle');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('invalid');
      return;
    }
    setStatus('sending');
    const { error } = await supabase
      .from('messages')
      .insert({ name: name.trim(), email: email.trim(), message: message.trim() });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('sent');
    setName('');
    setEmail('');
    setMessage('');
  }

  const inputClass =
    'w-full rounded-xl border border-ivory/10 bg-ivory/10 px-4 py-3.5 text-ivory placeholder:text-ivory/45 focus:border-bronze-light focus:bg-ivory/15 focus:outline-none transition-colors font-sans';

  return (
    <section id="contact" className="hero-mesh relative overflow-hidden py-24 sm:py-32 text-ivory">
      <div className="page-gutter relative">
        <SectionHeading
          dark
          eyebrow={t('Write Back', 'മറുവാക്ക്')}
          titleEn={ui.connectTitle.en}
          titleMl={ui.connectTitle.ml}
          subtitleEn={ui.connectInvitation.en}
          subtitleMl={ui.connectInvitation.ml}
        />

        <div className="grid md:grid-cols-5 gap-6 lg:gap-8 items-stretch">
          <Reveal className="md:col-span-2 h-full rounded-[2rem] bg-turmeric p-7 sm:p-8 text-ink shadow-coral">
            <p className="mb-8 font-serif text-3xl font-semibold leading-tight">
              {t('Let’s start a conversation.', 'നമുക്ക് ഒരു സംഭാഷണം തുടങ്ങാം.')}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-3 text-ink/80 hover:text-ink transition-colors"
            >
              <span className="w-11 h-11 rounded-xl bg-ink flex items-center justify-center shadow-sm">
                <Mail className="w-4 h-4 text-turmeric" />
              </span>
              <span className="font-sans text-sm font-semibold break-all">{CONTACT_EMAIL}</span>
            </a>
            <div className="flex items-center gap-3 pt-7">
              {SOCIALS.map(({ url, icon: Icon, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-11 h-11 rounded-xl bg-ink/90 flex items-center justify-center text-ivory hover:-translate-y-1 hover:bg-ink transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="md:col-span-3 h-full">
            <form onSubmit={handleSubmit} className="h-full space-y-5 rounded-[2rem] border border-ivory/10 bg-ivory/[0.07] p-6 sm:p-8 backdrop-blur-sm" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  className={inputClass}
                  placeholder={t(ui.formName.en, ui.formName.ml)}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  dir="auto"
                />
                <input
                  className={inputClass}
                  type="email"
                  placeholder={t(ui.formEmail.en, ui.formEmail.ml)}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  dir="auto"
                />
              </div>
              <textarea
                className={`${inputClass} min-h-32 resize-y`}
                placeholder={t(ui.formMessage.en, ui.formMessage.ml)}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                dir="auto"
              />
              {status === 'invalid' && (
                <p className="flex items-center gap-2 text-sm text-bronze-light">
                  <AlertCircle className="w-4 h-4" />
                  {t(ui.formRequired.en, ui.formRequired.ml)}
                </p>
              )}
              {status === 'sent' && (
                <p className="flex items-center gap-2 text-sm text-bronze-light">
                  <CheckCircle className="w-4 h-4" />
                  {t(ui.formSuccess.en, ui.formSuccess.ml)}
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center gap-2 text-sm text-red-300">
                  <AlertCircle className="w-4 h-4" />
                  {t(ui.formError.en, ui.formError.ml)}
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-3 rounded-full bg-bronze px-8 py-3.5 text-white shadow-coral hover:-translate-y-0.5 hover:bg-bronze-dark disabled:opacity-60 font-sans text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300"
              >
                {status === 'sending'
                  ? t(ui.formSending.en, ui.formSending.ml)
                  : t(ui.formSend.en, ui.formSend.ml)}
                {status !== 'sending' && <Send className="w-4 h-4" />}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
