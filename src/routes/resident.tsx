import { createFileRoute } from "@tanstack/react-router";
import { PhasePage } from "@/components/ecohostay/phase-page";

export const Route = createFileRoute("/resident")({ component: Resident });

function Resident() {
  return <PhasePage id="try" />;
}
