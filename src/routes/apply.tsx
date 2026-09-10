import { createFileRoute } from "@tanstack/react-router";
import { PhasePage } from "@/components/ecohostay/phase-page";

export const Route = createFileRoute("/apply")({ component: Apply });

function Apply() {
  return <PhasePage id="work" />;
}
