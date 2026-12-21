import { createFileRoute } from "@tanstack/react-router";
import { caseHead, UseCasePage } from "@/components/sections/shared/UseCasePage";

export const Route = createFileRoute("/use-cases/financial-services")({
  head: () => caseHead(2),
  component: () => <UseCasePage index={2} />,
});
