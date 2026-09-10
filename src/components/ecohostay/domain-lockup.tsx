import { phaseMeta, type PhaseId } from "@/lib/copy";
import { cn } from "@/lib/utils";

export function DomainLockup({
  id,
  inverted = false,
  className,
}: {
  id: PhaseId;
  inverted?: boolean;
  className?: string;
}) {
  const meta = phaseMeta[id];
  return (
    <p
      className={cn(
        "font-mono text-xs tracking-wide break-all uppercase sm:text-sm",
        inverted ? "text-on-photo/80" : "text-muted",
        className,
      )}
    >
      <span className={inverted ? "text-on-photo" : "text-fg"}>{meta.verb}</span>
      <span>.</span>
      <span>{meta.host}</span>
      <span className={inverted ? "text-on-photo" : "text-primary"}>{meta.path}</span>
    </p>
  );
}
