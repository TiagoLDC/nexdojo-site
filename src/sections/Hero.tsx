import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Users,
  CalendarCheck,
  Wallet,
  Award,
  ScanFace,
  TrendingUp,
} from 'lucide-react';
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
            Gestão <span className="hidden sm:inline">completa&nbsp;</span>para Jiu-Jitsu e artes marciais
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
          <DashboardMock />
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────── */

const BARS = [42, 58, 51, 72, 64, 88, 34];
const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

function DashboardMock() {
  return (
    <div className="relative">
      {/* Janela */}
      <div className="glass rounded-[22px] p-4 sm:p-5 shadow-[0_40px_120px_-20px_rgba(40,20,140,.55)]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[10px] tracking-[0.16em] text-ink-4 uppercase">Painel da academia</span>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <Kpi icon={<Users size={15} />} label="Alunos ativos" value="214" delta="+12" />
          <Kpi icon={<CalendarCheck size={15} />} label="Presenças hoje" value="87" delta="+9%" />
          <Kpi icon={<Wallet size={15} />} label="Recebido no mês" value="R$ 31,2k" delta="+6%" />
          <Kpi icon={<Award size={15} />} label="Aptos a graduar" value="11" />
        </div>

        <div className="mt-3 grid sm:grid-cols-[1.4fr_1fr] gap-2.5">
          {/* Gráfico */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-ink-2">Presenças na semana</span>
              <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                <TrendingUp size={12} /> 18%
              </span>
            </div>
            <div className="mt-4 h-[120px] flex items-end gap-2">
              {BARS.map((h, i) => (
                <div key={DAYS[i]} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <motion.div
                    className="w-full rounded-md"
                    style={{
                      background:
                        i === 5
                          ? 'linear-gradient(180deg,#A99BFF,#6E5BFF)'
                          : 'linear-gradient(180deg,rgba(169,155,255,.45),rgba(110,91,255,.18))',
                    }}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.9, delay: 0.6 + i * 0.06, ease }}
                  />
                  <span className="text-[9px] text-ink-4 font-mono">{DAYS[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Próximas graduações */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4">
            <span className="text-[12px] font-semibold text-ink-2">Próximas graduações</span>
            <ul className="mt-3 space-y-3">
              <Grad name="Lucas M." from="#f8fafc" to="#3b82f6" />
              <Grad name="Ana P." from="#3b82f6" to="#7c3aed" />
              <Grad name="Rafael S." from="#7c3aed" to="#7c4a1e" />
            </ul>
          </div>
        </div>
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

function Kpi({ icon, label, value, delta }: { icon: ReactNode; label: string; value: string; delta?: string }) {
  return (
    <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3">
      <div className="flex items-center justify-between text-ink-4">
        <span className="text-accent-2">{icon}</span>
        {delta && <span className="text-[10px] font-semibold text-emerald-400">{delta}</span>}
      </div>
      <div className="mt-2 font-brand text-[20px] font-extrabold tracking-tight text-ink">{value}</div>
      <div className="text-[10.5px] text-ink-4 font-medium">{label}</div>
    </div>
  );
}

function Grad({ name, from, to }: { name: string; from: string; to: string }) {
  return (
    <li className="flex items-center justify-between gap-2">
      <span className="text-[12px] text-ink-2 font-semibold truncate">{name}</span>
      <span className="flex items-center gap-1">
        <span className="belt w-9" style={{ background: from }} />
        <ArrowRight size={10} className="text-ink-4" />
        <span className="belt w-9" style={{ background: to }} />
      </span>
    </li>
  );
}
