import {
  Users,
  QrCode,
  Award,
  Wallet,
  CalendarDays,
  Megaphone,
  MessageSquare,
  Shirt,
  BarChart3,
  ShieldCheck,
  Baby,
  BellRing,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

import { useI18n } from '../i18n/I18nProvider';
import Rich from '../i18n/Rich';

// Um ícone por item de t.features.items, na mesma ordem.
const ICONS = [Users, QrCode, Award, Wallet, CalendarDays, Megaphone, MessageSquare, Shirt, BarChart3, ShieldCheck, Baby, BellRing];

export default function Features() {
  const { t } = useI18n();
  return (
    <section id="funcionalidades" className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="glow w-[50vh] h-[50vh] -left-[15%] top-[20%]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow={t.features.eyebrow}
          title={<Rich text={t.features.title} />}
          lead={t.features.lead}
        />

        <div className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {t.features.items.map((f, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
            <Reveal key={f.title} delay={(i % 4) * 0.06}>
              <div className="card h-full p-5 sm:p-6 flex gap-4 sm:block">
                <span className="icon-chip shrink-0">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="sm:mt-5 font-brand text-[17px] font-bold text-ink">{f.title}</h3>
                  <p className="mt-1.5 sm:mt-2 text-[14px] sm:text-[14.5px] leading-relaxed text-ink-3">{f.text}</p>
                </div>
              </div>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
