import { createFileRoute } from "@tanstack/react-router";
import Services from "../views/Services.jsx";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/services/")({
  component: Services,
  head: () =>
    pageHead({
      title: "Services | Axterion",
      description:
        "AI consulting, AI automation, web development, mobile app development and social media management from Axterion.",
      path: "/services",
    }),
});
