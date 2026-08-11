/**
 * Services shown in the "What We Build" section.
 * To add a service: copy one object and edit the fields.
 */
export const services = [
  {
    id: "ai-consulting",
    number: "01",
    title: "AI Consulting",
    description:
      "Strategic guidance on where and how to apply AI in your business — from opportunity mapping to full implementation roadmaps.",
    items: [
      "AI Strategy & Advisory",
      "AI Opportunity Assessment",
      "Implementation Roadmaps",
      "AI ROI Planning",
    ],
    cta: "Explore AI Consulting",
  },
  {
    id: "ai-automation",
    number: "02",
    title: "AI Automation",
    description:
      "Custom AI agents, RAG systems, and workflow automation that remove manual work and let your team focus on what matters.",
    items: [
      "Custom AI Agents",
      "RAG Systems",
      "Workflow Automation",
      "Document Intelligence",
      "Internal AI Copilots",
      "Ongoing Optimization",
    ],
    cta: "Explore AI Automation",
  },
  {
    id: "web-development",
    number: "03",
    title: "Web Development",
    description:
      "Fast, modern, scalable web applications and websites engineered with the same rigor as enterprise-grade systems.",
    items: [
      "Business Websites",
      "Web Applications",
      "Data-driven Platforms",
      "E-commerce",
      "Dashboards",
      "APIs & Integrations",
    ],
    cta: "Explore Web Development",
  },
  {
    id: "mobile-development",
    number: "04",
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile products designed for real-world reliability and long-term maintainability.",
    items: [
      "Android Applications",
      "iOS Applications",
      "Cross-platform Applications",
      "Offline-first Experiences",
      "Mobile UX",
    ],
    cta: "Explore Mobile Development",
  },
  {
    id: "social-media",
    number: "05",
    title: "Social Media Management",
    description:
      "Strategy, content, and community management that builds a consistent, professional presence across every platform that matters to your business.",
    items: [
      "Content Strategy",
      "Content Creation",
      "Social Media Design",
      "Community Management",
      "Analytics & Reporting",
    ],
    cta: "Explore Social Media",
  },
];

/** Used by the contact form's "Service Needed" dropdown. */
export const serviceNames = services.map((service) => service.title);
