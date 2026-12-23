import { createFileRoute, notFound } from "@tanstack/react-router";
import ServiceDetail from "../views/ServiceDetail.jsx";
import { findService } from "../data/services.js";
import { absoluteUrl, pageHead, siteUrl } from "../lib/seo";

export const Route = createFileRoute("/services/$serviceId")({
  beforeLoad: ({ params }) => {
    if (!findService(params.serviceId)) throw notFound();
  },
  component: ServiceRoute,
  head: ({ params }) => {
    const service = findService(params.serviceId);
    if (!service) return {};
    const path = `/services/${service.id}`;
    return pageHead({
      title: `${service.title} | Axterion`,
      description: `${service.summary} ${service.title} from Axterion: ${service.items
        .slice(0, 3)
        .map((item) => item.name)
        .join(", ")} and more.`,
      path,
      structuredData: [
        {
          "@type": "Service",
          name: service.title,
          description: service.intro,
          url: absoluteUrl(path),
          provider: { "@type": "Organization", name: "Axterion", url: siteUrl },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Services",
              item: absoluteUrl("/services"),
            },
            { "@type": "ListItem", position: 2, name: service.title, item: absoluteUrl(path) },
          ],
        },
      ],
    });
  },
});

function ServiceRoute() {
  const { serviceId } = Route.useParams();
  const service = findService(serviceId);
  // Keyed so that moving between services starts each page fresh.
  return service ? <ServiceDetail key={service.id} service={service} /> : null;
}
