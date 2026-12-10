import { createFileRoute, redirect } from "@tanstack/react-router";

// Former examples page: keep old links working by sending them to How It Works.
export const Route = createFileRoute("/examples")({
  beforeLoad: () => {
    throw redirect({ to: "/how-it-works", hash: "before-merge", statusCode: 301 });
  },
});
