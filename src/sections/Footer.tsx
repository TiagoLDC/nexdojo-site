import Brand from '../components/Brand';
import { CONTACT_EMAIL, LOGIN_URL, PRIVACY_URL, SIGNUP_URL, whatsappUrl } from '../config';

export default function Footer() {
  const wa = whatsappUrl();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Brand />
            <p className="mt-5 text-[14px] leading-relaxed text-ink-3 max-w-[36ch]">
              Sistema de gestão para academias de Jiu-Jitsu e artes marciais. Feito por quem vive o tatame.
            </p>
          </div>

          <FooterCol
            title="Produto"
            links={[
              ['Por dentro do sistema', '/#por-dentro'],
              ['Funcionalidades', '/#funcionalidades'],
              ['Catraca facial', '/#catraca'],
              ['Portal do aluno', '/#portal'],
              ['Sugira melhorias', '/#evolucao'],
              ['Como funciona', '/#como-funciona'],
            ]}
          />
          <FooterCol
            title="Acesso"
            links={[
              ['Criar academia', SIGNUP_URL],
              ['Entrar no sistema', LOGIN_URL],
              ['Dúvidas frequentes', '/#faq'],
              ['Política de Privacidade', PRIVACY_URL],
            ]}
          />
          <FooterCol
            className="col-span-2 md:col-span-1"
            title="Contato"
            links={[
              [CONTACT_EMAIL, `mailto:${CONTACT_EMAIL}`],
              ...(wa ? ([['WhatsApp', wa]] as [string, string][]) : []),
            ]}
          />
        </div>

        <div className="divider mt-14 mb-7" />
        <div className="flex flex-col sm:flex-row justify-between gap-3 text-[13px] text-ink-4">
          <span>
            © {year} NexDojo. Todos os direitos reservados. ·{' '}
            <a href={PRIVACY_URL} className="hover:text-ink transition-colors">Política de Privacidade</a>
          </span>
          <span className="font-mono tracking-[0.14em] uppercase text-[11px]">Menos planilha · Mais tatame</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className }: { title: string; links: [string, string][]; className?: string }) {
  return (
    <div className={className}>
      <h4 className="eyebrow !text-ink-4">{title}</h4>
      <ul className="mt-5 space-y-3">
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="text-[14px] text-ink-3 hover:text-ink transition-colors"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
