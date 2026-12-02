const steps = ["Free 15-min call", "Fixed scope & quote", "Weekly updates", "Handover with docs"];

export default function HowIWork() {
  return (
    <section id="how-i-work" className="scroll-mt-24">
      <h2 className="text-4xl font-bold tracking-tight mb-8">HOW I WORK</h2>
      <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {steps.map((s, i) => (
          <li key={s} className="border border-zinc-800 rounded-2xl p-5 flex items-center gap-4">
            <span className="text-orange-500 font-black text-3xl">{i + 1}</span>
            <span className="font-bold">{s}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
