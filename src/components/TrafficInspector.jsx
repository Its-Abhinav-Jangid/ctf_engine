function PanelHeading({ children }) {
  return (
    <div className="flex h-[48px] shrink-0 items-center gap-3 border-b-[3px] border-line px-[26px] font-mono text-[18px] font-semibold text-teal">
      <span className="text-[11px] text-teal" aria-hidden="true">●</span>
      {children}
    </div>
  );
}

function statusLabel(request) {
  if (!request) return '—';
  return `${request.status} ${request.statusText}`;
}

export default function TrafficInspector({ request }) {
  return (
    <section className="grid min-h-0 grid-cols-1 overflow-hidden border-[3px] border-line bg-panel md:grid-cols-2">
      <article className="flex min-h-0 flex-col border-b-[3px] border-line md:border-b-0 md:border-r-[3px]">
        <PanelHeading>Request</PanelHeading>
        <pre className="min-h-0 flex-1 overflow-auto whitespace-pre-wrap break-words px-[30px] py-[12px] font-mono text-[15px] leading-[1.6] text-slate-100 max-sm:px-4 max-sm:text-xs">{request?.requestText || 'Select a request to inspect it.'}</pre>
      </article>
      <article className="flex min-h-0 flex-col">
        <PanelHeading>Response</PanelHeading>
        <div className="min-h-0 flex-1 overflow-auto px-[17px] py-[12px] font-mono text-[15px] leading-[1.6] text-slate-100 max-sm:px-4 max-sm:text-xs">
          {request ? (
            <>
              <div className={request.status >= 400 ? 'text-rose-300' : 'text-slate-100'}>{statusLabel(request)}</div>
              <div className="text-slate-100">Content-Type: application/json</div>
              {request.responseText && <pre className="mt-[20px] whitespace-pre-wrap break-words">{request.responseText}</pre>}
              {!request.responseText && <div className="mt-[20px] text-slate-500">(empty response body)</div>}
            </>
          ) : 'No response available.'}
        </div>
      </article>
    </section>
  );
}
