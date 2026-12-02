import { testimonials } from "@/lib/site";

// Hidden until at least one testimonial in lib/site.ts is filled in.
export default function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section id="testimonials" className="scroll-mt-24">
      <h2 className="text-4xl font-bold tracking-tight mb-8">WHAT CLIENTS SAY</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t) => (
          <figure key={t.name} className="bg-zinc-900 border border-zinc-800 rounded-[24px] p-7">
            <blockquote className="text-zinc-200 leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="font-bold text-white">{t.name}</span>
              <span className="text-zinc-400"> · {t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
