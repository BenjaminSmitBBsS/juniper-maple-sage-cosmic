import { Root } from "@radix-ui/react-label";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

function Label({ className, ...props }: ComponentProps<typeof Root>) {
  return (
    <Root
      className={cn("text-sm font-medium text-fg", className)}
      {...props}
    />
  );
}

export { Label };
