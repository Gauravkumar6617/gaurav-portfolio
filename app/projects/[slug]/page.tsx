import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject, filled } from "@/lib/projects";
import { ProjectCover, ProjectLinks, TechTags } from "../../components/ProjectCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  const title = `${project.title} | Gaurav Kumar`;
  const images = [project.image ? { url: project.image.src, alt: project.image.alt } : "/opengraph-image"];
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: project.summary,
      images,
    },
    twitter: { card: "summary_large_image", title, description: project.summary, images },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-sm uppercase tracking-widest font-bold text-orange-500 mb-3">{title}</h2>
      {children}
    </section>
  );
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const built = project.built.filter(filled);
  const hasLinks = [project.github, project.demo, project.video].some(filled);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-24">
      <article className="max-w-3xl mx-auto">
        <Link href="/projects" className="text-zinc-400 hover:text-white transition text-sm">
          ← Back to all projects
        </Link>

        <div className="mt-6">
          <ProjectCover project={project} sizes="(min-width: 768px) 768px, 100vw" priority />
        </div>

        <header className="mt-8">
          {project.event && (
            <p className="text-orange-500 text-sm uppercase tracking-widest font-bold mb-2">{project.event}</p>
          )}
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{project.title}</h1>
          <p className="text-zinc-300 text-lg mt-4">{project.summary}</p>
          {hasLinks && (
            <div className="flex flex-wrap gap-2 mt-6">
              <ProjectLinks project={project} />
            </div>
          )}
        </header>

        {filled(project.problem) && (
          <Block title="Problem">
            <p className="text-zinc-300 leading-relaxed">{project.problem}</p>
          </Block>
        )}
        {built.length > 0 && (
          <Block title="What I built">
            <ul className="space-y-3">
              {built.map((b) => (
                <li key={b} className="flex gap-3 text-zinc-300 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2.5 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </Block>
        )}
        {filled(project.result) && (
          <Block title="Result">
            <p className="text-zinc-300 leading-relaxed">{project.result}</p>
          </Block>
        )}
        {project.tech.length > 0 && (
          <Block title="Tech">
            <TechTags tech={project.tech} />
          </Block>
        )}
        {hasLinks && (
          <Block title="Links">
            <div className="flex flex-wrap gap-2">
              <ProjectLinks project={project} />
            </div>
          </Block>
        )}

        <div className="mt-16 border-t border-zinc-800 pt-8">
          <p className="text-zinc-300 mb-4">Need something similar built?</p>
          <Link
            href="/#contact"
            className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold px-6 py-3 rounded-2xl hover:from-orange-600 hover:to-red-600 transition"
          >
            Hire me
          </Link>
        </div>
      </article>
    </main>
  );
}
