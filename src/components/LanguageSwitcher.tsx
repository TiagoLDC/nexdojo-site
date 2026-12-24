import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';

/**
 * Seletor de idioma.
 *  - "menu": botão compacto com lista suspensa (barra do topo no computador).
 *  - "inline": botões lado a lado (menu do celular e rodapé).
 */
export default function LanguageSwitcher({ variant = 'menu', className = '' }: { variant?: 'menu' | 'inline'; className?: string }) {
  const { lang, setLang, languages, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (variant === 'inline') {
    return (
      <div role="group" aria-label={t.language.choose} className={`flex items-center gap-2 ${className}`}>
        <Globe size={16} className="text-ink-4 shrink-0" aria-hidden="true" />
        {languages.map((l) => {
          const on = l.code === lang;
          return (
            <button
              key={l.code}
              type="button"
              lang={l.code}
              onClick={() => setLang(l.code)}
              aria-pressed={on}
              className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors border ${
                on
                  ? 'border-accent-2/40 bg-accent/15 text-ink'
                  : 'border-white/10 text-ink-3 hover:text-ink hover:border-white/20'
              }`}
            >
              {l.label}
            </button>
          );
        })}
      </div>
    );
  }

  const current = languages.find((l) => l.code === lang) ?? languages[0];

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.language.label}: ${current.label}`}
        title={t.language.choose}
        className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[13px] font-semibold text-ink-2 hover:text-ink hover:bg-white/[0.05] transition-colors"
      >
        <Globe size={16} />
        {current.short}
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t.language.choose}
          className="absolute right-0 top-full mt-2 min-w-[170px] rounded-xl border border-white/10 bg-[oklch(0.17_0.022_265/0.97)] backdrop-blur-xl p-1.5 shadow-[0_20px_50px_rgba(0,0,0,.5)] z-[60]"
        >
          {languages.map((l) => {
            const on = l.code === lang;
            return (
              <li key={l.code} role="option" aria-selected={on}>
                <button
                  type="button"
                  lang={l.code}
                  onClick={() => {
                    setLang(l.code);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[14px] font-semibold transition-colors ${
                    on ? 'text-ink bg-accent/15' : 'text-ink-3 hover:text-ink hover:bg-white/[0.05]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] text-ink-4 w-5">{l.short}</span>
                    {l.label}
                  </span>
                  {on && <Check size={15} className="text-accent-2" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
