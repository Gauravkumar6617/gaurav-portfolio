import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject, filled } from "@/lib/projects";
import { services } from "@/lib/services";
import { fmtDate } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { jsonLd, projectNode } from "@/lib/schema";
import JsonLd from "../../components/JsonLd";
import Breadcrumbs from "../../components/Breadcrumbs";
import HireCta from "../../components/HireCta";
import { ProjectCover, ProjectLinks, TechTags } from "../../components/ProjectCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) return {};
  const meta = pageMeta({ title: `${p.title} case study`, description: p.summary, path: `/projects/${p.slug}`, type: "article" });
  // This route has its own opengraph-image; drop the site-wide default.
  delete meta.openGraph!.images;
  delete meta.twitter!.images;
  return meta;
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const built = p.built.filter(filled);
  const hasLinks = [p.github, p.demo, p.video].some(filled);
  const relatedServices = services.filter((s) => s.related.includes(p.slug));

  return (
    <main id="main" className="wrap max-w-3xl py-10 md:py-16">
      <JsonLd json={jsonLd(projectNode(p))} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Work", path: "/projects" }, { name: p.title, path: `/projects/${p.slug}` }]} />
      <header className="mt-6">
        {p.event && <p className="eyebrow">{p.event}</p>}
        <h1 className="mt-2 text-[clamp(2rem,1.5rem+2vw,3rem)] font-semibold leading-tight tracking-tight">{p.title}</h1>
        <p className="mt-4 text-lg text-muted">{p.summary}</p>
        <p className="mt-3 text-sm text-muted">
          Last updated <time dateTime={p.updated}>{fmtDate(p.updated)}</time>
        </p>
      </header>
      <div className="mt-8"><ProjectCover project={p} sizes="(min-width: 768px) 768px, 100vw" priority /></div>

      {filled(p.problem) && <Block title="Problem"><p className="text-muted">{p.problem}</p></Block>}
      {built.length > 0 && (
        <Block title="What I built">
          <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent-text">{built.map((b) => <li key={b}>{b}</li>)}</ul>
        </Block>
      )}
      {filled(p.result) && <Block title="Result"><p className="text-muted">{p.result}</p></Block>}
      {p.tech.length > 0 && <Block title="Tech"><TechTags tech={p.tech} /></Block>}
      {hasLinks && <Block title="Links"><div className="flex flex-wrap gap-2"><ProjectLinks project={p} /></div></Block>}

      {relatedServices.length > 0 && (
        <Block title="Related services">
          <ul className="flex flex-wrap gap-2">
            {relatedServices.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="btn-secondary !py-2">{s.title}</Link></li>
            ))}
          </ul>
        </Block>
      )}
      <HireCta title="Need something similar built?" />
    </main>
  );
}
