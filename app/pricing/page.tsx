import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site, faq, fmtDate, filled } from "@/lib/site";
import { jsonLd, faqPage } from "@/lib/schema";
import JsonLd from "../components/JsonLd";
import Breadcrumbs from "../components/Breadcrumbs";
import HireCta from "../components/HireCta";
import { Mascot } from "../components/Mascot";
import Faq from "../components/sections/Faq";

export const metadata = pageMeta({
  title: "Pricing: rates for builds & maintenance",
  description:
    "Rates for freelance Python, AI and automation work: $19/hr or fixed-price from $150, maintenance billed hourly or fixed. Price is negotiable.",
  path: "/pricing",
});

// Only the three real ways to engage. No invented packages or tiers.
const plans = [
  {
    name: "Hourly",
    price: "$19/hr",
    for: "Small fixes, ongoing changes, or work where the scope will move.",
    gets: ["Billed for time actually spent", "Weekly update with hours and what changed", `About ${site.availability} available`],
  },
  {
    name: "Fixed price",
    price: "from $150",
    for: "A new API, chatbot or automation with a clear goal.",
    gets: ["Scope and quote agreed before work starts", "Weekly updates while it's built", "Handover with code and docs"],
    pick: true,
  },
  {
    name: "Maintenance",
    price: "hourly or fixed",
    for: "A live system that needs bug fixes, upgrades and someone watching it.",
    gets: ["Root-cause fixes, not workarounds", "Upgrades and security updates", "A written note of every change"],
  },
];

const priceFaq = faq.filter((f) => /rate|fixed-price|maintenance|hire/i.test(f.q));

export default function PricingPage() {
  return (
    <main id="main" className="wrap py-10 md:py-16">
      <JsonLd json={jsonLd(faqPage(priceFaq))} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]} />
      <header className="mt-6 flex items-end justify-between gap-6">
        <div>
          <h1 className="text-[clamp(2.2rem,1.6rem+2.4vw,3.4rem)] leading-tight">
            Simple pricing, <span className="hl">always negotiable</span>
          </h1>
          <p className="mt-3 max-w-[60ch] text-lg text-muted">
            Three ways to work together. Every project starts with a free 15-minute call, and the price is agreed before any work begins.
          </p>
          <p className="mt-2 text-sm text-muted">Last updated <time dateTime={site.updated}>{fmtDate(site.updated)}</time></p>
        </div>
        <Mascot slug="pricing" className="mascot hidden h-28 w-auto shrink-0 sm:block" />
      </header>

      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <li key={p.name} className={`card relative flex flex-col p-6 ${p.pick ? "md:-rotate-1" : ""}`}>
            {p.pick && (
              <span className="absolute -top-4 right-5 rotate-3 border-2 border-ink bg-[var(--mark)] px-3 font-hand text-base font-bold text-fg [border-radius:var(--wobble)]">
                most common
              </span>
            )}
            <h2 className="font-hand text-2xl font-bold">{p.name}</h2>
            <p className="mt-1 font-mono text-3xl font-semibold tracking-tight">{p.price}</p>
            <p className="mt-3 text-muted">{p.for}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {p.gets.map((g) => (
                <li key={g} className="flex gap-2">
                  <span aria-hidden="true" className="font-hand text-accent-text">✓</span>
                  {g}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <Link href="/#contact" className={`${p.pick ? "btn-primary" : "btn-secondary"} w-full`}>
                Get a quote
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-hand text-2xl font-bold">Paying through a platform?</h2>
          <p className="mt-2 text-muted">
            If you prefer escrow and platform invoices, you can hire me through{" "}
            {filled(site.links.upwork) ? (
              <a href={site.links.upwork} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-text hover:underline">Upwork</a>
            ) : "Upwork"}
            . Same rates, same process.
          </p>
        </div>
        <div className="card flex gap-4 p-6">
          <Mascot slug="verified" className="mascot h-16 w-auto shrink-0" />
          <div>
            <h2 className="flex items-center gap-2 font-hand text-2xl font-bold">
              Registered MSME <BadgeCheck size={20} aria-hidden="true" className="text-emerald-600 dark:text-emerald-400" />
            </h2>
            <p className="mt-2 text-muted">
              Registered with the Ministry of MSME, Government of India. Udyam Registration Number{" "}
              <span className="font-mono text-fg">{site.udyam}</span>, verifiable on the{" "}
              <a href={site.udyamUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-text hover:underline">Udyam portal</a>.
            </p>
          </div>
        </div>
      </section>

      <Faq items={priceFaq} title="Questions about price" />
      <HireCta title="Tell me what you need and I'll quote it" />
    </main>
  );
}
