import { createFileRoute } from "@tanstack/react-router";
import LearningHub from "@/components/pages/LearningHub";

export const Route = createFileRoute("/learning-hub")({
  head: () => ({
    meta: [
      { title: "Learning Hub — Skill Station" },
      { name: "description", content: "Courses, tutorials and skill tracks for creative freshers." },
    ],
  }),
  component: LearningHub,
});
