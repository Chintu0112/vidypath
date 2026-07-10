import { createFileRoute } from "@tanstack/react-router";
import AutoSyncResume from "@/components/pages/AutoSyncResume";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Auto-Sync Resume — Skill Station" },
      { name: "description", content: "A live resume that updates itself as your portfolio grows." },
    ],
  }),
  component: AutoSyncResume,
});
