import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site, roles, education, skills, building, fmtDate, filled } from "@/lib/site";
import { projects } from "@/lib/projects";
import { jsonLd, person } from "@/lib/schema";
import JsonLd from "../components/JsonLd";
import Breadcrumbs from "../components/Breadcrumbs";
import { Mascot } from "../components/Mascot";
import PrintButton from "./PrintButton";

export const metadata = pageMeta({
  title: "Resume: Python Backend Engineer",
  description:
    "Resume of Gaurav Kumar, Python backend engineer: FastAPI, PostgreSQL, Docker, payments and webhooks in production since 2024. Download as PDF.",
  path: "/resume",
});

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 print:mt-5">
      <h2 className="border-b-2 border-dashed border-ink/40 pb-1 font-hand text-2xl font-bold">{title}</h2>
      <div className="mt-4 print:mt-2 [&_li]:break-inside-avoid">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  const work = projects.filter((p) => filled(p.result) && p.tech.length);
  const contact = [
    { label: site.links.email, url: `mailto:${site.links.email}` },
    { label: "linkedin.com/in/gauravkumarpy", url: site.links.linkedin },
    { label: "github.com/Gauravkumar6617", url: site.links.github },
  ];

  return (
    <main id="main" className="wrap max-w-4xl py-10 md:py-16 print:max-w-none print:p-0">
      <JsonLd json={jsonLd(person())} />
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Resume", path: "/resume" }]} />
        <PrintButton />
      </div>

      <article className="card mt-6 p-6 md:p-10 print:mt-0 print:border-0 print:p-0">
        <header className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-[clamp(2.2rem,1.6rem+2.4vw,3.2rem)] leading-none">{site.name}</h1>
            <p className="mt-2 text-lg font-medium">
              <span className="hl">Python Backend Engineer</span> · FastAPI, PostgreSQL, Docker
            </p>
            <p className="mt-2 text-sm text-muted">
              {site.city}, {site.country} · open to remote · {site.timezone.split(",")[0]}
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {contact.map((c) => (
                <li key={c.url}>
                  <a href={c.url} className="text-accent-text hover:underline">{c.label}</a>
                </li>
              ))}
            </ul>
            <p className="mt-1 text-sm text-muted">
              Registered MSME (Udyam), Govt. of India · <span className="font-mono">{site.udyam}</span>
            </p>
          </div>
          <Mascot slug="resume" className="mascot hidden h-24 w-auto shrink-0 sm:block print:hidden" />
        </header>

        <Part title="Summary">
          <p className="text-muted">
            Python backend engineer with {site.yearsExperience} years designing, building and maintaining production backends with
            Python, FastAPI and PostgreSQL. Experienced in REST APIs, payment and third-party integrations, webhooks, Docker and
            production debugging. Building open-source projects in distributed systems, AI agents and Rust.
          </p>
        </Part>

        <Part title="Skills">
          <dl className="grid gap-2 text-sm">
            {skills.map((g) => (
              <div key={g.title} className="grid gap-1 sm:grid-cols-[150px_1fr]">
                <dt className="font-semibold">{g.title}</dt>
                <dd className="text-muted">{g.skills.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Part>

        <Part title="Experience">
          <ol className="space-y-6">
            {roles.map((r) => (
              <li key={r.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-xl">
                    {r.role} · <span className="text-accent-text">{r.company}</span>
                  </h3>
                  <span className="font-mono text-sm text-muted">{r.year}</span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-muted marker:text-accent-text">
                  {r.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Part>

        <Part title="Projects">
          <ul className="space-y-5">
            {work.map((p) => (
              <li key={p.slug}>
                <h3 className="text-xl">
                  <Link href={`/projects/${p.slug}`} className="hover:underline">{p.title}</Link>
                  {p.event && <span className="ml-2 font-sans text-sm font-normal text-muted">· {p.event}</span>}
                </h3>
                <p className="font-mono text-xs text-muted">{p.tech.join(" · ")}</p>
                <p className="mt-1 text-muted">{p.result}</p>
              </li>
            ))}
            {building.map((b) => (
              <li key={b.name}>
                <h3 className="text-xl">
                  {b.name} <span className="ml-1 font-sans text-sm font-normal text-muted">· in progress</span>
                </h3>
                <p className="font-mono text-xs text-muted">{b.tech}</p>
                <p className="mt-1 text-muted">{b.what}</p>
              </li>
            ))}
          </ul>
        </Part>

        <Part title="Education">
          <ul className="space-y-2">
            {education.map((e) => (
              <li key={e.degree} className="flex flex-wrap justify-between gap-x-4">
                <span><span className="font-semibold">{e.degree}</span> · <span className="text-muted">{e.institution}</span></span>
                <span className="font-mono text-sm text-muted">{e.year}</span>
              </li>
            ))}
          </ul>
        </Part>

        <p className="mt-10 text-xs text-muted print:hidden">Last updated <time dateTime={site.updated}>{fmtDate(site.updated)}</time></p>
      </article>
    </main>
  );
}
