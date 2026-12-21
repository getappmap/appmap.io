import { createFileRoute } from "@tanstack/react-router";
import { caseHead, UseCasePage } from "@/components/sections/shared/UseCasePage";

export const Route = createFileRoute("/use-cases/regression-testing")({
  head: () => caseHead(1),
  component: () => <UseCasePage index={1} />,
});
