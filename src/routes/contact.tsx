import { createFileRoute } from "@tanstack/react-router";
import Contact from "../views/Contact.jsx";
import { findService } from "../data/services.js";
import { pageHead } from "../lib/seo";

export const Route = createFileRoute("/contact")({
  // ?service=<id> preselects that service in the form; anything else is ignored.
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const service = search["service"];
    return typeof service === "string" && findService(service) ? { service } : {};
  },
  component: ContactRoute,
  head: () =>
    pageHead({
      title: "Contact | Axterion",
      description:
        "Start a project with Axterion. Send an enquiry, email the team or message us on WhatsApp.",
      path: "/contact",
    }),
});

function ContactRoute() {
  const { service } = Route.useSearch();
  return <Contact serviceId={service} />;
}
