import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/pages/Portfolio";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Skill Station" },
      { name: "description", content: "Build and showcase your creative portfolio." },
    ],
  }),
  component: Portfolio,
});
