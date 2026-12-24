import { ArrowLeft, ShieldCheck } from 'lucide-react';
import Navbar from './sections/Navbar';
import Footer from './sections/Footer';
import FloatingLayer from './components/FloatingLayer';
import { CONTACT_EMAIL, PRIVACY_UPDATED_AT, SYSTEM_URL } from './config';
import { useDocumentMeta, useI18n } from './i18n/I18nProvider';
import Rich from './i18n/Rich';
import type { PrivacyBlock } from './i18n/locales/pt-BR';

// Âncoras das seções (iguais em todos os idiomas); os textos vêm de t.privacy.sections, na mesma ordem.
const IDS = [
  'quem-somos',
  'escopo',
  'dados',
  'cookies',
  'finalidades',
  'compartilhamento',
  'retencao',
  'seguranca',
  'direitos',
  'alteracoes',
];

const formatDate = (iso: string, lang: string) =>
  new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`),
  );

function Block({ block }: { block: PrivacyBlock }) {
  const vars = {
    email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>,
    system: <a href={SYSTEM_URL}>{SYSTEM_URL.replace('https://', '')}</a>,
  };
  if (Array.isArray(block)) {
    return (
      <ul>
        {block.map((item, i) => (
          <li key={i}>
            <Rich text={item} vars={vars} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      <Rich text={block} vars={vars} />
    </p>
  );
}

export default function PrivacyPage() {
  const { t, lang } = useI18n();
  const pv = t.privacy;
  useDocumentMeta(pv.metaTitle, pv.metaDescription);
  const sections = pv.sections.map((sec, i) => ({ ...sec, id: IDS[i] ?? `secao-${i + 1}` }));

  return (
    <div className="site-bg min-h-screen relative">
      <div className="grain" />
      <Navbar home={false} />

      <main className="relative pt-[132px] pb-24">
        <div className="grid-lines" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <a href="/" className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink-3 hover:text-ink">
            <ArrowLeft size={16} /> {pv.back}
          </a>

          <div className="mt-8 flex items-center gap-3">
            <span className="icon-chip">
              <ShieldCheck size={20} />
            </span>
            <p className="eyebrow">{pv.eyebrow}</p>
          </div>
          <h1 className="display mt-5 text-[40px] sm:text-[64px] text-ink">
            <Rich text={pv.title} />
          </h1>
          <p className="mt-4 text-[14px] text-ink-4">{pv.updated.replace('{date}', formatDate(PRIVACY_UPDATED_AT, lang))}</p>
          {pv.translationNote && (
            <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[13.5px] leading-relaxed text-ink-3">
              {pv.translationNote}
            </p>
          )}

          {/* Sumário */}
          <nav aria-label={pv.tocAria} className="mt-10 card !transform-none p-6">
            <p className="eyebrow !text-ink-4 mb-3">{pv.tocTitle}</p>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-[14px] text-ink-3 hover:text-ink">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="prose-legal">
            {sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.title}</h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </main>

      <Footer />
      <FloatingLayer />
    </div>
  );
}
