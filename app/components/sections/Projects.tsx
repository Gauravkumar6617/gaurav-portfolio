import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectCard from "../ProjectCard";

export default function Projects() {
  return (
    <section id="work" className="wrap reveal py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Work</p>
          <h2 className="h2 mt-2">Case studies: FastAPI, AI agents and automation</h2>
        </div>
        <Link href="/projects" className="text-sm font-semibold text-accent-text hover:underline">
          All {projects.length} projects →
        </Link>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {projects.slice(0, 4).map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </section>
  );
}
