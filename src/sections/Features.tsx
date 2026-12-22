import {
  Users,
  QrCode,
  Award,
  Wallet,
  CalendarDays,
  Megaphone,
  MessageSquare,
  Shirt,
  BarChart3,
  ShieldCheck,
  Baby,
  BellRing,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

const FEATURES = [
  {
    icon: Users,
    title: 'Cadastro de alunos',
    text: 'Ficha completa com foto, contatos, dados médicos, plano e histórico. Matrícula online por um link exclusivo da sua academia.',
  },
  {
    icon: QrCode,
    title: 'Presença sem papel',
    text: 'Check-in por QR Code em segundos. Faltas, justificativas e frequência de cada aluno registradas sozinhas.',
  },
  {
    icon: Award,
    title: 'Graduações e faixas',
    text: 'Faixas e graus configuráveis, data da última graduação e horas de treino para decidir com critério.',
  },
  {
    icon: Wallet,
    title: 'Mensalidades',
    text: 'Planos, vencimentos e relatório de quem pagou e quem está devendo. Inativação e reativação automáticas.',
  },
  {
    icon: CalendarDays,
    title: 'Aulas e calendário',
    text: 'Grade de horários, turmas por modalidade e calendário de eventos visível para alunos e equipe.',
  },
  {
    icon: Megaphone,
    title: 'Comunicados',
    text: 'Avisos para toda a academia direto no sistema, sem se perder no meio do grupo de WhatsApp.',
  },
  {
    icon: MessageSquare,
    title: 'Chat interno',
    text: 'Conversa entre aluno, professor e recepção dentro do NexDojo, com tudo registrado.',
  },
  {
    icon: Shirt,
    title: 'Estoque e kimonos',
    text: 'Controle de produtos da loja e empréstimo de kimonos: quem pegou, quando e se devolveu.',
  },
  {
    icon: BarChart3,
    title: 'Relatórios',
    text: 'Frequência, mensalidades, alunos inativados e crescimento da academia em poucos cliques.',
  },
  {
    icon: ShieldCheck,
    title: 'Equipe e permissões',
    text: 'Administrador, instrutor, colaborador e aluno, cada um vendo só o que precisa. Log de tudo que foi alterado.',
  },
  {
    icon: Baby,
    title: 'Pais e responsáveis',
    text: 'Responsável com acesso próprio para acompanhar presenças e pagar a mensalidade dos filhos.',
  },
  {
    icon: BellRing,
    title: 'Notificações automáticas',
    text: 'Lembretes de vencimento e avisos configuráveis por academia. O sistema cobra, você não.',
  },
];

export default function Features() {
  return (
    <section id="funcionalidades" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="glow w-[50vh] h-[50vh] -left-[15%] top-[20%]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Funcionalidades"
          title={
            <>
              Tudo que sua academia
              {' '}
              <br className="hidden sm:inline" />
              precisa. <span className="accent-text">Num lugar só.</span>
            </>
          }
          lead="Do primeiro dia de aula do aluno até a faixa preta: o NexDojo acompanha a jornada inteira e organiza a gestão por trás dela."
        />

        <div className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.06}>
              <div className="card h-full p-5 sm:p-6 flex gap-4 sm:block">
                <span className="icon-chip shrink-0">
                  <f.icon size={20} />
                </span>
                <div>
                  <h3 className="sm:mt-5 font-brand text-[17px] font-bold text-ink">{f.title}</h3>
                  <p className="mt-1.5 sm:mt-2 text-[14px] sm:text-[14.5px] leading-relaxed text-ink-3">{f.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
