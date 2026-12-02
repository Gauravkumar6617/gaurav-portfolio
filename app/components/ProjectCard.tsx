import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Project, projectLinks, filled } from "@/lib/projects";

export function ProjectCover({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-[32px] bg-zinc-900">
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover group-hover:scale-105 transition duration-500"
        />
      ) : (
        // No screenshot yet: plain title cover instead of an empty box.
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-orange-950">
          <span className="text-3xl md:text-4xl font-black tracking-tight text-zinc-300">{project.title}</span>
        </div>
      )}
    </div>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {projectLinks(project).map((l) => (
        <a
          key={l.label}
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold border border-zinc-700 rounded-full px-4 py-1.5 hover:border-orange-500 hover:text-orange-400 transition"
        >
          {l.label}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ))}
    </>
  );
}

export function TechTags({ tech }: { tech: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <span key={t} className="text-xs text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-full px-3 py-1">
          {t}
        </span>
      ))}
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`;
  return (
    <article>
      <Link href={href} className="group block" aria-label={`${project.title} case study`}>
        <ProjectCover project={project} sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" />
      </Link>
      <div className="mt-6">
        {project.event && (
          <p className="text-orange-500 text-xs uppercase tracking-widest font-bold mb-1">{project.event}</p>
        )}
        <h3 className="text-2xl font-semibold mb-2">
          <Link href={href} className="hover:text-orange-400 transition">
            {project.title}
          </Link>
        </h3>
        <p className="text-zinc-300 text-sm mb-3">{project.summary}</p>
        {filled(project.result) && (
          <p className="text-sm text-zinc-300 mb-3">
            <span className="text-lime-400 font-semibold">Result: </span>
            {project.result}
          </p>
        )}
        <TechTags tech={project.tech} />
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <Link
            href={href}
            className="inline-flex items-center text-sm font-semibold bg-white text-black rounded-full px-4 py-1.5 hover:bg-orange-500 transition"
          >
            Case study
          </Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
