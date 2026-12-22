import { CalendarCheck, CreditCard, FileText, Link2, Smartphone, Award, Bell } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

const ITEMS = [
  { icon: Link2, text: 'Matrícula online pelo link da academia, com aprovação sua' },
  { icon: CalendarCheck, text: 'Histórico de presenças e horas de treino' },
  { icon: Award, text: 'Faixa, graus e evolução sempre à vista' },
  { icon: CreditCard, text: 'Mensalidade e vencimento na palma da mão' },
  { icon: FileText, text: 'Justificativa de falta enviada pelo próprio aluno' },
  { icon: Bell, text: 'Comunicados e chat com a academia' },
];

export default function Portal() {
  return (
    <section id="portal" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-[1fr_1.1fr] gap-16 items-center">
        <Reveal className="order-2 lg:order-1">
          <PhoneMock />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionTitle
            center={false}
            eyebrow="Portal do aluno"
            title={
              <>
                Seu aluno também
                {' '}
              <br className="hidden sm:inline" />
                <span className="accent-text">entra no time.</span>
              </>
            }
            lead="Cada aluno (e cada responsável, no caso dos pequenos) tem o próprio acesso pelo celular. Menos perguntas na recepção, mais engajamento no tatame."
          />

          <ul className="mt-10 grid sm:grid-cols-2 gap-4">
            {ITEMS.map((it, i) => (
              <Reveal key={it.text} delay={i * 0.05}>
                <li className="flex items-start gap-3 text-[15px] text-ink-2 leading-snug">
                  <span className="grid place-items-center w-8 h-8 rounded-lg bg-accent/15 text-accent-2 shrink-0">
                    <it.icon size={16} />
                  </span>
                  <span className="pt-1">{it.text}</span>
                </li>
              </Reveal>
            ))}
          </ul>

          <p className="mt-8 flex items-center gap-2 text-[13.5px] text-ink-4">
            <Smartphone size={15} /> Funciona no navegador do celular: nada para instalar.
          </p>
        </div>
      </div>
    </section>
  );
}

function PhoneMock() {
  return (
    <div className="relative mx-auto w-[290px]">
      <div className="glow w-[160%] h-[120%] -left-[30%] -top-[10%]" />
      <div className="relative rounded-[44px] p-[10px] bg-gradient-to-b from-white/20 to-white/5 shadow-[0_50px_100px_-20px_rgba(40,20,140,.6)]">
        <div className="rounded-[36px] overflow-hidden bg-[oklch(0.15_0.018_260)] border border-white/10">
          <div className="h-7 flex justify-center items-end">
            <span className="w-24 h-5 rounded-full bg-black" />
          </div>

          <div className="px-5 pt-5 pb-6">
            <p className="text-[11px] text-ink-4 font-mono tracking-widest uppercase">Olá, Marina</p>
            <p className="display text-[30px] text-ink mt-1">
              Bora <span className="accent-text">treinar?</span>
            </p>

            {/* Faixa */}
            <div className="mt-5 rounded-2xl p-4 bg-gradient-to-br from-[#6E5BFF]/30 to-[#5740E8]/10 border border-accent-2/25">
              <div className="flex justify-between text-[11px] text-ink-2">
                <span>Sua faixa</span>
                <span>2 graus</span>
              </div>
              <div className="mt-2.5 belt w-full !h-3.5" style={{ background: '#7c3aed' }} />
              <div className="mt-3 flex justify-between text-[11px] text-ink-3">
                <span>Próximo grau</span>
                <span className="text-ink font-semibold">78%</span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#A99BFF] to-[#6E5BFF]" />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl p-3.5 bg-white/[0.04] border border-white/[0.07]">
                <div className="font-brand text-[22px] font-extrabold text-ink">23</div>
                <div className="text-[10.5px] text-ink-4">Treinos no mês</div>
              </div>
              <div className="rounded-2xl p-3.5 bg-white/[0.04] border border-white/[0.07]">
                <div className="font-brand text-[22px] font-extrabold text-emerald-400">Em dia</div>
                <div className="text-[10.5px] text-ink-4">Mensalidade</div>
              </div>
            </div>

            <div className="mt-3 rounded-2xl p-3.5 bg-white/[0.04] border border-white/[0.07]">
              <div className="text-[11px] text-ink-4">Próxima aula</div>
              <div className="mt-1 flex justify-between items-center">
                <span className="text-[13px] font-bold text-ink">Jiu-Jitsu Gi · 19h</span>
                <span className="text-[10px] px-2 py-1 rounded-md bg-accent/20 text-accent-2 font-semibold">Hoje</span>
              </div>
            </div>

            <div className="mt-4 btn-primary w-full !py-3 !text-[13px]">Fazer check-in</div>
          </div>
        </div>
      </div>
    </div>
  );
}
