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

// Tela real do portal do aluno (aluna fictícia da academia de demo — ver capture/).
function PhoneMock() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      <div className="glow w-[160%] h-[120%] -left-[30%] -top-[10%]" />
      <div className="relative rounded-[44px] p-[10px] bg-gradient-to-b from-white/20 to-white/5 shadow-[0_50px_100px_-20px_rgba(40,20,140,.6)]">
        <div className="relative rounded-[36px] overflow-hidden bg-[oklch(0.15_0.018_260)] border border-white/10">
          <img
            src="/media/aluno-inicio.webp"
            alt="Portal do aluno no NexDojo: ID digital com QR Code, faixa e treinos do mês"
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
