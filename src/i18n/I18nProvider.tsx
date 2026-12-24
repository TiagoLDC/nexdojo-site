import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getLanguage, LANGUAGES, type LangCode } from './languages';
import { detectLanguage, saveLanguage } from './detect';
import type { Messages } from './locales/pt-BR';

type I18n = {
  /** Idioma atual (código BCP 47). */
  lang: LangCode;
  /** Textos do idioma atual. */
  t: Messages;
  /** Troca o idioma e guarda a escolha no navegador. */
  setLang: (code: LangCode) => void;
  languages: typeof LANGUAGES;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(detectLanguage);

  const setLang = useCallback((code: LangCode) => {
    saveLanguage(code);
    setLangState(code);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<I18n>(
    () => ({ lang, t: getLanguage(lang).messages, setLang, languages: LANGUAGES }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n precisa estar dentro de <I18nProvider>');
  return ctx;
}

/** Título da aba e descrição da página no idioma atual. */
export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
