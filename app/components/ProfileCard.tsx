import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Flame, Mail, CalendarDays, FileDown } from "lucide-react";
import { WhatsAppIcon } from "./shared/WhatsAppButton";
import { site, filled, whatsappUrl } from "@/lib/site";
import profile from "@/public/profile.png";

const hasResume = existsSync(path.join(process.cwd(), "public", site.resumePath));

const iconLink =
  "flex flex-col justify-center items-center gap-1 py-3 rounded-2xl bg-zinc-100 text-zinc-700 text-xs font-semibold transition-all duration-300 hover:text-white hover:shadow-md group";

export const ProfileCard = () => (
  <aside className="h-full">
    <div className="lg:sticky lg:top-10 h-fit bg-gradient-to-br from-white to-zinc-50 rounded-[32px] p-8 text-black shadow-2xl flex flex-col items-center border border-zinc-200">
      <div className="relative w-40 aspect-square rounded-full lg:w-full lg:aspect-[3/4] lg:rounded-[24px] overflow-hidden bg-gradient-to-br from-orange-100 to-red-100 mb-6 lg:mb-8 border-2 border-orange-200">
        <Image
          src={profile}
          alt="Gaurav Kumar"
          fill
          priority
          sizes="(min-width: 1024px) 360px, 160px"
          className="object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

      <h2 className="text-4xl font-black mb-3 tracking-tight text-center">{site.name}</h2>

      <div className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-full mb-6 border border-orange-100">
        <Flame size={16} className="text-orange-700 animate-pulse" fill="currentColor" />
        <span className="text-sm font-bold text-orange-700">Available for freelance work</span>
      </div>

      <p className="text-center text-zinc-600 font-medium text-[15px] leading-relaxed mb-8 max-w-xs">
        {site.title}
        <br />
        {site.subline}
      </p>

      <div className="grid grid-cols-3 gap-3 w-full mb-4">
        <a href={site.links.github} target="_blank" rel="noopener noreferrer" className={`${iconLink} hover:bg-zinc-900`}>
          <svg aria-hidden="true" className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          GitHub
        </a>
        <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={`${iconLink} hover:bg-blue-600`}>
          <svg aria-hidden="true" className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          LinkedIn
        </a>
        <a href={`mailto:${site.links.email}`} className={`${iconLink} hover:bg-red-500`}>
          <Mail size={20} aria-hidden="true" className="group-hover:scale-110 transition-transform" />
          Email
        </a>
      </div>

      {filled(site.links.booking) && (
        <a
          href={site.links.booking}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-4 mb-3 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-sm hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg shadow-orange-500/20"
        >
          <CalendarDays size={18} aria-hidden="true" />
          Book a call
        </a>
      )}
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-4 mb-3 rounded-2xl bg-[#25D366] text-black font-bold text-sm hover:brightness-95 transition-all duration-300"
        >
          <WhatsAppIcon />
          Chat on WhatsApp
        </a>
      )}
      {hasResume && (
        <a
          href={site.resumePath}
          download
          className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-zinc-300 text-zinc-800 font-bold text-sm hover:bg-zinc-900 hover:text-white transition-all duration-300"
        >
          <FileDown size={18} aria-hidden="true" />
          Download resume
        </a>
      )}
    </div>
  </aside>
);
