import { Globe, ArrowUpRight, Flame } from "lucide-react";
import { site, filled, freelanceProfiles } from "@/lib/site";
import { projects } from "@/lib/projects";

export default function Hero() {
  const availability = [site.availability, site.timezone].filter(filled).join(" · ");

  return (
    <section id="hero" className="w-full pb-8">
      <div className="mb-10">
        {/* clamp() keeps the longest word ("AUTOMATION") inside the column at every width */}
        <h1 className="text-[clamp(2.25rem,6.5vw,5rem)] font-black tracking-tighter leading-[0.95] uppercase mb-6 break-words">
          Python Backend &amp;{" "}
          <span className="text-zinc-500">AI Automation Developer</span>
        </h1>
        <p className="text-orange-500 font-bold tracking-wide text-lg md:text-xl mb-4">
          {site.subline}
        </p>
        <p className="text-zinc-300 text-lg md:text-xl max-w-2xl leading-relaxed">
          {site.offer}
        </p>

        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href="#contact"
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold px-7 py-4 rounded-2xl hover:from-orange-600 hover:to-red-600 transition"
          >
            Hire me
          </a>
          <a
            href="#projects"
            className="border border-zinc-700 text-white font-bold px-7 py-4 rounded-2xl hover:border-orange-500 transition"
          >
            View my work
          </a>
        </div>

        {freelanceProfiles.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <span className="text-zinc-400 text-sm">Hire me on:</span>
            {freelanceProfiles.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold border border-zinc-800 rounded-full px-4 py-1.5 text-zinc-300 hover:text-white hover:border-orange-500 transition"
              >
                {p.name}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-8 border-t border-zinc-800 pt-10 pb-12">
        <div>
          <span className="text-5xl md:text-6xl xl:text-7xl font-bold block">{site.yearsExperience}</span>
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 mt-3 font-black">
            Years of <br /> Experience
          </p>
        </div>
        <div>
          <span className="text-5xl md:text-6xl xl:text-7xl font-bold block">{projects.length}</span>
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 mt-3 font-black">
            Projects <br /> Built
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <a
          href="#contact"
          className="bg-gradient-to-br from-[#ff4d3a] to-[#ff3a22] p-7 rounded-[32px] min-h-[220px] flex flex-col justify-between group relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/40 hover:-translate-y-2"
        >
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-5">
              <Globe size={28} className="text-white" />
            </div>
            <h2 className="text-xl md:text-2xl font-black text-white leading-tight">
              Open for Collaborative <br /> &amp; Global Projects
            </h2>
            <p className="text-white/90 mt-3 text-sm font-medium">Let&apos;s build something epic.</p>
          </div>
          <div className="relative z-10 self-end p-3 bg-white/20 rounded-full group-hover:bg-white transition-all duration-300">
            <ArrowUpRight size={20} className="text-white group-hover:text-[#ff4d3a]" />
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
        </a>

        <a
          href="#contact"
          className="bg-gradient-to-br from-[#b4ff39] to-[#9ef535] p-7 rounded-[32px] min-h-[220px] text-black flex flex-col justify-between group relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-lime-500/40 hover:-translate-y-2"
        >
          <div className="relative z-10">
            <div className="w-12 h-12 bg-black/10 rounded-xl flex items-center justify-center mb-5">
              <Flame size={28} className="text-black" />
            </div>
            <h2 className="text-xl md:text-2xl font-black text-black leading-tight">
              Available for <br /> freelance projects
            </h2>
            <p className="text-black/75 mt-3 text-sm font-medium">{availability}</p>
          </div>
          <div className="relative z-10 self-end p-3 bg-black/10 rounded-full group-hover:bg-black transition-all duration-300">
            <ArrowUpRight size={20} className="text-black group-hover:text-[#b4ff39]" />
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
        </a>
      </div>
    </section>
  );
}
