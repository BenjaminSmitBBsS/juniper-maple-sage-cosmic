import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ApplyForm } from "@/components/ecohostay/apply-form";
import { DomainLockup } from "@/components/ecohostay/domain-lockup";
import { SiteFooter } from "@/components/ecohostay/footer";
import { SiteHeader } from "@/components/ecohostay/header";
import { phaseMeta, type PhaseId } from "@/lib/copy";
import { useLanguage } from "@/lib/language";

export function PhasePage({ id }: { id: PhaseId }) {
  const { t } = useLanguage();
  const meta = phaseMeta[id];
  const apply = t.apply[id];
  const phase = t.phases[id];

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <SiteHeader />
      <main>
        <section className="relative min-h-96 overflow-hidden">
          <img
            src={meta.image}
            alt={phase.imageAlt}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-hero-scrim" />
          <div className="relative mx-auto flex min-h-96 max-w-6xl flex-col justify-end px-5 pt-28 pb-12 sm:px-8">
            <DomainLockup id={id} inverted />
            <p className="mt-4 font-mono text-xs tracking-wide text-on-photo/70 uppercase">
              {apply.kicker}
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:py-20">
          <div>
            <Link
              to="/"
              className="inline-flex h-11 items-center gap-2 text-sm text-muted hover:text-fg"
            >
              <ArrowLeft className="size-4" />
              {t.apply.back}
            </Link>
            <h1 className="mt-6 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              {apply.title}
            </h1>
            <p className="mt-5 max-w-md text-muted">{apply.lead}</p>
            <ul className="mt-8 space-y-2 text-sm text-fg">
              {phase.facts.map((fact) => (
                <li key={fact} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>
          <ApplyForm phase={id} />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
