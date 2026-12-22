import { FileSpreadsheet, NotebookPen, HelpCircle, Check } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

const PAINS = [
  {
    icon: FileSpreadsheet,
    before: 'Mensalidade atrasada que ninguém percebeu',
    after: 'Vencimentos à vista, aviso automático e bloqueio na catraca de quem está em atraso.',
  },
  {
    icon: NotebookPen,
    before: 'Lista de presença no caderno',
    after: 'Check-in por QR Code ou reconhecimento facial. Cada treino conta, sem papel.',
  },
  {
    icon: HelpCircle,
    before: 'Graduação decidida no “acho que já dá”',
    after: 'Histórico de faixas e graus, horas de treino e quem está apto a graduar.',
  },
];

export default function Pains() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="O problema"
          title={
            <>
              Sua academia ainda roda
              {' '}
              <br className="hidden sm:inline" />
              no <span className="accent-text">improviso?</span>
            </>
          }
          lead="Planilha, caderno, grupo de WhatsApp e memória. Funciona até a academia crescer, e aí o tempo que era do tatame vai embora no administrativo."
        />

        <div className="mt-10 sm:mt-16 grid md:grid-cols-3 gap-5">
          {PAINS.map((p, i) => (
            <Reveal key={p.before} delay={i * 0.08}>
              <div className="card h-full p-7">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-rose-500/10 text-rose-300 border border-rose-400/20">
                  <p.icon size={20} />
                </span>
                <p className="mt-5 text-[17px] font-bold text-ink/90 line-through decoration-rose-400/60 decoration-2">
                  {p.before}
                </p>
                <div className="divider my-5" />
                <p className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
                  <Check size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  {p.after}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
