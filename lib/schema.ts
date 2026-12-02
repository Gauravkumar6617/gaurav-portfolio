// All JSON-LD lives here. Built from the same data the pages render, so schema matches visible text.
import { SITE_URL, site, filled } from "./site";
import { services, type Service } from "./services";
import type { Project } from "./projects";

type Json = string | number | boolean | null | undefined | Json[] | { [k: string]: Json };

const personId = `${SITE_URL}/#person`;
const personRef = { "@type": "Person", "@id": personId, name: site.name, url: SITE_URL };
const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

export const person = () => ({
  "@type": "Person",
  "@id": personId,
  name: site.name,
  jobTitle: site.title,
  description: site.offer,
  url: SITE_URL,
  image: abs("/profile.webp"),
  email: `mailto:${site.links.email}`,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "IN" },
  knowsAbout: site.knowsAbout,
  sameAs: [site.links.github, site.links.linkedin, site.links.upwork, site.links.contra, site.links.fiverr].filter(filled),
});

export const website = () => ({
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: site.brand,
  publisher: personRef,
});

export const professionalService = () => ({
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: site.brand,
  url: SITE_URL,
  image: abs("/profile.webp"),
  provider: personRef,
  areaServed: "Worldwide",
  priceRange: site.priceRange,
  identifier: { "@type": "PropertyValue", propertyID: "Udyam Registration Number (MSME, India)", value: site.udyam },
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "IN" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: abs(`/services/${s.slug}`) },
    })),
  },
});

export const serviceNode = (s: Service) => ({
  "@type": "Service",
  name: s.title,
  serviceType: s.title,
  description: s.metaDescription,
  url: abs(`/services/${s.slug}`),
  provider: personRef,
  areaServed: "Worldwide",
  dateModified: s.updated,
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbList = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const projectNode = (p: Project) => ({
  "@type": filled(p.github) ? "SoftwareSourceCode" : "CreativeWork",
  name: p.title,
  description: p.summary,
  url: abs(`/projects/${p.slug}`),
  codeRepository: filled(p.github) ? p.github : undefined,
  sameAs: filled(p.demo) ? p.demo : undefined,
  image: p.image ? abs(p.image.src) : undefined,
  keywords: p.tech.join(", "),
  author: personRef,
  dateModified: p.updated,
});

// Drop undefined, empty strings and empty arrays so no blank values reach the page.
function clean(v: Json): Json {
  if (Array.isArray(v)) {
    const arr = v.map(clean).filter((x) => x !== undefined);
    return arr.length ? arr : undefined;
  }
  if (v && typeof v === "object") {
    const out = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)]).filter(([, x]) => x !== undefined));
    return Object.keys(out).length ? out : undefined;
  }
  return v === "" || v === undefined ? undefined : v;
}

export function jsonLd(...nodes: object[]) {
  const json = JSON.stringify(clean({ "@context": "https://schema.org", "@graph": nodes as Json[] }));
  if (json.includes("[[TODO")) throw new Error(`TODO text leaked into JSON-LD: ${json.slice(0, 200)}`);
  return json.replace(/</g, "\\u003c");
}
