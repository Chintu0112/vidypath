import { createFileRoute } from "@tanstack/react-router";
import Community from "@/components/pages/Community";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — Skill Station" },
      { name: "description", content: "Connect, share and grow with other creative professionals." },
    ],
  }),
  component: Community,
});
