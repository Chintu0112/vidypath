import { createFileRoute } from "@tanstack/react-router";
import Pricing from "@/components/pages/Pricing";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Skill Station" },
      { name: "description", content: "Simple, transparent pricing for creative professionals." },
    ],
  }),
  component: Pricing,
});
