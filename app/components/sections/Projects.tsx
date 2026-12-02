import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectCard from "../ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="flex justify-between items-end mb-12 gap-4">
        <div>
          <h2 className="text-5xl font-bold tracking-tight">PROJECTS</h2>
          <p className="text-zinc-400 mt-2">Problem, what I built, and the result</p>
        </div>
        <Link href="/projects" className="text-zinc-400 hover:text-white transition whitespace-nowrap">
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
        {projects.slice(0, 4).map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
