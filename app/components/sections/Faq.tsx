import { faq } from "@/lib/site";

// Native <details>: accessible accordion with no JS. Same data feeds the FAQPage schema.
export default function Faq({ items = faq, title = "Frequently asked questions" }: { items?: { q: string; a: string }[]; title?: string }) {
  return (
    <section id="faq" className="reveal py-16 md:py-24">
      <p className="eyebrow">FAQ</p>
      <h2 className="h2 mt-2">{title}</h2>
      <div className="card mt-8 divide-y divide-line">
        {items.map((f) => (
          <details key={f.q} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              <h3>{f.q}</h3>
              <span aria-hidden="true" className="text-accent-text transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-[70ch] text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
