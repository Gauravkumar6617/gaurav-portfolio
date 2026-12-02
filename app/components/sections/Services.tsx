import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MascotPanel, spriteFor } from "../Mascot";
import { site, filled } from "@/lib/site";
import { services } from "@/lib/services";

export function ServiceGrid() {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => {
          const { color, role } = spriteFor(s.slug);
          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="card lift group flex flex-col overflow-hidden"
            >
              <MascotPanel slug={s.slug} className="aspect-[4/3]" />
              <div className="h-0.5" style={{ background: color }} />
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {role}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.short}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="mt-auto pt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent-text">
                  Learn more{" "}
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          );
        })}
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="wrap reveal py-16 md:py-24">
      <p className="eyebrow">Services</p>
      <h2 className="h2 mt-2">What I build as a freelance Python developer</h2>
      <p className="mt-3 max-w-[65ch] text-muted">
        FastAPI developer, AI chatbot developer and n8n automation developer in
        one person. New builds or <span className="hl">maintenance of systems you already run</span>.
      </p>
      <ServiceGrid />
      {filled(site.rate) && (
        <p className="mt-6 text-sm text-muted">
          Starting at {site.rate}. Price is negotiable.
        </p>
      )}
    </section>
  );
}
