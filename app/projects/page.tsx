import { projects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import { fmtDate, site } from "@/lib/site";
import ProjectCard from "../components/ProjectCard";
import Breadcrumbs from "../components/Breadcrumbs";

export const metadata = pageMeta({
  title: "Work: FastAPI & AI automation projects",
  description: "Case studies by Gaurav Kumar, freelance Python developer: FastAPI backends, AI agents and automation tools, each with problem, build and result.",
  path: "/projects",
});

export default function WorkPage() {
  return (
    <main id="main" className="wrap py-10 md:py-16">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Work", path: "/projects" }]} />
      <h1 className="mt-6 text-[clamp(2rem,1.5rem+2vw,3rem)] font-semibold tracking-tight">Work</h1>
      <p className="mt-3 max-w-[65ch] text-lg text-muted">Every project with the problem, what I built and the result. Strongest first.</p>
      <p className="mt-2 text-sm text-muted">Last updated <time dateTime={site.updated}>{fmtDate(site.updated)}</time></p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </main>
  );
}
