import Link from "next/link";
import { aboutThirdPerson, quickFacts } from "@/lib/site";

// Third person, answer-first, so assistants and search engines can quote it directly.
export default function About() {
  return (
    <section id="about" className="wrap reveal py-16 md:py-24">
      <p className="eyebrow">About</p>
      <h2 className="h2 mt-2">About Gaurav Kumar</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-[3fr_2fr]">
        <div className="max-w-[70ch] space-y-4 text-lg text-muted">
          {aboutThirdPerson.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/resume" className="btn-secondary">Read the full resume</Link>
            <Link href="/pricing" className="btn-secondary">See pricing</Link>
          </div>
        </div>
        <dl className="card divide-y divide-line self-start">
          {quickFacts.map((f) => (
            <div key={f.label} className="grid grid-cols-[110px_1fr] gap-3 px-5 py-3 text-sm">
              <dt className="font-medium">{f.label}</dt>
              <dd className="text-muted">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
