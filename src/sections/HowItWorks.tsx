import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';
import { SIGNUP_URL, NEW_TAB } from '../config';

const STEPS = [
  {
    n: '01',
    title: 'Crie sua academia',
    text: 'Nome, logo e um e-mail de administrador. Em poucos minutos o painel está no ar, sem instalar nada.',
  },
  {
    n: '02',
    title: 'Traga seus alunos',
    text: 'Cadastre na recepção ou mande o link de matrícula da academia: o aluno preenche, você aprova.',
  },
  {
    n: '03',
    title: 'Volte para o tatame',
    text: 'Presença, mensalidade e graduação passam a se organizar sozinhas. Você acompanha pelo painel.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Como funciona"
          title={
            <>
              Do cadastro ao primeiro
              {' '}
              <br className="hidden sm:inline" />
              treino em <span className="accent-text">3 passos.</span>
            </>
          }
        />

        <div className="mt-10 sm:mt-16 grid md:grid-cols-3 gap-5 relative">
          <div className="hidden md:block absolute top-[46px] left-[16%] right-[16%] divider" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="relative text-center px-4">
                <span className="relative z-10 mx-auto grid place-items-center w-[92px] h-[92px] rounded-full glass">
                  <span className="display text-[40px] accent-text">{s.n}</span>
                </span>
                <h3 className="mt-6 font-brand text-[20px] font-bold text-ink">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-3 max-w-[34ch] mx-auto">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <a href={SIGNUP_URL} {...NEW_TAB} className="btn-primary !py-4 !px-7 !text-[16px]">
            Começar agora, é grátis <ArrowRight size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
