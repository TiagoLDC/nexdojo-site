import Reveal from '../components/Reveal';

// Só afirmações verificáveis sobre o produto. Nada de número de clientes inventado.
const STATS = [
  { value: '100%', label: 'online, no computador e no celular' },
  { value: '5', label: 'perfis de acesso: admin, instrutor, colaborador, aluno e responsável' },
  { value: '0', label: 'instalação: abre no navegador e pronto' },
  { value: '24h', label: 'por dia no ar, acesse de qualquer lugar' },
];

export default function Highlights() {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-[28px] grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08] overflow-hidden">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="p-7 sm:p-9 h-full bg-[oklch(0.165_0.022_265)]">
              <div className="display text-[52px] sm:text-[64px] accent-text">{s.value}</div>
              <p className="mt-2 text-[14px] leading-snug text-ink-3">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
