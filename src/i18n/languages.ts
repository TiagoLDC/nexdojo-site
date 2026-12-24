import type { Messages } from './locales/pt-BR';
import ptBR from './locales/pt-BR';
import en from './locales/en';
import es from './locales/es';

/**
 * Idiomas do site. Para incluir um novo:
 *   1. copie locales/en.ts para locales/<código>.ts e traduza os textos
 *      (o TypeScript acusa qualquer chave que faltar);
 *   2. importe o arquivo aqui e acrescente uma linha na lista abaixo;
 *   3. se quiser, mapeie fusos horários do país em TIMEZONE_HINTS (detect.ts)
 *      e acrescente o <link rel="alternate" hreflang> no index.html.
 *
 * code: código BCP 47 (vai no <html lang> e no ?lang= da URL).
 */
export const LANGUAGES = [
  { code: 'pt-BR', label: 'Português', short: 'PT', messages: ptBR },
  { code: 'en', label: 'English', short: 'EN', messages: en },
  { code: 'es', label: 'Español', short: 'ES', messages: es },
] as const satisfies readonly { code: string; label: string; short: string; messages: Messages }[];

export type LangCode = (typeof LANGUAGES)[number]['code'];

/** Idioma original do site; usado quando nada mais indica o idioma do visitante. */
export const DEFAULT_LANG: LangCode = 'pt-BR';

export const getLanguage = (code: LangCode) => LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];

/** Aceita variações ("pt", "PT-br", "en-US") e devolve o idioma suportado correspondente. */
export function matchLanguage(tag: string | null | undefined): LangCode | null {
  if (!tag) return null;
  const t = tag.trim().toLowerCase();
  const exact = LANGUAGES.find((l) => l.code.toLowerCase() === t);
  if (exact) return exact.code;
  const base = t.split('-')[0];
  const byBase = LANGUAGES.find((l) => l.code.toLowerCase().split('-')[0] === base);
  return byBase ? byBase.code : null;
}
