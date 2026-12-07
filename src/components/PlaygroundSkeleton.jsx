export default function PlaygroundSkeleton() {
  return (
    <div className="app-shell min-h-screen w-full overflow-hidden text-white">
      {/* Header */}
      <header className="flex h-[70px] items-center justify-between border-b border-line bg-panel px-5">
        <div className="flex items-center gap-4">
          <div className="h-6 w-5 animate-pulse rounded-sm bg-line" />
          <div className="h-7 w-36 animate-pulse rounded bg-line/90" />
        </div>

        <div className="flex h-[52px] w-[120px] flex-col justify-center gap-2 rounded-xl border border-line px-3">
          <div className="h-2 w-16 animate-pulse rounded bg-line" />
          <div className="h-3 w-8 animate-pulse self-end rounded bg-line/90" />
        </div>
      </header>

      {/* Workspace */}
      <main className="workspace-grid grid min-h-[calc(100vh-70px)]">
        {/* Left workspace */}
        <section className="workspace-left grid min-h-0">
          {/* Request bar */}
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-full min-w-0 flex-1 overflow-hidden border border-line">
              <div className="flex w-[94px] shrink-0 items-center border-r border-line px-3">
                <div className="h-4 w-10 animate-pulse rounded bg-teal/50" />
              </div>
              <div className="flex flex-1 items-center px-3">
                <div className="h-4 w-3/4 animate-pulse rounded bg-line/70" />
              </div>
            </div>

            <div className="flex h-full w-24 shrink-0 items-center justify-center border border-line bg-panel">
              <div className="h-4 w-12 animate-pulse rounded bg-line" />
            </div>
          </div>

          {/* Request history table */}
          <div className="flex min-h-0 flex-col overflow-hidden border border-line">
            <div className="grid h-8 shrink-0 grid-cols-3 items-center border-b border-line bg-panel px-2">
              <div className="h-3 w-14 animate-pulse rounded bg-line" />
              <div className="h-3 w-12 animate-pulse rounded bg-line" />
              <div className="h-3 w-12 animate-pulse rounded bg-line" />
            </div>

            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="grid h-[36px] shrink-0 grid-cols-3 items-center border-b border-line/70 px-2"
              >
                <div className="h-3 w-10 animate-pulse rounded bg-line/70" />
                <div className="h-3 w-2/3 animate-pulse rounded bg-line/70" />
                <div className="h-3 w-8 animate-pulse rounded bg-line/70" />
              </div>
            ))}
          </div>

          {/* Request / Response */}
          <div className="grid min-h-0 grid-cols-2 overflow-hidden border-2 border-line">
            {/* Request */}
            <div className="flex min-h-0 flex-col border-r-2 border-line">
              <div className="flex h-12 shrink-0 items-center gap-3 border-b-2 border-line bg-panel px-6">
                <div className="h-2 w-2 animate-pulse rounded-full bg-teal/50" />
                <div className="h-5 w-20 animate-pulse rounded bg-line" />
              </div>

              <div className="flex flex-col gap-4 p-7">
                <div className="h-4 w-3/4 animate-pulse rounded bg-line/70" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-line/70" />
                <div className="mt-4 h-3 w-1/3 animate-pulse rounded bg-line/50" />
              </div>
            </div>

            {/* Response */}
            <div className="flex min-h-0 flex-col">
              <div className="flex h-12 shrink-0 items-center gap-3 border-b-2 border-line bg-panel px-6">
                <div className="h-2 w-2 animate-pulse rounded-full bg-teal/50" />
                <div className="h-5 w-24 animate-pulse rounded bg-line" />
              </div>

              <div className="flex flex-col gap-4 overflow-hidden p-7">
                <div className="h-4 w-20 animate-pulse rounded bg-line/70" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-line/70" />

                <div className="mt-4 flex flex-col gap-3">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-4 animate-pulse rounded bg-line/50"
                      style={{ width: `${45 + ((i * 17) % 45)}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Database configuration panel */}
        <section className="database-panel flex min-h-0 flex-col overflow-hidden border border-line">
          {/* Panel heading */}
          <div className="flex h-12 shrink-0 items-center border-b border-line bg-panel px-3">
            <div className="h-5 w-48 animate-pulse rounded bg-line/90" />
          </div>

          {/* Tabs */}
          <div className="flex h-12 shrink-0 items-center gap-1 px-2">
            {["w-16", "w-20", "w-20"].map((width, i) => (
              <div
                key={i}
                className={`h-10 ${width} animate-pulse rounded-sm bg-line/90`}
              />
            ))}
          </div>

          {/* Editor */}
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden bg-[#252932] px-3 py-3">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={i}
                className="flex shrink-0 items-center gap-3"
                style={{
                  paddingLeft: `${(i % 5) * 12}px`,
                }}
              >
                <div className="h-3 w-4 shrink-0 animate-pulse rounded bg-slate-600/60" />
                <div
                  className="h-3 animate-pulse rounded bg-slate-500/40"
                  style={{
                    width: `${25 + ((i * 19) % 65)}%`,
                  }}
                />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
