import { useI18n } from '../i18n/I18nProvider';

export default function Modalities() {
  const { t } = useI18n();
  const row = [...t.modalities.items, ...t.modalities.items];
  return (
    <section aria-label={t.modalities.aria} className="relative py-10 border-y border-white/[0.06] bg-white/[0.015]">
      <p className="text-center eyebrow !text-ink-4 mb-6">{t.modalities.eyebrow}</p>
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track">
          {row.map((m, i) => (
            <span key={i} className="flex items-center gap-10 pr-10">
              <span className="display text-[30px] sm:text-[36px] text-ink/25 whitespace-nowrap">{m}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/50" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
