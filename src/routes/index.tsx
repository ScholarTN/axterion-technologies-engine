import { createFileRoute } from "@tanstack/react-router";
import App from "../App.jsx";

const title = "Axterion | Engineering Intelligent Growth";
const description =
  "Axterion engineers intelligent, dependable technology through AI consulting, automation, web development, mobile applications and digital solutions.";

export const Route = createFileRoute("/")({
  component: App,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Axterion",
          slogan: "Engineering Intelligent Growth",
          email: "axterionhq@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Harare",
            addressCountry: "ZW",
          },
          description,
        }),
      },
    ],
  }),
});
