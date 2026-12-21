/** Logo + "NexDojo", igual ao cabeçalho da tela de login do sistema. */
export default function Brand({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const card = size === 'sm' ? 'w-8 h-8 rounded-[9px]' : 'w-10 h-10 rounded-xl';
  const text = size === 'sm' ? 'text-lg' : 'text-[22px]';
  return (
    <span className="flex items-center gap-2.5">
      <span className={`brand-card ${card}`}>
        <img src="/logo.png" alt="" />
      </span>
      <span className={`brand-name ${text}`}>
        <span className="text-ink">Nex</span>
        <span className="text-ink-2">Dojo</span>
      </span>
    </span>
  );
}
