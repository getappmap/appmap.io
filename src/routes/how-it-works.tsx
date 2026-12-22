import { createFileRoute, redirect } from "@tanstack/react-router";

// Renamed to /features. Browsers carry the #fragment across the redirect, so
// old #before-merge and #compatibility links still land on the right section.
export const Route = createFileRoute("/how-it-works")({
  beforeLoad: () => {
    throw redirect({ to: "/features", statusCode: 301 });
  },
  component: () => null,
});
