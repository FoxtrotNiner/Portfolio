'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  translations,
  metadataByLanguage,
  type Language,
} from './translations';

type LanguageContextValue = {
  language: Language;
  t: typeof translations.en;
  choose: () => void;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('Missing LanguageProvider');
  return value;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const dialog = useRef<HTMLDialogElement>(null);
  function choose() {
    dialog.current?.showModal();
  }
  useEffect(() => {
    choose();
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    const meta = metadataByLanguage[language];
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description);
  }, [language]);

  function select(next: Language) {
    setLanguage(next);
    dialog.current?.close();
  }

  return (
    <LanguageContext.Provider
      value={{ language, t: translations[language], choose }}
    >
      {children}
      <dialog
        ref={dialog}
        className='language-dialog'
        aria-labelledby='language-heading'
      >
        <svg
          width='44'
          height='44'
          viewBox='0 0 44 44'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.6'
          aria-hidden='true'
        >
          <path d='M2 34L15 13L22 24L29 10L42 34ZM10 21L15 23L18 18M24 20L29 22L34 19' />
          <path
            fill='currentColor'
            stroke='none'
            d='M21 1L22.5 6L27 7L22.5 8L21 13L19.5 8L15 7L19.5 6Z'
          />
        </svg>
        <h2 id='language-heading'>
          <span lang='en'>Choose your language</span>
          <span lang='es'>Elige tu idioma</span>
        </h2>
        <div className='language-options'>
          <button lang='en' type='button' onClick={() => select('en')}>
            English
          </button>
          <button lang='es' type='button' onClick={() => select('es')}>
            Español
          </button>
        </div>
      </dialog>
    </LanguageContext.Provider>
  );
}
