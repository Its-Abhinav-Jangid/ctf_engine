import Link from "next/link";
import { Inter } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { FlagIcon } from "@/components/TopBar";
import DotGrid from "@/components/DotGrid";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const GITHUB_URL = "https://github.com/Its-Abhinav-Jangid/ctf_engine";

const glow = {
  textShadow:
    "0 0 5px rgba(91,192,190,0.9), 0 0 14px rgba(91,192,190,0.65), 0 0 28px rgba(91,192,190,0.35)",
};

function DestinationCard({ title, description, href }) {
  return (
    <Link
      href={href}
      className="group flex min-h-[166px] flex-col rounded-3xl border border-[var(--ctf-line)] bg-[var(--ctf-panel)] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--ctf-teal)] hover:shadow-[0_0_20px_rgba(91,192,190,0.08)]"
    >
      <div className="flex items-center gap-2">
        <h2 className="text-[32px] font-bold tracking-tight text-white">
          {title}
        </h2>

        <ArrowUpRight
          size={27}
          strokeWidth={2.7}
          className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>

      <p className="mt-4 text-[18px] leading-[1.4] text-[var(--ctf-muted)]">
        {description}
      </p>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      {" "}
      <div className="pointer-events-none absolute inset-0 z-0">
        <DotGrid
          baseColor="#263B55"
          activeColor="#5BC0BE"
          dotSize={3}
          gap={22}
          proximity={140}
          strength={0.2}
          glow={0.2}
          fade={0.6}
          shape="circle"
          bounce={0.3}
          tension={0.4}
          returnDuration={1.4}
          shockRadius={320}
          shockStrength={5}
          swell={0.4}
          stretch={0.2}
          intro={true}
        />
      </div>
      <main
        className={`${inter.className} min-h-screen bg-[var(--ctf-ink)] text-white`}
      >
        <div className="relative z-10">
          {/* Header */}

          <header className="flex h-16 w-full items-center justify-between gap-3 border-b border-[var(--ctf-line)]/40 bg-[var(--ctf-panel)] px-3 sm:px-6">
            {/* Logo */}
            <Link href="/" className="flex shrink-0 items-center gap-2">
              <FlagIcon className="h-8 w-8 shrink-0" />

              <span className="whitespace-nowrap text-xl font-bold tracking-tight sm:text-[30px]">
                CTF <span className="text-[var(--ctf-teal)]">Engine</span>
              </span>
            </Link>

            {/* Navigation */}
            <nav className="flex shrink-0 items-center gap-3 text-sm font-medium text-[var(--ctf-muted)] sm:gap-8 sm:text-lg">
              <Link
                href="/playground"
                className="whitespace-nowrap transition-colors hover:text-white"
              >
                Playground <span aria-hidden="true">↗</span>
              </Link>

              <Link
                href="/docs"
                className="whitespace-nowrap transition-colors hover:text-white"
              >
                Docs <span aria-hidden="true">↗</span>
              </Link>
            </nav>
          </header>

          {/* Hero */}
          <section className="mx-auto flex max-w-5xl flex-col items-center px-5 pb-20 pt-14 text-center sm:pt-[54px]">
            <h1 className="text-[38px] font-extrabold leading-tight tracking-tight sm:text-[50px] lg:text-[52px]">
              A{" "}
              <span
                className="text-[var(--ctf-teal)] underline decoration-[var(--ctf-teal)] decoration-2 underline-offset-4"
                style={glow}
              >
                Virtual Database
              </span>{" "}
              for your{" "}
              <span className="text-[var(--ctf-teal)]" style={glow}>
                CTF
              </span>
            </h1>

            <p className="mt-6 max-w-[720px] text-[20px] leading-[1.4] text-[var(--ctf-muted)]">
              An easily configurable in-memory database with a virtual REST API
              and a Burp-style request/response viewer.
            </p>

            {/* Primary destinations */}
            <div className="mt-[78px] grid w-full max-w-[836px] grid-cols-1 gap-7 text-left sm:grid-cols-2">
              <DestinationCard
                title="Documentation"
                description="Learn how to configure your database and build your first API challenge."
                href="/docs"
              />

              <DestinationCard
                title="Playground"
                description="Experiment with the virtual REST API and inspect your requests and responses."
                href="/playground"
              />
            </div>

            {/* Secondary GitHub link */}
            <Link
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-2 rounded-full border border-[var(--ctf-line)] px-5 py-3 text-[var(--ctf-muted)] transition-all hover:border-[var(--ctf-teal)] hover:text-white"
            >
              <span className="font-semibold">View on GitHub</span>
              <ArrowUpRight
                size={19}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
