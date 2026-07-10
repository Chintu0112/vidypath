import { createFileRoute } from "@tanstack/react-router";
import About from "@/components/pages/About";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Skill Station" },
      { name: "description", content: "The mission behind Skill Station and the team building it." },
    ],
  }),
  component: About,
});
