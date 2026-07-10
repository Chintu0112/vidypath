import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/components/pages/Dashboard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Skill Station" },
      { name: "description", content: "Your Skill Station dashboard." },
    ],
  }),
  component: Dashboard,
});
