/**
 * Company-wide information.
 * Edit this file to change contact details, navigation, social profiles
 * and the company-level copy used on the home and about pages.
 */

export const company = {
  name: "AXTERION",
  tagline: "Engineering Intelligent Growth",
  email: "axterionhq@gmail.com",
  whatsapp: { label: "+91 86996 80020", number: "918699680020" },
  location: "Harare, Zimbabwe",
  website: "axterionlabs.com",
  /** Canonical origin. Used for canonical URLs, social previews and the sitemap. */
  websiteUrl: "https://axterionlabs.com",
};

export const whatsappUrl = `https://wa.me/${company.whatsapp.number}`;

/** Main navigation. "Services" also opens a panel listing every service. */
export const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
];

export const socials = [
  { label: "LinkedIn", url: "https://www.linkedin.com/company/axterion/" },
  { label: "Instagram", url: "https://www.instagram.com/axterionofficial/" },
  { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61593336385393" },
];

export const processSteps = [
  {
    title: "Discover",
    text: "We learn how the business runs, what constrains it, and what a successful result would be.",
  },
  {
    title: "Design",
    text: "We set out the architecture, user experience and technical approach, and agree them with you.",
  },
  {
    title: "Build",
    text: "We work in short cycles with regular reviews, so progress is visible throughout.",
  },
  {
    title: "Deploy",
    text: "We release software that has been tested and documented for the people who will run it.",
  },
  {
    title: "Support",
    text: "We monitor, maintain and improve the system as the business around it changes.",
  },
];

export const vision =
  "To become a lasting global technology company: one that begins with today’s problems in AI, software and digital infrastructure, and grows into the platforms, products and ventures that follow from them.";

export const mission =
  "To engineer intelligent, dependable technology for businesses of every size, combining AI, thoughtful design and solid engineering so that our clients can work better and grow with confidence.";

export const differentiators = [
  {
    title: "Built to be maintained",
    text: "Clear architecture, documentation and tests matter most in year three, when the original brief has changed. We plan for that from the start.",
  },
  {
    title: "AI designed in, or left out",
    text: "Where AI improves a system, we design for it at the outset. Where a simpler tool will do the job, we recommend the simpler tool.",
  },
  {
    title: "One accountable team",
    text: "Strategy, design, engineering and automation sit together, so decisions are not lost between suppliers.",
  },
  {
    title: "Direct access",
    text: "You speak to the people doing the work, and you hear about problems from us first.",
  },
];

export const values = [
  { title: "Precision", text: "Accuracy and reliability are requirements, not finishing touches." },
  {
    title: "Integrity",
    text: "We do what we say we will do, and we say so when something is not working.",
  },
  { title: "Ownership", text: "We treat a client’s problem as our own, from start to finish." },
  {
    title: "Curiosity",
    text: "We study what is changing in technology so our advice stays current.",
  },
  { title: "Longevity", text: "We build for the next ten years, not the next release cycle." },
];

/**
 * Leadership. `portrait` is optional; leave it as null until a photograph is available.
 */
export const leadership = [
  {
    name: "Scholar Thubalami Nkomazana",
    title: "Founder & CEO",
    portfolio: "https://scholartn.github.io/Scholar-Thubalami-Nkomazana/",
    portrait: "/images/scholar-thubalami-nkomazana",
    statement:
      "Axterion started with a simple frustration: too much technology is built fast and forgotten faster. We wanted to build differently — with precision, on solid foundations, meant to compound in value over years, not quarters. Every business we work with becomes part of that same standard.",
  },
  {
    name: "Takudzwa Muzovaka",
    title: "Co-Founder",
    portfolio: "https://takudzwamuzovaka.vercel.app/",
    portrait: "/images/takudzwa-muzovaka",
    statement:
      "We believe technology should do more than make a business look modern; it should make the business work better. We don’t build technology for the sake of technology — we build systems that make businesses better. At Axterion, we focus on understanding the real problem first, then engineering solutions that are practical, intelligent, and built to create lasting value. Our ambition is not simply to deliver projects, but to become a trusted technology partner for the businesses and institutions we serve.",
  },
];
