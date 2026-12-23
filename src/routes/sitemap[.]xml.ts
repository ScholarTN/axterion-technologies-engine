import { createFileRoute } from "@tanstack/react-router";
import { caseStudies } from "../data/projects.js";
import { services } from "../data/services.js";
import { absoluteUrl } from "../lib/seo";

const paths = [
  "/",
  "/services",
  ...services.map((service) => `/services/${service.id}`),
  "/work",
  ...caseStudies.map((project) => `/work/${project.id}`),
  "/about",
  "/contact",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(
          [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`),
            "</urlset>",
          ].join("\n"),
          {
            headers: {
              "content-type": "application/xml; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          },
        ),
    },
  },
});
