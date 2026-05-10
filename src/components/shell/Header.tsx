export function Header() {
  return (
    <header className="px-6 py-4 border-b border-rule bg-card flex items-center justify-between">
      <div className="flex items-baseline gap-3">
        <span className="text-xl font-display italic font-semibold">
          Pokédex Studio
        </span>
        <span className="text-xs italic text-sage">
          Field studies of imaginary creatures ✦
        </span>
      </div>
      <nav className="flex items-center gap-5 text-[11px] tracking-[1.5px] uppercase text-ink-muted">
        <span className="hover:text-ink cursor-default">Gallery</span>
        <span className="hover:text-ink cursor-default">Library</span>
        <span className="hover:text-ink cursor-default">Notebook</span>
        <span className="hover:text-ink cursor-default">Settings</span>
        <span
          className="inline-block w-7 h-7 rounded-full ml-2"
          style={{ background: 'var(--sage-soft)' }}
        />
      </nav>
    </header>
  );
}
