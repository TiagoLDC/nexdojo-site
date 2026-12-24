import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cookie } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { CONTACT_EMAIL, PRIVACY_URL, whatsappUrl } from '../config';
import { useI18n } from '../i18n/I18nProvider';
import Rich from '../i18n/Rich';

// Guarda só a data em que o visitante fechou o aviso. Nada é enviado a servidor algum.
const CONSENT_KEY = 'nexdojo-site:aviso-cookies';

/**
 * Elementos fixos no canto da tela: aviso de cookies (até o visitante fechar) e
 * botão do WhatsApp. Ficam juntos porque no celular o botão precisa subir enquanto
 * o aviso ocupa a parte de baixo da tela.
 */
export default function FloatingLayer() {
  const { t } = useI18n();
  const [showBanner, setShowBanner] = useState(false);
  // Altura real do aviso: no celular ele ocupa a largura toda embaixo e o botão do
  // WhatsApp sobe exatamente isso (a altura muda com a largura da tela e a fonte).
  const bannerRef = useRef<HTMLDivElement>(null);
  const [bannerH, setBannerH] = useState(0);

  useEffect(() => {
    const el = bannerRef.current;
    if (!showBanner || !el) {
      setBannerH(0);
      return;
    }
    const ro = new ResizeObserver(() => setBannerH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [showBanner]);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CONSENT_KEY)) {
        const t = setTimeout(() => setShowBanner(true), 900);
        return () => clearTimeout(t);
      }
    } catch {
      setShowBanner(true); // navegação privada sem localStorage: mostra mesmo assim
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(CONSENT_KEY, new Date().toISOString());
    } catch {
      /* sem localStorage: só fecha nesta visita */
    }
    setShowBanner(false);
  };

  return (
    <>
      <AnimatePresence>
        {showBanner && (
          <motion.div
            ref={bannerRef}
            role="dialog"
            aria-live="polite"
            aria-label={t.cookies.aria}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-[55] bottom-3 inset-x-3 sm:inset-x-auto sm:left-5 sm:bottom-5 sm:max-w-[420px] rounded-2xl border border-white/10 bg-[oklch(0.17_0.022_265/0.94)] backdrop-blur-xl p-5 shadow-[0_20px_60px_rgba(0,0,0,.5)]"
          >
            <div className="flex gap-3.5">
              <span className="icon-chip !w-10 !h-10 shrink-0">
                <Cookie size={18} />
              </span>
              <div>
                <p className="font-brand text-[15px] font-bold text-ink">{t.cookies.title}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-3">
                  <Rich
                    text={t.cookies.text}
                    vars={{
                      link: (
                        <a href={PRIVACY_URL} className="text-accent-2 font-semibold underline underline-offset-2 hover:text-ink">
                          {t.cookies.link}
                        </a>
                      ),
                    }}
                  />
                </p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button type="button" onClick={accept} className="btn-primary !py-2.5 !px-6 !text-[14px]">
                {t.cookies.ok}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <WhatsAppButton offset={bannerH} />
    </>
  );
}

function WhatsAppButton({ offset }: { offset: number }) {
  const { t } = useI18n();
  const wa = whatsappUrl(t.whatsapp.message);
  // Sem número configurado (src/config.ts), o botão abre o e-mail de contato.
  const href = wa || `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.whatsapp.emailSubject)}`;

  return (
    <a
      href={href}
      {...(wa ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label={t.whatsapp.label}
      title={t.whatsapp.label}
      // --wa-lift: altura do aviso + 12px de folga; só vale abaixo de 640px (ver index.css)
      style={{ ['--wa-lift' as string]: offset ? `${offset + 12}px` : '0px' }}
      className="wa-fab group fixed right-4 sm:right-5 z-50"
    >
      <span className="wa-ring" />
      <span className="wa-ring wa-ring-2" />
      <span className="wa-tip">{t.whatsapp.tip}</span>
      <span className="wa-core">
        <WhatsAppIcon size={30} />
      </span>
    </a>
  );
}
