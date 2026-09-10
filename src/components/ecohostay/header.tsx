import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/ecohostay/logo";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

export function SiteHeader({ inverted = false }: { inverted?: boolean }) {
  const { t, lang, setLang } = useLanguage();

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md",
        inverted
          ? "border-on-photo/15 bg-ink/35 text-on-photo"
          : "border-border/60 bg-bg/80 text-fg",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo inverted={inverted} />
        <nav className="flex items-center gap-1 sm:gap-3">
          <a
            href="/#fasen"
            className={cn(
              "hidden h-11 items-center px-3 text-sm sm:inline-flex",
              inverted ? "text-on-photo/80 hover:text-on-photo" : "text-muted hover:text-fg",
            )}
          >
            {t.nav.phases}
          </a>
          <div
            className={cn(
              "flex h-11 items-center rounded-md border p-0.5 text-xs font-medium",
              inverted ? "border-on-photo/25" : "border-border",
            )}
            role="group"
            aria-label={t.langLabel}
          >
            <button
              type="button"
              onClick={() => setLang("nl")}
              className={cn(
                "h-10 min-w-10 rounded-sm px-3",
                lang === "nl"
                  ? inverted
                    ? "bg-on-photo text-ink"
                    : "bg-fg text-cream"
                  : inverted
                    ? "text-on-photo/70"
                    : "text-muted",
              )}
            >
              NL
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={cn(
                "h-10 min-w-10 rounded-sm px-3",
                lang === "en"
                  ? inverted
                    ? "bg-on-photo text-ink"
                    : "bg-fg text-cream"
                  : inverted
                    ? "text-on-photo/70"
                    : "text-muted",
              )}
            >
              EN
            </button>
          </div>
          <Button asChild size="default" variant={inverted ? "inverse" : "default"}>
            <Link to="/apply">{t.nav.apply}</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
