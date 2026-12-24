import { Lightbulb, MessageCircle, MousePointerClick, RefreshCw, Rocket, Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

const STEPS = [
  {
    icon: Lightbulb,
    title: 'Você sugere',
    text: 'Sentiu falta de algo no dia a dia da academia? Envie sua sugestão direto pelo painel do NexDojo.',
  },
  {
    icon: MessageCircle,
    title: 'A gente avalia com você',
    text: 'Entendemos como a sua academia funciona e desenhamos a melhor forma de resolver.',
  },
  {
    icon: Rocket,
    title: 'Chega no sistema',
    text: 'A melhoria entra no NexDojo para todas as academias, sem instalar nada e sem parar o seu dia.',
  },
];

// Novidades reais do sistema (histórico de versões do NexDojo).
const CHANGELOG = [
  { when: 'Dez/2026', text: 'Inativação automática de quem atrasa a mensalidade, com o prazo que a academia escolher' },
  { when: 'Dez/2026', text: 'Mensalidade controlada no NexDojo ou no Secullum Academia, aluno por aluno' },
  { when: 'Out/2026', text: 'Integração com catraca de reconhecimento facial' },
  { when: 'Set/2026', text: 'Permissão para o instrutor consultar a lista de alunos' },
];

export default function Evolution() {
  return (
    <section id="evolucao" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="glow w-[55vh] h-[55vh] -right-[10%] top-[10%]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Diferencial NexDojo"
          title={
            <>
              Um sistema que evolui{' '}
              <br className="hidden sm:inline" />
              com a <span className="accent-text">sua academia.</span>
            </>
          }
          lead="O NexDojo não é um software parado no tempo. Ele passa por revisões constantes, e quem usa no tatame ajuda a decidir o que vem a seguir: a sua academia pode sugerir mudanças para o sistema se encaixar no seu jeito de trabalhar."
        />

        {/* Como uma sugestão vira funcionalidade */}
        <div className="mt-10 sm:mt-16 grid md:grid-cols-3 gap-3 sm:gap-5">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="card h-full p-5 sm:p-7 flex gap-4 md:block">
                <span className="relative shrink-0">
                  <span className="icon-chip">
                    <s.icon size={20} />
                  </span>
                  <span className="absolute -top-2 -right-2 grid place-items-center w-5 h-5 rounded-full bg-accent text-[10px] font-bold text-white md:hidden">
                    {i + 1}
                  </span>
                </span>
                <div>
                  <p className="hidden md:block mt-5 font-mono text-[11px] tracking-[0.16em] text-ink-4">PASSO {i + 1}</p>
                  <h3 className="md:mt-1.5 font-brand text-[17px] sm:text-[18px] font-bold text-ink">{s.title}</h3>
                  <p className="mt-1.5 sm:mt-2 text-[14px] sm:text-[14.5px] leading-relaxed text-ink-3">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Prova: atualizações e novidades recentes */}
        <div className="mt-5 grid lg:grid-cols-[0.9fr_1.4fr] gap-5">
          <Reveal>
            <div className="h-full rounded-[20px] border border-accent-2/25 p-6 sm:p-8 bg-[linear-gradient(160deg,oklch(0.30_0.10_280/0.5),oklch(0.17_0.03_265/0.9)_75%)] flex flex-col">
              <span className="flex items-center gap-2 text-accent-2">
                <RefreshCw size={18} />
                <span className="eyebrow">Revisões constantes</span>
              </span>
              <div className="mt-5 display text-[64px] sm:text-[80px] accent-text">250+</div>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-2">
                atualizações publicadas desde o lançamento, em abril de 2026.
              </p>
              <p className="mt-4 text-[14px] leading-relaxed text-ink-3">
                Cada melhoria chega para todos automaticamente: é só abrir o sistema.
              </p>
              {/* Envio de sugestão fica dentro do sistema (funcionalidade do painel) */}
              <div className="mt-auto pt-7">
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <span className="icon-chip !w-10 !h-10 shrink-0">
                    <MousePointerClick size={18} />
                  </span>
                  <p className="text-[14px] leading-relaxed text-ink-2">
                    <strong className="text-ink font-bold">Sugestões direto pelo painel.</strong> Dentro do NexDojo,
                    você envia a sua ideia em poucos cliques e acompanha a resposta da nossa equipe.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full card !transform-none p-6 sm:p-8">
              <span className="flex items-center gap-2">
                <Sparkles size={18} className="text-accent-2" />
                <span className="font-brand text-[17px] font-bold text-ink">Novidades recentes</span>
              </span>
              <ol className="mt-6 relative border-l border-white/10 ml-1.5 space-y-6">
                {CHANGELOG.map((c) => (
                  <li key={c.text} className="relative pl-6">
                    <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-accent-2 shadow-[0_0_12px_rgba(169,155,255,.8)]" />
                    <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-accent-2">{c.when}</span>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{c.text}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-7 text-[13.5px] leading-relaxed text-ink-4">
                Várias dessas melhorias nasceram de conversas com academias que usam o NexDojo no dia a dia.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
