import { createFileRoute } from "@tanstack/react-router";
import About from "../views/About.jsx";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/about")({
  component: About,
  head: () =>
    pageHead({
      title: "About | Axterion",
      description:
        "Axterion builds technology for organizations wherever they operate. Read about its vision, principles and leadership.",
      path: "/about",
    }),
});
