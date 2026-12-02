import type { Metadata } from "next";

// Per-page metadata: unique title/description, canonical, OG + Twitter. Root OG image unless the route has its own.
export function pageMeta({ title, description, path, absolute = false, type = "website" }: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
  type?: "website" | "article";
}): Metadata {
  const full = absolute ? title : `${title} | Gaurav Kumar`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, title: full, description, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: full, description, images: ["/opengraph-image"] },
  };
}
