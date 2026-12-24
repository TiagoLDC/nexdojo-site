import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';

const FAQ = [
  {
    q: 'Preciso instalar alguma coisa?',
    a: 'Não. O NexDojo funciona direto no navegador, no computador, tablet ou celular. Você, sua equipe e seus alunos só precisam de internet.',
  },
  {
    q: 'Serve só para Jiu-Jitsu?',
    a: 'O NexDojo nasceu no tatame de BJJ, mas atende qualquer arte marcial: Judô, Muay Thai, Karatê, MMA, Boxe, Taekwondo e outras. Faixas, graus e modalidades são configuráveis.',
  },
  {
    q: 'Como meus alunos se cadastram?',
    a: 'Você pode cadastrar na recepção ou compartilhar o link de matrícula da sua academia. O aluno preenche os próprios dados (inclusive foto e responsável, se for menor) e você só aprova.',
  },
  {
    q: 'A catraca facial é obrigatória?',
    a: 'Não. A catraca é um módulo opcional, que você liga nas configurações quando quiser. Sem ela, a presença funciona por QR Code normalmente.',
  },
  {
    q: 'O que acontece com quem atrasa a mensalidade?',
    a: 'Você decide. Dá para definir em quantos dias de atraso o aluno é inativado e bloqueado na catraca. Quando o pagamento é registrado, ele volta a ficar ativo automaticamente. Se preferir, deixe desligado.',
  },
  {
    q: 'Posso pedir uma funcionalidade nova?',
    a: 'Pode e deve. A sugestão é enviada pelo próprio painel do NexDojo. O sistema passa por revisões constantes, e as sugestões das academias são avaliadas junto com quem pediu. Várias funcionalidades recentes nasceram assim. Quando uma melhoria entra, ela chega para você automaticamente, sem instalar nada.',
  },
  {
    q: 'Meus dados ficam seguros?',
    a: 'Cada pessoa acessa com login e senha próprios e vê só o que o perfil dela permite. Toda alteração importante fica registrada no log do sistema, e itens excluídos vão para uma lixeira antes de sumir.',
  },
  {
    q: 'Quanto custa?',
    a: 'Você pode criar sua academia e testar sem cartão de crédito. Para conhecer os planos, fale com a gente: montamos a proposta de acordo com o tamanho da sua academia.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Dúvidas frequentes"
          title={
            <>
              Ficou alguma <span className="accent-text">dúvida?</span>
            </>
          }
        />

        <Reveal className="mt-14 space-y-3">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen ? 'border-accent-2/30 bg-accent/[0.06]' : 'border-white/[0.08] bg-white/[0.02]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 text-left px-6 py-5"
                >
                  <span className="font-brand text-[16.5px] font-bold text-ink">{item.q}</span>
                  <Plus
                    size={20}
                    className={`shrink-0 text-accent-2 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 -mt-1 text-[15px] leading-relaxed text-ink-3">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
