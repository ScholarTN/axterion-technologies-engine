import { company } from "../data/site.js";

export const siteUrl: string = company.websiteUrl;
export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

type PageMeta = {
  /** Page name, without the company suffix. */
  title: string;
  description: string;
  /** Route path, starting with "/". */
  path: string;
  structuredData?: Record<string, unknown>[];
};

/** Title, description, canonical, social preview and structured data for one page. */
export function pageHead({ title, description, path, structuredData = [] }: PageMeta) {
  const url = absoluteUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: structuredData.map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", ...data }),
    })),
  };
}
