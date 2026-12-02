import { site } from "@/lib/site";

export default function HowIWork() {
  return (
    <section id="how-i-work" className="reveal py-16 md:py-24">
      <p className="eyebrow">Process</p>
      <h2 className="h2 mt-2">How I work</h2>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {site.process.map((s, i) => (
          <li key={s} className="card flex items-center gap-4 p-5">
            <span className="font-mono text-2xl font-semibold text-accent-text">{i + 1}</span>
            <span className="font-medium">{s}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
