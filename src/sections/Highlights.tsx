import Reveal from '../components/Reveal';

import { useI18n } from '../i18n/I18nProvider';

export default function Highlights() {
  const { t } = useI18n();
  return (
    <section className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-[28px] grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08] overflow-hidden">
          {t.highlights.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="p-5 sm:p-9 h-full bg-[oklch(0.165_0.022_265)]">
              <div className="display text-[42px] sm:text-[64px] accent-text">{s.value}</div>
              <p className="mt-2 text-[14px] leading-snug text-ink-3">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
