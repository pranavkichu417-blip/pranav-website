import {
  createContext,
  useContext,
} from 'react';

export type Lang = 'en' | 'ml';

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (en: string, ml: string) => string;
}

export const languageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(languageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export const ui = {
  navHome: { en: 'Home', ml: 'പൂമുഖം' },
  navAbout: { en: 'About', ml: 'പരിചയം' },
  navBooks: { en: 'Books', ml: 'പുസ്തകങ്ങൾ' },
  navAwards: { en: 'Recognition', ml: 'ബഹുമതികൾ' },
  navGallery: { en: 'Gallery', ml: 'ഗാലറി' },
  navContact: { en: 'Contact', ml: 'ബന്ധപ്പെടാൻ' },
  scrollHint: { en: 'Scroll to begin', ml: 'തുടങ്ങാൻ സ്ക്രോൾ ചെയ്യുക' },
  close: { en: 'Close', ml: 'അടയ്ക്കുക' },
  publisherLabel: { en: 'Published by', ml: 'പ്രസിദ്ധീകരിച്ചത്' },
  buyLabel: { en: 'Get the book', ml: 'പുസ്തകം സ്വന്തമാക്കുക' },
  formName: { en: 'Your name', ml: 'നിങ്ങളുടെ പേര്' },
  formEmail: { en: 'Your email', ml: 'നിങ്ങളുടെ ഇമെയിൽ' },
  formMessage: { en: 'Message', ml: 'സന്ദേശം' },
  formSend: { en: 'Send message', ml: 'സന്ദേശം അയക്കുക' },
  formSending: { en: 'Sending...', ml: 'അയക്കുന്നു...' },
  formSuccess: { en: 'Thank you! Your message has been sent.', ml: 'നന്ദി! നിങ്ങളുടെ സന്ദേശം അയച്ചു.' },
  formError: { en: 'Something went wrong. Please try again.', ml: 'എന്തോ തെറ്റായി. ദയവായി വീണ്ടും ശ്രമിക്കുക.' },
  formRequired: { en: 'Please fill in all fields.', ml: 'ദയവായി എല്ലാ വരികളും നിറയ്ക്കുക.' },
  connectTitle: { en: 'Connect', ml: 'ബന്ധപ്പെടാൻ' },
  connectInvitation: {
    en: 'For literary events, interviews, readings, and acting opportunities — a word is always welcome.',
    ml: 'സാഹിത്യ പരിപാടികൾ, അഭിമുഖങ്ങൾ, വായനശാലകൾ, അഭിനയ അവസരങ്ങൾ എന്നിവയ്ക്ക് — ഒരു വാക്ക് എപ്പോഴും സ്വീകരിക്കുന്നു.',
  },
  loading: { en: 'Loading...', ml: 'ലോഡ് ചെയ്യുന്നു...' },
} as const;
