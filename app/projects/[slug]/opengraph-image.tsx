import { ogCard, ogSize } from "@/lib/og";
import { projects, getProject, filled } from "@/lib/projects";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Project case study by Gaurav Kumar";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug)!;
  return ogCard({ eyebrow: p.event ?? "Case study", title: p.title, subtitle: filled(p.result) ? p.result : p.summary });
}
