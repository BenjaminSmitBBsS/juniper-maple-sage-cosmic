import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <Link
      to="/"
      className={cn(
        "inline-flex items-center gap-2.5 font-display text-lg tracking-tight",
        inverted ? "text-on-photo" : "text-fg",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-7 place-items-center rounded-sm border",
          inverted ? "border-on-photo/40" : "border-border",
        )}
      >
        <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor">
          <path d="M8 1.2c.4 2.4 1.6 4.2 3.6 5.2-1.5.4-2.7 1.5-3.6 3.2-.9-1.7-2.1-2.8-3.6-3.2C6.4 5.4 7.6 3.6 8 1.2Zm0 9.1c1.7 1.2 2.6 2.8 2.6 4.5H5.4C5.4 13.1 6.3 11.5 8 10.3Z" />
        </svg>
      </span>
      <span className="font-medium">Ecohostay</span>
    </Link>
  );
}
