import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { type Project, projects, projectLinks, filled } from "@/lib/projects";
import { MascotPanel, spriteFor } from "./Mascot";

export function ProjectCover({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-accent-soft">
      {project.image ? (
        <Image src={project.image.src} alt={project.image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <MascotPanel slug={project.slug} className="absolute inset-0" />
      )}
    </div>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {projectLinks(project).map((l) => (
        <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2">
          {l.label}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ))}
    </>
  );
}

export function TechTags({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tech.map((t) => <li key={t} className="tag">{t}</li>)}
    </ul>
  );
}

// Mascot, numbered accent rule, title + role, one-line result, tech, case study link.
export default function ProjectCard({ project }: { project: Project }) {
  const { color, role } = spriteFor(project.slug);
  const n = String(projects.findIndex((p) => p.slug === project.slug) + 1).padStart(2, "0");
  return (
    <article className="card lift group relative flex flex-col overflow-hidden">
      <MascotPanel slug={project.slug} className="aspect-[16/10]" />
      <div className="relative h-0.5" style={{ background: color }}>
        <span
          className="absolute -top-5 left-5 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-surface font-mono text-sm font-semibold"
          style={{ borderColor: color }}
        >
          {n}
        </span>
        <span aria-hidden="true" className="absolute -top-[5px] right-5 h-3 w-3 rotate-45" style={{ background: color }} />
      </div>
      <div className="flex flex-1 flex-col px-5 pt-8 pb-5">
        <h3 className="flex flex-wrap items-baseline gap-x-2 text-lg font-semibold">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
          <span className="font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-muted">· {role}</span>
        </h3>
        <p className="mt-2 text-muted">{filled(project.result) ? project.result : project.summary}</p>
        <div className="mt-auto pt-5">
          {project.tech.length > 0 && (
            <p className="border-t border-line pt-3 font-mono text-xs text-muted">{project.tech.join(" · ")}</p>
          )}
          <span className="mt-3 inline-flex items-center gap-1 font-sans text-sm font-semibold text-accent-text">
            Case study <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
