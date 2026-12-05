const methods = ['GET', 'POST', 'PUT', 'DELETE'];

export default function RequestComposer({ method, setMethod, url, setUrl, body, setBody, onSend }) {
  const showBody = ['POST', 'PUT'].includes(method);

  function handleSubmit(event) {
    event.preventDefault();
    onSend();
  }

  return (
    <form onSubmit={handleSubmit} className="min-w-0">
      <div className="flex h-[50px] min-w-0 gap-6 max-sm:gap-3">
        <div className="flex min-w-0 flex-1 overflow-hidden border-2 border-line bg-ink focus-within:border-teal">
          <label className="sr-only" htmlFor="http-method">HTTP method</label>
          <select
            id="http-method"
            value={method}
            onChange={(event) => setMethod(event.target.value)}
            className="w-[96px] shrink-0 appearance-none border-r-2 border-line bg-transparent px-[5px] font-mono text-[17px] font-semibold text-teal outline-none max-sm:w-[76px] max-sm:text-sm"
          >
            {methods.map((item) => <option key={item} value={item} className="bg-panel text-slate-100">{item}</option>)}
          </select>
          <label className="sr-only" htmlFor="request-url">Request URL</label>
          <input
            id="request-url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="http://host.com/api/user/1"
            className="min-w-0 flex-1 bg-transparent px-[7px] font-mono text-[16px] text-slate-100 outline-none placeholder:text-slate-500 max-sm:text-xs"
          />
        </div>
        <button
          type="submit"
          className="h-[50px] w-[98px] shrink-0 border-2 border-line bg-panel px-3 text-[16px] font-medium text-slate-100 transition hover:border-teal hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal max-sm:w-[78px] max-sm:text-sm"
        >
          SEND
        </button>
      </div>
      {showBody && (
        <div className="mt-2 border-2 border-line bg-panel p-2 focus-within:border-teal">
          <label htmlFor="request-body" className="mb-1 block font-mono text-xs font-semibold uppercase tracking-wider text-muted">Request body · JSON</label>
          <textarea
            id="request-body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows={3}
            placeholder={'{\n  "name": "New user"\n}'}
            className="w-full resize-y bg-transparent font-mono text-sm leading-6 text-slate-100 outline-none placeholder:text-slate-500"
          />
        </div>
      )}
    </form>
  );
}
