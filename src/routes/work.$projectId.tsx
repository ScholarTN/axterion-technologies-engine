import { createFileRoute, notFound } from "@tanstack/react-router";
import CaseStudy from "../views/CaseStudy.jsx";
import { findCaseStudy } from "../data/projects.js";
import { absoluteUrl, pageHead } from "../lib/seo";

export const Route = createFileRoute("/work/$projectId")({
  beforeLoad: ({ params }) => {
    if (!findCaseStudy(params.projectId)) throw notFound();
  },
  component: CaseStudyRoute,
  head: ({ params }) => {
    const project = findCaseStudy(params.projectId);
    if (!project) return {};
    const path = `/work/${project.id}`;
    return pageHead({
      title: `${project.title} | Axterion`,
      description: project.summary,
      path,
      structuredData: [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Work", item: absoluteUrl("/work") },
            { "@type": "ListItem", position: 2, name: project.title, item: absoluteUrl(path) },
          ],
        },
      ],
    });
  },
});

function CaseStudyRoute() {
  const { projectId } = Route.useParams();
  const project = findCaseStudy(projectId);
  // Keyed so that moving between projects starts each page fresh.
  return project ? <CaseStudy key={project.id} project={project} /> : null;
}
