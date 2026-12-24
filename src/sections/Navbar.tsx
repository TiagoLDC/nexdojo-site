import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Brand from '../components/Brand';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { LOGIN_URL, SIGNUP_URL, NEW_TAB } from '../config';
import { useI18n } from '../i18n/I18nProvider';
import type { Messages } from '../i18n/locales/pt-BR';

// id da seção na página -> chave do texto em t.nav.links
const LINKS: { id: string; key: keyof Messages['nav']['links'] }[] = [
  { id: 'por-dentro', key: 'porDentro' },
  { id: 'funcionalidades', key: 'funcionalidades' },
  { id: 'catraca', key: 'catraca' },
  { id: 'portal', key: 'portal' },
  { id: 'como-funciona', key: 'comoFunciona' },
  { id: 'faq', key: 'faq' },
];

/**
 * Seção visível no momento: a última cuja borda de cima já passou da linha de
 * referência (40% da altura da tela). Acima da primeira seção do menu (abertura)
 * nenhum item fica ativo.
 */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  // Depois de um clique, a rolagem suave passa pelas seções do meio; durante esse
  // tempo o item clicado fica fixo, senão o destaque pula de item em item.
  const lockUntil = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      if (Date.now() < lockUntil.current) return;
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const { id } of LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // No fim da página a última seção pode não alcançar a linha: força a última.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = LINKS[LINKS.length - 1].id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [enabled]);

  const pin = useCallback((id: string) => {
    lockUntil.current = Date.now() + 1000;
    setActive(id);
  }, []);

  return [active, pin] as const;
}

/**
 * @param home true na página inicial (links rolam até a seção e o item ativo é
 * destacado); false nas outras páginas (links voltam para a inicial).
 */
export default function Navbar({ home = true }: { home?: boolean }) {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, pin] = useActiveSection(home);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const href = (id: string) => (home ? `#${id}` : `/#${id}`);
  const go = (id: string) => {
    if (home) pin(id); // destaca na hora, sem esperar a rolagem terminar
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open || !home
          ? 'bg-[oklch(0.15_0.018_260/0.82)] backdrop-blur-xl border-b border-white/[0.07]'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <a href={home ? '#topo' : '/'} aria-label={t.nav.homeAria}>
          <Brand />
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={href(l.id)}
                  onClick={() => go(l.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative block px-4 py-2 rounded-lg text-[14px] font-semibold transition-colors ${
                    isActive ? 'text-ink bg-white/[0.06]' : 'text-ink-3 hover:text-ink'
                  }`}
                >
                  {t.nav.links[l.key]}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute left-3 right-3 -bottom-[13px] h-[2px] rounded-full bg-gradient-to-r from-[#A99BFF] to-[#6E5BFF] shadow-[0_0_12px_rgba(110,91,255,.8)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-2">
          <LanguageSwitcher />
          <a href={LOGIN_URL} className="text-[14px] font-semibold text-ink-2 hover:text-ink px-3 py-2 transition-colors">
            {t.nav.login}
          </a>
          <a href={SIGNUP_URL} {...NEW_TAB} className="btn-primary !py-2.5 !px-5 !text-[14px]">
            {t.nav.trial} <ArrowRight size={16} />
          </a>
        </div>

        {/* Celular/tablet: o botão principal fica na barra, não só dentro do menu */}
        <div className="lg:hidden flex items-center gap-2">
          <a
            href={SIGNUP_URL}
            {...NEW_TAB}
            className="btn-primary !py-2 !px-3.5 !text-[13px] !rounded-[10px] max-[359px]:hidden"
          >
            {t.nav.trial}
          </a>
          <button
            type="button"
            className="p-2 -mr-2 text-ink"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden px-5 pb-6 pt-2 border-t border-white/[0.06] max-h-[calc(100dvh-72px)] overflow-y-auto">
          <ul className="flex flex-col gap-1">
            {LINKS.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={href(l.id)}
                    onClick={() => go(l.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[16px] font-semibold transition-colors ${
                      isActive ? 'text-ink bg-accent/15' : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    <span
                      className={`w-1 h-5 rounded-full transition-colors ${
                        isActive ? 'bg-gradient-to-b from-[#A99BFF] to-[#6E5BFF]' : 'bg-transparent'
                      }`}
                    />
                    {t.nav.links[l.key]}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={LOGIN_URL} className="btn-ghost">{t.nav.login}</a>
            <a href={SIGNUP_URL} {...NEW_TAB} className="btn-primary">{t.nav.trial}</a>
          </div>
          <LanguageSwitcher variant="inline" className="mt-5 flex-wrap" />
        </div>
      )}
    </header>
  );
}
