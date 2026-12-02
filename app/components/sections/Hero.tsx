import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site, filled, freelanceProfiles } from "@/lib/site";
import { Mascot } from "../Mascot";

export default function Hero() {
  const trust = [
    ...freelanceProfiles,
    { name: "GitHub", url: site.links.github },
    { name: "LinkedIn", url: site.links.linkedin },
  ].filter((l) => filled(l.url));

  return (
    <section className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(var(--line)_1.5px,transparent_1.5px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
      />
      <div className="wrap pt-8 pb-10 md:pt-20 md:pb-16">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_260px] md:gap-14">
          <div className="relative md:order-last md:rotate-2">
            <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 hidden h-6 w-24 -translate-x-1/2 -rotate-3 bg-[var(--mark)] opacity-80 shadow-sm md:block" />
          <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-ink bg-accent-soft md:aspect-[4/5] md:h-auto md:w-full md:[border-radius:var(--wobble)] md:shadow-[6px_7px_0_var(--ink)]">
            <Image
              src="/profile.webp"
              alt="Gaurav Kumar, freelance Python developer"
              fill
              priority
              sizes="(min-width: 768px) 260px, 64px"
              className="object-cover"
            />
          </div>
            <Mascot slug="hello" className="mascot absolute -bottom-8 -left-12 hidden h-20 w-auto md:block" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted">
              {site.name} · {site.city}, {site.country}
            </p>
            <h1 className="mt-3 max-w-[18ch] text-[clamp(2.3rem,1.6rem+3vw,4rem)] leading-[1.05]">
              Python Backend &amp; <span className="hl">AI Automation</span> Developer
            </h1>
            <p className="mt-3 font-mono text-sm text-accent-text md:text-base">
              {site.subline}
            </p>
            <p className="mt-4 max-w-[60ch] text-lg text-muted">{site.offer}</p>
            <p className="mt-4 flex flex-wrap gap-2 text-sm">
              {[site.openTo, "From $19/hr", "Price negotiable"].map((t) => (
                <span
                  key={t}
                  className="border-2 border-dashed border-ink/50 bg-surface px-3 py-1 font-medium [border-radius:var(--wobble)]"
                >
                  {t}
                </span>
              ))}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary">
                Hire me
              </a>
              <a href="#work" className="btn-secondary">
                View my work
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500"
                  aria-hidden="true"
                />
                Available for freelance work · {site.availability}
              </span>
              {trust.map((l) => (
                <a
                  key={l.name}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted hover:text-fg"
                >
                  {l.name}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
