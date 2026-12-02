import Link from "next/link";
import { site, filled, fmtDate, freelanceProfiles } from "@/lib/site";
import { services } from "@/lib/services";
import { Mascot, RobotParade } from "./Mascot";

export default function Footer() {
  const profiles = [
    { name: "GitHub", url: site.links.github },
    { name: "LinkedIn", url: site.links.linkedin },
    ...freelanceProfiles,
  ].filter((p) => filled(p.url));

  return (
    <footer className="mt-24 border-t-2 border-dashed border-ink/25 print:hidden">
      <div className="wrap -mt-10 flex justify-end">
        <RobotParade slugs={["fastapi-development", "ai-chatbots-and-agents", "hello", "n8n-automation", "production-support"]} />
      </div>
      <div className="wrap grid gap-10 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-hand text-xl font-bold">{site.brand}</p>
          <p className="mt-2 max-w-[45ch] text-sm text-muted">{site.offer}</p>
          <p className="mt-4 text-sm">
            <a href={`mailto:${site.links.email}`} className="text-accent-text hover:underline">
              {site.links.email}
            </a>
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted">
            <Mascot slug="verified" className="h-6 w-auto" />
            <span>
              Registered MSME ·{" "}
              <a href={site.udyamUrl} target="_blank" rel="noopener noreferrer" className="font-mono hover:text-fg">{site.udyam}</a>
            </span>
          </p>
        </div>
        <nav aria-label="Services">
          <p className="text-sm font-semibold">Services</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-fg">{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Profiles">
          <p className="text-sm font-semibold">Elsewhere</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {profiles.map((p) => (
              <li key={p.name}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-fg">{p.name}</a>
              </li>
            ))}
            <li><Link href="/projects" className="hover:text-fg">All projects</Link></li>
            <li><Link href="/pricing" className="hover:text-fg">Pricing</Link></li>
            <li><Link href="/resume" className="hover:text-fg">Resume</Link></li>
          </ul>
        </nav>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-line py-6 text-xs text-muted md:flex-row md:justify-between">
        <p>© 2026 {site.brand}</p>
        <p>
          Last updated <time dateTime={site.updated}>{fmtDate(site.updated)}</time>
        </p>
      </div>
    </footer>
  );
}
