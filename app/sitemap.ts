import type { MetadataRoute } from "next";
import { SITE_URL, site } from "@/lib/site";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";

// lastmod comes from each item's `updated` date in the data files, not the build time.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: site.updated, priority: 1 },
    { url: `${SITE_URL}/services`, lastModified: site.updated, priority: 0.9 },
    { url: `${SITE_URL}/pricing`, lastModified: site.updated, priority: 0.8 },
    { url: `${SITE_URL}/resume`, lastModified: site.updated, priority: 0.6 },
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: s.updated, priority: 0.9 })),
    { url: `${SITE_URL}/projects`, lastModified: site.updated, priority: 0.8 },
    ...projects.map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, lastModified: p.updated, priority: 0.7 })),
  ];
}
