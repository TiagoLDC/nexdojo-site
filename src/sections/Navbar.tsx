import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Brand from '../components/Brand';
import { LOGIN_URL, SIGNUP_URL } from '../config';

const LINKS = [
  { href: '#funcionalidades', label: 'Funcionalidades' },
  { href: '#catraca', label: 'Catraca facial' },
  { href: '#portal', label: 'Portal do aluno' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#faq', label: 'Dúvidas' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-[oklch(0.15_0.018_260/0.82)] backdrop-blur-xl border-b border-white/[0.07]'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <a href="#topo" aria-label="NexDojo — início">
          <Brand />
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[14px] font-semibold text-ink-3 hover:text-ink transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a href={LOGIN_URL} className="text-[14px] font-semibold text-ink-2 hover:text-ink px-3 py-2 transition-colors">
            Entrar
          </a>
          <a href={SIGNUP_URL} className="btn-primary !py-2.5 !px-5 !text-[14px]">
            Testar grátis <ArrowRight size={16} />
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 -mr-2 text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden px-5 pb-6 pt-2 border-t border-white/[0.06]">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[16px] font-semibold text-ink-2 hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={LOGIN_URL} className="btn-ghost">Entrar</a>
            <a href={SIGNUP_URL} className="btn-primary">Testar grátis</a>
          </div>
        </div>
      )}
    </header>
  );
}
