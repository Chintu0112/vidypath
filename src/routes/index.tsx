import { createFileRoute } from "@tanstack/react-router";
import Home from "@/components/pages/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Skill Station — Portfolio, Learning & Jobs for Creative Freshers" },
      {
        name: "description",
        content:
          "Skill Station helps creative freshers build a live portfolio, learn in-demand skills, land jobs and grow with a community — all in one place.",
      },
      { property: "og:title", content: "Skill Station" },
      {
        property: "og:description",
        content:
          "Portfolio, learning hub, jobs and community for creative freshers.",
      },
    ],
  }),
  component: Home,
});
