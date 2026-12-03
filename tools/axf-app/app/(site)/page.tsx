import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { commandments } from '@/lib/axf/commandments'

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-16 px-4 py-16 md:px-8 lg:gap-20 lg:py-24">
        <section aria-labelledby="hero-title" className="flex flex-col gap-8">
                  <h1 id="hero-title" className="text-balance text-5xl font-light leading-[1.05] tracking-tight md:text-6xl xl:text-7xl">
            Agent Experience Design <span className="font-semibold">Handbook</span>
          </h1>
          <p className="max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Seven sutras for designing agents people love and trust, and a practice that takes you from a problem statement to a
            validated prototype.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/practice"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_8px_20px_-8px_rgba(0,112,242,0.6)] transition-colors hover:bg-primary/90"
            >
              Start practising
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/kit"
              className="inline-flex h-11 items-center rounded-lg border bg-card px-5 text-sm font-semibold transition-colors hover:bg-muted"
            >
              Open the Experience Kit
            </Link>
          </div>
        </section>

        <section aria-labelledby="commandments-title" className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Good agentic experience design</p>
            <h2 id="commandments-title" className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
              Seven sutras
            </h2>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            {commandments.map((c, i) => (
              <li
                key={c.title}
                className={`flex flex-col gap-3 rounded-2xl border bg-card p-6 text-card-foreground shadow-[0_1px_2px_rgba(34,53,72,0.04),0_12px_32px_-16px_rgba(34,53,72,0.18)] transition-shadow hover:shadow-[0_1px_2px_rgba(34,53,72,0.06),0_20px_40px_-16px_rgba(34,53,72,0.26)] md:p-7 ${
                  i < 4 ? 'lg:col-span-3' : 'lg:col-span-4'
                }`}
              >
                <span className="text-lg font-bold tabular-nums text-primary" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-balance text-xl font-bold leading-snug tracking-tight md:text-2xl">{c.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{c.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  )
}
