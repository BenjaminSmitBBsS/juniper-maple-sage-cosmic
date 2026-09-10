import { Logo } from "@/components/ecohostay/logo";
import { phaseMeta, phases } from "@/lib/copy";
import { useLanguage } from "@/lib/language";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-bg-warm">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <Logo />
            <p className="max-w-sm text-sm text-muted">{t.footer.line}</p>
          </div>
          <ul className="space-y-2 font-mono text-xs tracking-wide text-muted uppercase">
            {phases.map((id) => {
              const meta = phaseMeta[id];
              return (
                <li key={id}>
                  <a href={`/#${id}`} className="hover:text-fg">
                    {meta.verb}.{meta.host}
                    {meta.path}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="text-xs text-subtle">{t.footer.note}</p>
      </div>
    </footer>
  );
}
