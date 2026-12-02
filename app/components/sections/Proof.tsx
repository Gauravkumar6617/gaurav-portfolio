import { proof } from "@/lib/site";

export default function Proof() {
  return (
    <section aria-label="Proof" className="wrap">
      <dl className="card grid grid-cols-2 divide-line md:grid-cols-5 md:divide-x">
        {proof.map((p) => (
          <div key={p.label} className="flex flex-col-reverse gap-1 p-5 last:col-span-2 md:last:col-span-1">
            <dt className="text-sm text-muted">{p.label}</dt>
            <dd className="font-mono text-2xl font-semibold tracking-tight">{p.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
