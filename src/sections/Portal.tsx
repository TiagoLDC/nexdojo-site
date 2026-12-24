import { CalendarCheck, CreditCard, FileText, Link2, Smartphone, Award, Bell } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

import { useI18n } from '../i18n/I18nProvider';
import Rich from '../i18n/Rich';

// Um ícone por item de t.portal.items, na mesma ordem.
const ICONS = [Link2, CalendarCheck, Award, CreditCard, FileText, Bell];

export default function Portal() {
  const { t } = useI18n();
  return (
    <section id="portal" className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-[1fr_1.1fr] gap-16 items-center">
        <Reveal className="order-2 lg:order-1">
          <PhoneMock />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionTitle
            center={false}
            eyebrow={t.portal.eyebrow}
            title={<Rich text={t.portal.title} />}
            lead={t.portal.lead}
          />

          <ul className="mt-10 grid sm:grid-cols-2 gap-4">
            {t.portal.items.map((text, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
              <Reveal key={text} delay={i * 0.05}>
                <li className="flex items-start gap-3 text-[15px] text-ink-2 leading-snug">
                  <span className="grid place-items-center w-8 h-8 rounded-lg bg-accent/15 text-accent-2 shrink-0">
                    <Icon size={16} />
                  </span>
                  <span className="pt-1">{text}</span>
                </li>
              </Reveal>
              );
            })}
          </ul>

          <p className="mt-8 flex items-center gap-2 text-[13.5px] text-ink-4">
            <Smartphone size={15} /> {t.portal.note}
          </p>
        </div>
      </div>
    </section>
  );
}

// Tela real do portal do aluno (aluna fictícia da academia de demo — ver capture/).
function PhoneMock() {
  const { t } = useI18n();
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      <div className="glow w-[160%] h-[120%] -left-[30%] -top-[10%]" />
      <div className="relative rounded-[44px] p-[10px] bg-gradient-to-b from-white/20 to-white/5 shadow-[0_50px_100px_-20px_rgba(40,20,140,.6)]">
        <div className="relative rounded-[36px] overflow-hidden bg-[oklch(0.15_0.018_260)] border border-white/10">
          <img
            src="/media/aluno-inicio.webp"
            alt={t.portal.phoneAlt}
            width={640}
            height={1385}
            loading="lazy"
            className="block w-full"
          />
        </div>
      </div>
    </div>
  );
}
