import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService } from "@/lib/services";
import { projects } from "@/lib/projects";
import { site, filled, fmtDate } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { jsonLd, serviceNode, faqPage } from "@/lib/schema";
import JsonLd from "../../components/JsonLd";
import Breadcrumbs from "../../components/Breadcrumbs";
import HireCta from "../../components/HireCta";
import ProjectCard from "../../components/ProjectCard";
import Faq from "../../components/sections/Faq";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  return s ? pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` }) : {};
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-accent-text">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </section>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.related.map((slug) => projects.find((p) => p.slug === slug)).filter((p) => !!p);

  return (
    <main id="main" className="wrap max-w-3xl py-10 md:py-16">
      <JsonLd json={jsonLd(serviceNode(s), faqPage(s.faq))} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]} />
      <header className="mt-6">
        <p className="eyebrow">Service</p>
        <h1 className="mt-2 text-[clamp(2rem,1.5rem+2vw,3rem)] font-semibold leading-tight tracking-tight">{s.h1}</h1>
        <p className="mt-5 text-lg text-muted">{s.intro}</p>
        <p className="mt-3 text-sm text-muted">Last updated <time dateTime={s.updated}>{fmtDate(s.updated)}</time></p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/#contact" className="btn-primary">Hire me for this</Link>
          <a href="#related" className="btn-secondary">See related work</a>
        </div>
      </header>

      <List title="Who it's for" items={s.whoFor} />
      <List title="Problems I solve" items={s.problems} />
      <List title="What you get" items={s.deliverables} />

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Process</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {site.process.map((step, i) => (
            <li key={step} className="card flex items-center gap-3 p-4">
              <span className="font-mono font-semibold text-accent-text">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Tech</h2>
        <ul className="mt-4 flex flex-wrap gap-1.5">{s.tech.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
        {filled(site.rate) && <p className="mt-4 text-muted">Starting price: {site.rate}.</p>}
      </section>

      {related.length > 0 && (
        <section id="related" className="mt-12">
          <h2 className="text-xl font-semibold">Related case studies</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {related.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </section>
      )}

      <Faq items={s.faq} title={`${s.title}: FAQ`} />

      <HireCta title="Ready to start?" />
    </main>
  );
}
