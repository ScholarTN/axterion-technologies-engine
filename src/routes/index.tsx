import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import Home from "../views/Home.jsx";
import { company, socials } from "../data/site.js";
import { services } from "../data/services.js";
import { absoluteUrl, pageHead, siteUrl } from "../lib/seo";

const description =
  "Axterion designs, builds and supports software, automation and AI systems for organizations wherever they operate.";

/** Section anchors from the earlier single-page site, kept working for shared links. */
const legacyAnchors: Record<string, { to: string; hash?: string }> = {
  about: { to: "/about" },
  vision: { to: "/about" },
  why: { to: "/about" },
  values: { to: "/about" },
  founder: { to: "/about", hash: "leadership" },
  ai: { to: "/services/ai-automation" },
  industries: { to: "/services", hash: "industries" },
  projects: { to: "/work" },
  testimonials: { to: "/work" },
  contact: { to: "/contact" },
  ...Object.fromEntries(services.map(({ id }) => [id, { to: `/services/${id}` }])),
};

export const Route = createFileRoute("/")({
  component: HomeRoute,
  head: () =>
    pageHead({
      title: "Axterion | Engineering Intelligent Growth",
      description,
      path: "/",
      structuredData: [
        {
          "@type": "Organization",
          "@id": `${siteUrl}/#organization`,
          name: "Axterion",
          url: siteUrl,
          logo: absoluteUrl("/apple-touch-icon.png"),
          slogan: company.tagline,
          email: company.email,
          description,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Harare",
            addressCountry: "ZW",
          },
          sameAs: socials.map((social) => social.url),
        },
        {
          "@type": "WebSite",
          name: "Axterion",
          url: siteUrl,
          publisher: { "@id": `${siteUrl}/#organization` },
        },
      ],
    }),
});

function HomeRoute() {
  const navigate = useNavigate();

  useEffect(() => {
    const target = legacyAnchors[window.location.hash.slice(1)];
    if (target) navigate({ ...target, replace: true });
  }, [navigate]);

  return <Home />;
}
