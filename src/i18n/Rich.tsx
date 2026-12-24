import { Fragment, type ReactNode } from 'react';

/**
 * Mostra um texto dos arquivos de tradução com marcações simples, para que a
 * frase inteira fique no arquivo do idioma (a ordem das palavras muda de um
 * idioma para outro):
 *
 *   [[texto]]  destaque roxo em itálico (accent-text)
 *   **texto**  negrito
 *   " | "      quebra de linha só a partir do tablet (no celular vira espaço)
 *   \n         quebra de linha sempre
 *   {nome}     troca pelo valor de vars.nome (texto, link etc.)
 */
const TOKEN = /(\[\[[^\]]+\]\]|\*\*[^*]+\*\*|\{\w+\}|\n| \| )/g;

export default function Rich({
  text,
  vars,
  strongClassName,
}: {
  text: string;
  vars?: Record<string, ReactNode>;
  strongClassName?: string;
}) {
  const parts = text.split(TOKEN).filter((p) => p !== '');
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('[[') && p.endsWith(']]')) {
          return (
            <span key={i} className="accent-text">
              {p.slice(2, -2)}
            </span>
          );
        }
        if (p.startsWith('**') && p.endsWith('**')) {
          return (
            <strong key={i} className={strongClassName}>
              {p.slice(2, -2)}
            </strong>
          );
        }
        if (p === '\n') return <br key={i} />;
        if (p === ' | ') {
          return (
            <Fragment key={i}>
              {' '}
              <br className="hidden sm:inline" />
            </Fragment>
          );
        }
        const v = /^\{(\w+)\}$/.exec(p);
        if (v && vars && v[1] in vars) return <Fragment key={i}>{vars[v[1]]}</Fragment>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

/** Troca {nome} pelos valores, para textos que vão em atributos (alt, aria-label, title). */
export function fmt(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}
