import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';
import { SIGNUP_URL, NEW_TAB } from '../config';

import { useI18n } from '../i18n/I18nProvider';
import Rich from '../i18n/Rich';

export default function HowItWorks() {
  const { t } = useI18n();
  return (
    <section id="como-funciona" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow={t.how.eyebrow}
          title={<Rich text={t.how.title} />}
        />

        <div className="mt-10 sm:mt-16 grid md:grid-cols-3 gap-5 relative">
          <div className="hidden md:block absolute top-[46px] left-[16%] right-[16%] divider" />
          {t.how.steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="relative text-center px-4">
                <span className="relative z-10 mx-auto grid place-items-center w-[92px] h-[92px] rounded-full glass">
                  <span className="display text-[40px] accent-text">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <h3 className="mt-6 font-brand text-[20px] font-bold text-ink">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-3 max-w-[34ch] mx-auto">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <a href={SIGNUP_URL} {...NEW_TAB} className="btn-primary !py-4 !px-7 !text-[16px]">
            {t.how.cta} <ArrowRight size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
