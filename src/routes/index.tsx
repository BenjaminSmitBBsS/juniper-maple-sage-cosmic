import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { DomainLockup } from "@/components/ecohostay/domain-lockup";
import { SiteFooter } from "@/components/ecohostay/footer";
import { SiteHeader } from "@/components/ecohostay/header";
import { Button } from "@/components/ui/button";
import { phaseMeta, phases, type PhaseId } from "@/lib/copy";
import { useLanguage } from "@/lib/language";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <SiteHeader />
      <main>
        <Hero />
        <Intro />
        <PathOverview />
        {phases.map((id, index) => (
          <PhaseBlock key={id} id={id} reverse={index % 2 === 1} />
        ))}
        <Compare />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative isolate min-h-dvh overflow-hidden">
      <img
        src="/images/hero.jpg"
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/55 to-ink/25" />
      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8 sm:pb-24">
        <p className="rise-in font-mono text-xs tracking-wide text-on-photo/75 uppercase">
          {t.hero.eyebrow}
        </p>
        <h1 className="rise-in rise-in-2 mt-5 max-w-4xl font-display text-5xl leading-tight tracking-tight text-on-photo sm:text-6xl lg:text-7xl">
          {t.hero.title}
        </h1>
        <p className="rise-in rise-in-3 mt-6 max-w-xl text-lg text-on-photo-muted">
          {t.hero.lead}
        </p>
        <div className="rise-in rise-in-4 mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="inverse" size="xl">
            <Link to="/apply">
              {t.hero.cta}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="onPhoto" size="xl">
            <a href="#fasen">
              {t.hero.secondary}
              <ArrowDown className="size-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
        <p className="font-mono text-xs tracking-wide text-primary uppercase">
          {t.intro.kicker}
        </p>
        <div>
          <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            {t.intro.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted">{t.intro.body}</p>
        </div>
      </div>
    </section>
  );
}

function PathOverview() {
  const { t } = useLanguage();

  return (
    <section id="fasen" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <p className="font-mono text-xs tracking-wide text-subtle uppercase">
          {t.overviewLabel}
        </p>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {phases.map((id) => {
            const meta = phaseMeta[id];
            const phase = t.phases[id];
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="group flex h-full flex-col rounded-2xl bg-surface p-6 shadow-(--shadow-border) transition-[box-shadow,transform] duration-(--motion-fast) ease-(--ease-out) hover:shadow-(--shadow-border-hover)"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-xs text-subtle">{meta.n}</span>
                    <span className="font-display text-2xl tracking-tight">{meta.verb}</span>
                  </div>
                  <p className="mt-6 text-sm font-medium">{phase.label}</p>
                  <p className="mt-2 text-sm text-muted">{phase.duration}</p>
                  <DomainLockup id={id} className="mt-8" />
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function PhaseBlock({ id, reverse }: { id: PhaseId; reverse: boolean }) {
  const { t } = useLanguage();
  const meta = phaseMeta[id];
  const phase = t.phases[id];

  return (
    <section
      id={id}
      className="scroll-mt-24 border-b border-border py-16 sm:py-24"
    >
      <div
        className={`mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 ${
          reverse ? "lg:[&>div:first-child]:order-2" : ""
        }`}
      >
        <div className="overflow-hidden rounded-2xl">
          <img
            src={meta.image}
            alt={phase.imageAlt}
            className="photo aspect-3/2 w-full object-cover"
          />
        </div>
        <div>
          <p className="font-mono text-xs tracking-wide text-subtle uppercase">
            {meta.n} · {phase.label}
          </p>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            {phase.title}
          </h2>
          <DomainLockup id={id} className="mt-4" />
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium">
              {phase.duration}
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium">
              {phase.audience}
            </span>
          </div>
          <p className="mt-6 text-muted">{phase.body}</p>
          <p className="mt-4 text-sm text-fg">{phase.note}</p>
          <ul className="mt-6 space-y-2 text-sm">
            {phase.facts.map((fact) => (
              <li key={fact} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                {fact}
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-8">
            <Link to={meta.href}>
              {phase.cta}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Compare() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="font-mono text-xs tracking-wide text-primary uppercase">
          {t.table.kicker}
        </p>
        <h2 className="mt-3 font-display text-4xl tracking-tight">{t.table.title}</h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-3xl border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                {t.table.headers.map((header, index) => (
                  <th
                    key={`${header}-${index}`}
                    className="px-4 py-4 font-display text-lg font-medium first:pl-0 last:pr-0"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.table.rows.map((row) => (
                <tr key={row[0]} className="border-b border-border last:border-0">
                  {row.map((cell, index) => (
                    <td
                      key={`${row[0]}-${index}`}
                      className={`px-4 py-4 first:pl-0 last:pr-0 ${
                        index === 0 ? "text-muted" : "text-fg"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
