import { ScanFace, Lock, RefreshCw, PlugZap, CheckCircle2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

const POINTS = [
  {
    icon: ScanFace,
    title: 'Entrada pelo rosto',
    text: 'O aluno olha para a catraca e entra. Sem cartão, sem senha, sem fila na recepção.',
  },
  {
    icon: Lock,
    title: 'Inadimplente não passa',
    text: 'Mensalidade vencida além do prazo que você definir? A catraca bloqueia sozinha.',
  },
  {
    icon: RefreshCw,
    title: 'Pagou, liberou',
    text: 'Registrou o pagamento, o acesso volta na hora. Ninguém precisa lembrar de desbloquear.',
  },
  {
    icon: PlugZap,
    title: 'Integra com o que você já tem',
    text: 'Compatível com catracas de reconhecimento facial e integração com o Secullum Academia.',
  },
];

export default function Turnstile() {
  return (
    <section id="catraca" className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[oklch(0.19_0.04_275/0.45)] to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionTitle
            center={false}
            eyebrow="Destaque · Controle de acesso"
            title={
              <>
                A catraca que
                {' '}
              <br className="hidden sm:inline" />
                <span className="accent-text">cobra por você.</span>
              </>
            }
            lead="O NexDojo conversa com a catraca de reconhecimento facial da academia. Quem está em dia entra; quem atrasou além do limite fica do lado de fora até acertar. Sem constrangimento na recepção."
          />

          <div className="mt-10 grid sm:grid-cols-2 gap-x-6 gap-y-7">
            {POINTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="flex gap-4">
                  <span className="icon-chip shrink-0">
                    <p.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-brand text-[16px] font-bold text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-3">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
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
  return (
    <div className="relative mx-auto max-w-[440px]">
      <div className="glow w-[120%] h-[120%] -left-[10%] -top-[10%]" />
      <div className="relative glass rounded-[28px] p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-4">Catraca · Entrada 01</span>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online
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
              <div className="text-[14px] font-bold text-ink">Bem-vindo, João!</div>
              <div className="text-[11.5px] text-ink-2">Mensalidade em dia · Faixa azul</div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            ['142', 'Entradas hoje'],
            ['139', 'Liberados'],
            ['3', 'Bloqueados'],
          ].map(([v, l]) => (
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
