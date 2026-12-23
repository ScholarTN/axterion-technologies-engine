import { createFileRoute } from "@tanstack/react-router";
import Work from "../views/Work.jsx";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/work/")({
  component: Work,
  head: () =>
    pageHead({
      title: "Work | Axterion",
      description:
        "Selected work by Axterion: FleetMind AI for freight operations, the SimCity AI urban planning simulator, and business websites.",
      path: "/work",
    }),
});
