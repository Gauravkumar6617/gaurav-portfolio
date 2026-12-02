import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectCard from "../components/ProjectCard";

const title = "Projects | Gaurav Kumar";
const description =
  "Projects by Gaurav Kumar: FastAPI backends, AI agents and automation tools, each with the problem, what was built and the result.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title, description, images: ["/opengraph-image"] },
  twitter: { title, description },
};

export default function AllProjectsPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-24">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-zinc-400 hover:text-white transition text-sm">
          ← Back home
        </Link>
        <h1 className="text-5xl font-bold tracking-tight mt-6 mb-2">ALL PROJECTS</h1>
        <p className="text-zinc-400 mb-12">Strongest first</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </main>
  );
}
