import { createFileRoute } from "@tanstack/react-router";
import { PhasePage } from "@/components/ecohostay/phase-page";

export const Route = createFileRoute("/partner")({ component: Partner });

function Partner() {
  return <PhasePage id="join" />;
}
