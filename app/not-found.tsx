import Link from "next/link";
import { services } from "@/lib/services";
import { Mascot } from "./components/Mascot";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="wrap max-w-2xl py-24">
      <Mascot slug="hello" className="mascot mb-6 h-20 w-auto" />
      <p className="font-mono text-sm text-accent-text">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">This page doesn&apos;t exist</h1>
      <p className="mt-4 text-muted">It may have moved. These are the main pages:</p>
      <ul className="mt-6 space-y-2">
        <li><Link href="/" className="text-accent-text hover:underline">Home</Link></li>
        <li><Link href="/projects" className="text-accent-text hover:underline">Work: all projects</Link></li>
        <li><Link href="/services" className="text-accent-text hover:underline">Services</Link></li>
        <li><Link href="/pricing" className="text-accent-text hover:underline">Pricing</Link></li>
        <li><Link href="/resume" className="text-accent-text hover:underline">Resume</Link></li>
        {services.map((s) => (
          <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-accent-text hover:underline">{s.title}</Link></li>
        ))}
        <li><Link href="/#contact" className="text-accent-text hover:underline">Contact</Link></li>
      </ul>
    </main>
  );
}
