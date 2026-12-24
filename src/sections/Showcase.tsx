import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarCheck, Maximize2, UserRound, Wallet, X } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

import { useI18n } from '../i18n/I18nProvider';
import Rich, { fmt } from '../i18n/Rich';

// Mídia gerada por capture/ (academia fictícia "Academia Tatame Nex", dados inventados).
// Os títulos vêm de t.showcase (clips, shots, mobile), na mesma ordem destas listas.
const CLIPS = [
  { id: 'chamada', icon: CalendarCheck },
  { id: 'ficha', icon: UserRound },
  { id: 'mensalidades', icon: Wallet },
];

const SHOTS = ['desk-dashboard', 'desk-relatorios', 'desk-alunos', 'desk-chamada'];

const MOBILE = ['mob-dashboard', 'mob-chamada', 'mob-alunos'];

const media = (name: string) => `/media/${name}`;

export default function Showcase() {
  const { t } = useI18n();
  const [active, setActive] = useState(CLIPS[0].id);
  const [zoom, setZoom] = useState<{ src: string; title: string } | null>(null);

  return (
    <section id="por-dentro" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="glow w-[60vh] h-[60vh] left-1/2 -translate-x-1/2 top-[15%]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow={t.showcase.eyebrow}
          title={<Rich text={t.showcase.title} />}
          lead={t.showcase.lead}
        />

        {/* Clipes */}
        <div className="mt-10 sm:mt-16 grid lg:grid-cols-[minmax(0,340px)_1fr] gap-5 lg:gap-8 items-start">
          <div className="flex lg:flex-col gap-2.5 overflow-x-auto no-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0 snap-x">
            {CLIPS.map((c, i) => {
              const on = c.id === active;
              const txt = t.showcase.clips[i];
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActive(c.id)}
                  aria-pressed={on}
                  className={`snap-start shrink-0 w-[78%] sm:w-[46%] lg:w-full text-left rounded-2xl border p-4 sm:p-5 transition-colors ${
                    on
                      ? 'border-accent-2/40 bg-accent/[0.12]'
                      : 'border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`icon-chip !w-10 !h-10 shrink-0 ${on ? '' : 'opacity-70'}`}>
                      <c.icon size={18} />
                    </span>
                    <span className={`font-brand text-[16px] font-bold ${on ? 'text-ink' : 'text-ink-2'}`}>{txt.title}</span>
                  </span>
                  <span className="mt-2.5 block text-[13.5px] leading-relaxed text-ink-3">{txt.text}</span>
                </button>
              );
            })}
          </div>

          <Reveal>
            <BrowserFrame>
              <ClipPlayer key={active} name={active} />
            </BrowserFrame>
          </Reveal>
        </div>

        {/* Prints */}
        <div className="mt-14 sm:mt-20">
          <p className="eyebrow !text-ink-4 mb-5">{t.showcase.moreShots}</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {SHOTS.map((src, i) => {
              const s = { src, title: t.showcase.shots[i] };
              return (
              <Reveal key={s.src} delay={i * 0.06}>
                <button
                  type="button"
                  onClick={() => setZoom(s)}
                  className="group w-full text-left"
                  aria-label={fmt(t.showcase.zoom, { title: s.title })}
                >
                  <span className="relative block overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
                    <img
                      src={media(`${s.src}.webp`)}
                      alt={fmt(t.showcase.shotAlt, { title: s.title })}
                      loading="lazy"
                      width={1600}
                      height={1000}
                      className="block w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 grid place-items-center bg-black/0 group-hover:bg-black/35 transition-colors">
                      <Maximize2 size={22} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </span>
                  <span className="mt-2.5 block text-[13.5px] font-semibold text-ink-2">{s.title}</span>
                </button>
              </Reveal>
              );
            })}
          </div>
        </div>

        {/* Celular */}
        <div className="mt-14 sm:mt-20 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-12 items-center">
          <Reveal>
            <p className="eyebrow mb-3">{t.showcase.mobileEyebrow}</p>
            <h3 className="display text-[32px] sm:text-[44px] text-ink">
              <Rich text={t.showcase.mobileTitle} />
            </h3>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-3 max-w-[46ch]">{t.showcase.mobileText}</p>
          </Reveal>
          <div className="flex gap-3 sm:gap-5 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 snap-x">
            {MOBILE.map((src, i) => {
              const m = { src, title: t.showcase.mobile[i] };
              return (
              <Reveal key={m.src} delay={i * 0.08} className="snap-center shrink-0 w-[62%] sm:w-auto sm:flex-1">
                <button type="button" onClick={() => setZoom(m)} className="block w-full" aria-label={fmt(t.showcase.zoom, { title: m.title })}>
                  <span className="block rounded-[28px] p-[6px] bg-gradient-to-b from-white/20 to-white/5 shadow-[0_30px_60px_-20px_rgba(40,20,140,.6)]">
                    <img
                      src={media(`${m.src}.webp`)}
                      alt={fmt(t.showcase.mobileAlt, { title: m.title })}
                      loading="lazy"
                      width={640}
                      height={1385}
                      className="block w-full rounded-[22px]"
                    />
                  </span>
                </button>
              </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {zoom && <Lightbox src={media(`${zoom.src}.webp`)} title={zoom.title} onClose={() => setZoom(null)} />}
      </AnimatePresence>
    </section>
  );
}

function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl sm:rounded-[20px] overflow-hidden border border-white/10 bg-[oklch(0.17_0.02_265)] shadow-[0_40px_100px_-30px_rgba(40,20,140,.7)]">
      <div className="flex items-center gap-3 px-3 sm:px-4 h-9 sm:h-10 border-b border-white/[0.07]">
        <span className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        </span>
        <span className="flex-1 max-w-[340px] mx-auto truncate rounded-md bg-white/[0.05] px-3 py-1 text-center font-mono text-[10.5px] sm:text-[11px] text-ink-4">
          sistema.nexdojo.com.br
        </span>
        <span className="w-[42px]" />
      </div>
      {children}
    </div>
  );
}

/** Toca só quando está na tela (economiza dados no celular) e em loop, sem som. */
function ClipPlayer({ name }: { name: string }) {
  const { t } = useI18n();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="block w-full aspect-[16/10] bg-black/40"
      src={media(`${name}.mp4`)}
      poster={media(`${name}.webp`)}
      muted
      loop
      playsInline
      preload="none"
      aria-label={t.showcase.videoAria}
    />
  );
}

function Lightbox({ src, title, onClose }: { src: string; title: string; onClose: () => void }) {
  const { t } = useI18n();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[70] grid place-items-center bg-black/85 backdrop-blur-sm p-3 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t.showcase.close}
        className="absolute top-4 right-4 grid place-items-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20"
      >
        <X size={22} />
      </button>
      <motion.img
        src={src}
        alt={title}
        className="max-h-[88vh] max-w-full rounded-xl border border-white/10 shadow-2xl"
        initial={{ scale: 0.96 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
      />
      <p className="absolute bottom-4 inset-x-0 text-center text-[14px] font-semibold text-ink-2">{title}</p>
    </motion.div>
  );
}
