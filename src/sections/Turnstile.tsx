import { ScanFace, Lock, RefreshCw, PlugZap, CheckCircle2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

import { useI18n } from '../i18n/I18nProvider';
import Rich from '../i18n/Rich';

// Um ícone por item de t.turnstile.points, na mesma ordem.
const ICONS = [ScanFace, Lock, RefreshCw, PlugZap];

export default function Turnstile() {
  const { t } = useI18n();
  return (
    <section id="catraca" className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[oklch(0.19_0.04_275/0.45)] to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionTitle
            center={false}
            eyebrow={t.turnstile.eyebrow}
            title={<Rich text={t.turnstile.title} />}
            lead={t.turnstile.lead}
          />

          <div className="mt-10 grid sm:grid-cols-2 gap-x-6 gap-y-7">
            {t.turnstile.points.map((p, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="flex gap-4">
                  <span className="icon-chip shrink-0">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-brand text-[16px] font-bold text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-3">{p.text}</p>
                  </div>
                </div>
              </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.1}>
          <FaceScanMock />
        </Reveal>
      </div>
    </section>
  );
}

function FaceScanMock() {
  const { t } = useI18n();
  const m = t.turnstile.mock;
  return (
    <div className="relative mx-auto max-w-[440px]">
      <div className="glow w-[120%] h-[120%] -left-[10%] -top-[10%]" />
      <div className="relative glass rounded-[28px] p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-4">{m.device}</span>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> {m.online}
          </span>
        </div>

        {/* Visor */}
        <div className="relative mt-5 aspect-[4/5] rounded-2xl overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#2a2350,#0f1020_70%)] border border-white/10">
          {/* Silhueta */}
          <svg viewBox="0 0 200 250" className="absolute inset-0 w-full h-full text-white/15" fill="currentColor" aria-hidden="true">
            <ellipse cx="100" cy="92" rx="44" ry="54" />
            <path d="M20 250c4-52 38-80 80-80s76 28 80 80z" />
          </svg>
          {/* Cantos de enquadramento */}
          {['top-[14%] left-[22%] border-t-2 border-l-2', 'top-[14%] right-[22%] border-t-2 border-r-2', 'top-[56%] left-[22%] border-b-2 border-l-2', 'top-[56%] right-[22%] border-b-2 border-r-2'].map(
            (c) => (
              <span key={c} className={`absolute w-7 h-7 border-accent-2 rounded-[4px] ${c}`} />
            ),
          )}
          <div className="scan-line" />

          <div className="absolute inset-x-4 bottom-4 rounded-xl bg-emerald-500/15 border border-emerald-400/30 backdrop-blur-md p-3 flex items-center gap-3">
            <CheckCircle2 size={22} className="text-emerald-400 shrink-0" />
            <div className="leading-tight">
              <div className="text-[14px] font-bold text-ink">{m.welcome}</div>
              <div className="text-[11.5px] text-ink-2">{m.status}</div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {['142', '139', '3'].map((v, i) => [v, m.stats[i]]).map(([v, l]) => (
            <div key={l} className="rounded-xl bg-white/[0.03] border border-white/[0.07] py-2.5">
              <div className="font-brand text-[17px] font-extrabold text-ink">{v}</div>
              <div className="text-[10.5px] text-ink-4">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
