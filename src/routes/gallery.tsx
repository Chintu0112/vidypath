import { createFileRoute } from "@tanstack/react-router";
import Gallery from "@/components/pages/Gallery";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Skill Station" },
      { name: "description", content: "Explore featured creative work from the Skill Station community." },
    ],
  }),
  component: Gallery,
});
