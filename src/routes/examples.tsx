import { createFileRoute, redirect } from "@tanstack/react-router";

// Former examples page: keep old links working by sending them to the examples on the home page.
export const Route = createFileRoute("/examples")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "before-merge", statusCode: 301 });
  },
});
