import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

const socialLinks = [
  { name: "LinkedIn", url: site.links.linkedin },
  { name: "GitHub", url: site.links.github },
  { name: "Email", url: `mailto:${site.links.email}` },
];

export default function Footer() {
  return (
    <footer className="w-full mt-40 pb-12 border-t border-zinc-800">
      <div className="pt-12 flex flex-col gap-12">
        <div className="flex justify-between items-end">
          <p className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-500 uppercase leading-[0.8]">
            Gaurav <br /> Kumar
          </p>
          <a
            href="#top"
            className="group flex flex-col items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Back to Top</span>
            <span className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-black transition-all">
              <ArrowUpRight className="-rotate-45" size={24} aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-8 border-t border-zinc-900 gap-6">
          <p className="text-zinc-400 text-sm italic">© 2026 Gaurav Kumar — {site.title}</p>
          <div className="flex gap-8">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest font-bold text-zinc-400 hover:text-orange-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
