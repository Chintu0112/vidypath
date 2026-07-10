import { createFileRoute } from "@tanstack/react-router";
import JobListings from "@/components/pages/JobListings";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Jobs — Skill Station" },
      { name: "description", content: "Creative jobs and internships hand-picked for freshers." },
    ],
  }),
  component: JobListings,
});
