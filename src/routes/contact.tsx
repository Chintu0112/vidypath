import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/components/pages/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Skill Station" },
      { name: "description", content: "Get in touch with the Skill Station team." },
    ],
  }),
  component: Contact,
});
