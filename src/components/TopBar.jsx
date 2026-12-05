export default function TopBar() {
  return (
    <header className="flex h-16 shrink-0 items-center border-b border-ink bg-panel px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.025)]">
      <span className="mr-3 select-none text-[29px] leading-none" aria-hidden="true">🚩</span>
      <h1 className="font-mono text-[25px] font-semibold tracking-[0.02em] text-slate-100">
        CTF <span className="text-teal">Engine</span>
      </h1>
    </header>
  );
}
