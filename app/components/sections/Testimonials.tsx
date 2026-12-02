import { testimonials } from "@/lib/site";

// Hidden until at least one testimonial in lib/site.ts is filled in.
export default function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section id="testimonials" className="wrap reveal py-16 md:py-24">
      <h2 className="h2">What clients say</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name} className="card p-6">
            <blockquote className="text-lg">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm text-muted">
              <span className="font-semibold text-fg">{t.name}</span> · {t.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
