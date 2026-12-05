function statusClass(status) {
  if (status >= 200 && status < 300) return 'text-teal';
  if (status >= 400) return 'text-rose-300';
  return 'text-amber-300';
}

export default function RequestHistory({ requests, selectedId, onSelect }) {
  return (
    <section className="flex h-[226px] min-h-0 flex-col overflow-hidden border border-line bg-panel">
      <div className="grid h-[34px] shrink-0 grid-cols-[22%_1fr_28%] items-center border-b-2 border-line px-[10px] font-mono text-[16px] text-muted">
        <span>Method</span>
        <span>Path</span>
        <span>Status</span>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {requests.map((request) => (
          <button
            key={request.id}
            type="button"
            onClick={() => onSelect(request)}
            className={`grid h-[28px] w-full grid-cols-[22%_1fr_28%] items-center border-b border-line px-[12px] text-left font-mono text-[16px] leading-none transition hover:bg-line/25 ${selectedId === request.id ? 'bg-line/15' : 'bg-transparent'}`}
          >
            <span className="text-muted">{request.method}</span>
            <span className="truncate pr-2 text-muted">{request.path}</span>
            <span className={`font-medium ${statusClass(request.status)}`}>{request.status}</span>
          </button>
        ))}
        {Array.from({ length: Math.max(0, 6 - requests.length) }).map((_, index) => (
          <div key={`empty-${index}`} className="h-[28px] border-b border-line/90" aria-hidden="true" />
        ))}
      </div>
    </section>
  );
}
