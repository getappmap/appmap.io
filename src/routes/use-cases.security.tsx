import { createFileRoute } from "@tanstack/react-router";
import { caseHead, UseCasePage } from "@/components/sections/shared/UseCasePage";

export const Route = createFileRoute("/use-cases/security")({
  head: () => caseHead(0),
  component: () => <UseCasePage index={0} />,
});
