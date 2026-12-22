import type { ReactNode } from 'react';
import Reveal from './Reveal';

export default function SectionTitle({
  eyebrow,
  title,
  lead,
  center = true,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="display text-[34px] min-[400px]:text-[38px] sm:text-[54px] lg:text-[64px] text-ink">{title}</h2>
      {lead && <p className="mt-5 text-[16px] sm:text-[17px] leading-relaxed text-ink-3">{lead}</p>}
    </Reveal>
  );
}
