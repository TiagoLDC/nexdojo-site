import Brand from '../components/Brand';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { CONTACT_EMAIL, LOGIN_URL, PRIVACY_URL, SIGNUP_URL, whatsappUrl } from '../config';
import { useI18n } from '../i18n/I18nProvider';

export default function Footer() {
  const { t } = useI18n();
  const f = t.footer;
  const wa = whatsappUrl(t.whatsapp.message);
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Brand />
            <p className="mt-5 text-[14px] leading-relaxed text-ink-3 max-w-[36ch]">{f.tagline}</p>
            <LanguageSwitcher variant="inline" className="mt-6 flex-wrap" />
          </div>

          <FooterCol
            title={f.product}
            links={[
              [f.links.porDentro, '/#por-dentro'],
              [f.links.funcionalidades, '/#funcionalidades'],
              [f.links.catraca, '/#catraca'],
              [f.links.portal, '/#portal'],
              [f.links.evolucao, '/#evolucao'],
              [f.links.comoFunciona, '/#como-funciona'],
            ]}
          />
          <FooterCol
            title={f.access}
            links={[
              [f.links.signup, SIGNUP_URL],
              [f.links.login, LOGIN_URL],
              [f.links.faq, '/#faq'],
              [f.links.privacy, PRIVACY_URL],
            ]}
          />
          <FooterCol
            className="col-span-2 md:col-span-1"
            title={f.contact}
            links={[
              [CONTACT_EMAIL, `mailto:${CONTACT_EMAIL}`],
              ...(wa ? ([['WhatsApp', wa]] as [string, string][]) : []),
            ]}
          />
        </div>

        <div className="divider mt-14 mb-7" />
        <div className="flex flex-col sm:flex-row justify-between gap-3 text-[13px] text-ink-4">
          <span>
            © {year} NexDojo. {f.rights} ·{' '}
            <a href={PRIVACY_URL} className="hover:text-ink transition-colors">{f.links.privacy}</a>
          </span>
          <span className="font-mono tracking-[0.14em] uppercase text-[11px]">{f.slogan}</span>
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
