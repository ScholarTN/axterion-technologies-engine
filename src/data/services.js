/**
 * Services. Each entry produces a row on the home and services pages,
 * its own page at /services/<id>, a sitemap entry and a contact-form option.
 */
export const services = [
  {
    id: "ai-consulting",
    title: "AI Consulting",
    summary: "Decide where AI is worth the investment, and in what order.",
    headline: "Know where AI is worth it before you build",
    intro:
      "Few organizations are short of AI options. The harder question is which of them will pay for themselves. We review your processes and data, identify where AI makes commercial sense, and set out how to deliver it.",
    items: [
      { name: "AI strategy & advisory", text: "A position on AI that fits the business you run." },
      {
        name: "Opportunity assessment",
        text: "Processes reviewed and ranked by value, effort and risk.",
      },
      {
        name: "Implementation roadmaps",
        text: "A sequence of work with owners, dependencies and decision points.",
      },
      { name: "ROI planning", text: "Costs and expected returns agreed before any build begins." },
    ],
    flowTitle: "From open question to funded plan",
    flow: [
      { label: "Review", text: "Processes, data and systems as they are today" },
      { label: "Rank", text: "Opportunities compared by value, effort and risk" },
      { label: "Test", text: "Assumptions checked against your own data" },
      { label: "Plan", text: "A costed roadmap your team can act on" },
    ],
    fit: [
      "Leadership has asked for an AI plan, and it needs to stand up to scrutiny.",
      "Several teams are trying AI tools independently, with no shared direction.",
      "You have a proposal from a vendor and want an independent technical view.",
    ],
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    summary: "Agents and workflows that take repetitive work off your team.",
    headline: "Take repetitive work off your team’s desk",
    intro:
      "We build agents, retrieval systems and automated workflows that work with your own documents and tools. People stay in control of the decisions that need judgment.",
    items: [
      {
        name: "Custom AI agents",
        text: "Software that completes defined tasks within set limits.",
      },
      {
        name: "Retrieval (RAG) systems",
        text: "Answers drawn from your own knowledge, with sources to check.",
      },
      {
        name: "Workflow automation",
        text: "Hand-offs between systems completed without re-keying.",
      },
      {
        name: "Document intelligence",
        text: "Information extracted from forms, contracts and invoices.",
      },
      { name: "Internal assistants", text: "One place for staff to find answers and start tasks." },
      { name: "Ongoing optimization", text: "Accuracy reviewed and tuned as your data changes." },
    ],
    flowTitle: "How an automated process runs",
    flow: [
      { label: "Request", text: "An email, form or document arrives" },
      { label: "Context", text: "Relevant records and policies are retrieved" },
      { label: "Draft", text: "An agent prepares the response or action" },
      { label: "Approval", text: "A person reviews anything that needs judgment" },
      { label: "Record", text: "Your systems are updated and the steps logged" },
    ],
    fit: [
      "Skilled people spend much of the week copying information between systems.",
      "Customers wait for answers that already exist somewhere in your documents.",
      "Work volume is rising faster than you can reasonably hire.",
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    summary: "Websites, platforms and integrations that stay fast and maintainable.",
    headline: "Web software that holds up in daily use",
    intro:
      "We design and build business websites, web applications and the integrations behind them. The aim is software that loads quickly, is easy to use, and can be changed without fear.",
    items: [
      { name: "Business websites", text: "Clear, fast sites that represent the company well." },
      { name: "Web applications", text: "Tools your customers or staff rely on every day." },
      {
        name: "Data-driven platforms",
        text: "Portals and systems organized around your information.",
      },
      { name: "E-commerce", text: "Catalogue, checkout and order handling that work together." },
      { name: "Dashboards", text: "The figures that matter, kept current and easy to read." },
      { name: "APIs & integrations", text: "Reliable connections to the systems you already use." },
    ],
    flowTitle: "What sits behind a dependable platform",
    flow: [
      { label: "Interface", text: "Accessible pages, quick on any device" },
      { label: "Application", text: "Business rules in one tested place" },
      { label: "Data", text: "A structure that reflects how you operate" },
      { label: "Integrations", text: "Payments, email and existing systems" },
    ],
    fit: [
      "Your current site no longer reflects the standard of the business.",
      "A core process runs on spreadsheets that have outgrown their purpose.",
      "An existing system works, but nobody wants to change it.",
    ],
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    summary: "Android and iOS products that work on real devices and real networks.",
    headline: "Mobile apps for real devices and real networks",
    intro:
      "We build native and cross-platform apps for the conditions people use them in, including older phones, small screens and unreliable connections.",
    items: [
      { name: "Android applications", text: "Built for the range of devices your users own." },
      { name: "iOS applications", text: "Designed to Apple’s platform conventions." },
      { name: "Cross-platform applications", text: "One codebase where that is the right choice." },
      { name: "Offline-first design", text: "Work continues without signal and syncs later." },
      { name: "Mobile UX", text: "Common tasks reachable in a few clear steps." },
    ],
    flowTitle: "How an offline-first app keeps working",
    flow: [
      { label: "Act", text: "The user completes a task, with or without signal" },
      { label: "Store", text: "The change is saved on the device" },
      { label: "Sync", text: "Updates are sent when a connection returns" },
      { label: "Resolve", text: "Conflicting edits are reconciled by agreed rules" },
    ],
    fit: [
      "Your team works in the field, away from a desk or a stable connection.",
      "Customers use your service on their phones, and the website is not enough.",
      "You have an app that needs to be stabilized before it can grow.",
    ],
  },
  {
    id: "social-media",
    title: "Social Media Management",
    summary: "Planning, content and community work with one consistent voice.",
    headline: "A consistent, professional presence",
    intro:
      "We plan, produce and manage social content for businesses that want to be represented well on the platforms their customers use.",
    items: [
      { name: "Content strategy", text: "What to publish, where, and for whom." },
      { name: "Content creation", text: "Copy and visuals prepared to an agreed calendar." },
      { name: "Social media design", text: "Templates and artwork that follow your brand." },
      { name: "Community management", text: "Comments and messages answered in your voice." },
      { name: "Analytics & reporting", text: "Regular reports on what worked and what to change." },
    ],
    flowTitle: "A monthly working rhythm",
    flow: [
      { label: "Plan", text: "Themes and calendar agreed with you" },
      { label: "Produce", text: "Copy and design prepared for approval" },
      { label: "Publish", text: "Posts scheduled and responses managed" },
      { label: "Report", text: "Results reviewed to shape the next month" },
    ],
    fit: [
      "Posting is irregular because it is nobody’s main job.",
      "Your channels look and sound like different companies.",
      "You publish often, but cannot tell what it achieves.",
    ],
  },
];

export const findService = (id) => services.find((service) => service.id === id);
