import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ScanFace, Wallet } from 'lucide-react';
import { SIGNUP_URL, NEW_TAB } from '../config';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="topo" className="relative pt-[132px] pb-20 lg:pt-[160px] lg:pb-28 overflow-hidden">
      <div className="grid-lines" />
      <div className="glow w-[60vh] h-[60vh] -right-[10%] top-[10%]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-10 items-center">
        {/* Texto */}
        <div>
          <motion.span
            className="pill"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <span className="grid place-items-center w-5 h-5 rounded-full bg-accent/25 text-accent-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-2" />
            </span>
            <span>
              Gestão <span className="hidden sm:inline">completa </span>para Jiu-Jitsu e artes marciais
            </span>
          </motion.span>

          <motion.h1
            className="display mt-6 sm:mt-7 text-[46px] min-[400px]:text-[52px] sm:text-[76px] lg:text-[88px] text-ink"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
          >
            Menos planilha.
            <br />
            Mais <span className="accent-text">tatame.</span>
          </motion.h1>

          <motion.p
            className="mt-6 sm:mt-7 text-[16.5px] sm:text-[18px] leading-relaxed text-ink-3 max-w-[52ch]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
          >
            Alunos, presenças, graduações, mensalidades e catraca com reconhecimento facial
            em um só sistema. O NexDojo cuida da parte chata para você voltar a fazer o que
            ama: <strong className="text-ink font-semibold">dar aula</strong>.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col sm:flex-row gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
          >
            <a href={SIGNUP_URL} {...NEW_TAB} className="btn-primary !py-4 !px-7 !text-[16px]">
              Criar minha academia grátis <ArrowRight size={18} />
            </a>
            <a href="#funcionalidades" className="btn-ghost !py-4">
              Ver funcionalidades
            </a>
          </motion.div>

          <motion.ul
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-ink-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {['Sem cartão de crédito', 'Pronto em minutos', '100% online, no PC e no celular'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-accent-2" /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Mockup do painel */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative"
        >
          <SystemShot />
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────── */

// Print real do sistema (tela de Relatórios da academia fictícia — ver capture/).
function SystemShot() {
  return (
    <div className="relative">
      <div className="glow w-[90%] h-[90%] left-[5%] top-[5%]" />
      {/* Janela do navegador */}
      <div className="relative rounded-[18px] sm:rounded-[22px] overflow-hidden border border-white/10 bg-[oklch(0.17_0.02_265)] shadow-[0_40px_120px_-20px_rgba(40,20,140,.6)]">
        <div className="flex items-center gap-3 px-3 sm:px-4 h-8 sm:h-9 border-b border-white/[0.07]">
          <span className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          </span>
          <span className="flex-1 max-w-[260px] mx-auto truncate rounded-md bg-white/[0.05] px-3 py-0.5 text-center font-mono text-[10.5px] text-ink-4">
            sistema.nexdojo.com.br
          </span>
          <span className="w-[42px]" />
        </div>
        <img
          src="/media/desk-relatorios.webp"
          alt="Relatórios do NexDojo: alunos ativos, presenças por dia e alunos por faixa"
          width={1600}
          height={1000}
          fetchPriority="high"
          className="block w-full aspect-[16/10] object-cover object-left-top"
        />
      </div>

      {/* Card flutuante: catraca */}
      <motion.div
        className="hidden sm:flex absolute -left-10 -bottom-8 glass rounded-2xl p-3 pr-5 items-center gap-3 shadow-2xl"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 1.1, ease }}
      >
        <span className="grid place-items-center w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-400/25">
          <ScanFace size={20} />
        </span>
        <span className="leading-tight">
          <span className="block text-[13px] font-bold text-ink">Acesso liberado</span>
          <span className="block text-[11px] text-ink-3">Catraca · reconhecimento facial</span>
        </span>
      </motion.div>

      {/* Card flutuante: pagamento */}
      <motion.div
        className="hidden sm:flex absolute -right-6 -top-6 glass rounded-2xl p-3 pr-5 items-center gap-3 shadow-2xl"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.3, ease }}
      >
        <span className="grid place-items-center w-10 h-10 rounded-xl bg-accent/20 text-accent-2 border border-accent-2/25">
          <Wallet size={18} />
        </span>
        <span className="leading-tight">
          <span className="block text-[13px] font-bold text-ink">Mensalidade paga</span>
          <span className="block text-[11px] text-ink-3">Aluno reativado automaticamente</span>
        </span>
      </motion.div>
    </div>
  );
}
