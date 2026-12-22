import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { SIGNUP_URL, whatsappUrl, NEW_TAB } from '../config';

export default function FinalCta() {
  const wa = whatsappUrl();
  return (
    <section className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 px-5 py-14 sm:px-16 sm:py-20 text-center bg-[linear-gradient(160deg,oklch(0.30_0.10_280/0.55),oklch(0.17_0.03_265/0.9)_70%)]">
            <div className="grid-lines !opacity-20" />
            <div className="glow w-[70%] h-[140%] left-[15%] -top-[60%]" />

            <div className="relative">
              <p className="eyebrow">OSS!</p>
              <h2 className="display mt-4 text-[38px] min-[400px]:text-[44px] sm:text-[64px] lg:text-[80px] text-ink">
                Bora organizar
                <br />
                sua <span className="accent-text">academia?</span>
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-ink-2 max-w-[52ch] mx-auto">
                Crie sua conta agora e veja em poucos minutos como o NexDojo muda a rotina da recepção, dos
                professores e dos alunos.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
                <a href={SIGNUP_URL} {...NEW_TAB} className="btn-primary !py-4 !px-8 !text-[16px]">
                  Testar grátis agora <ArrowRight size={18} />
                </a>
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-4">
                    <WhatsAppIcon size={18} /> Falar com a gente
                  </a>
                )}
              </div>
              <p className="mt-6 text-[13px] text-ink-4">Sem cartão de crédito · Pronto em minutos · Suporte em português</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
