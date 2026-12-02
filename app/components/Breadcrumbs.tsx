import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbList, jsonLd } from "@/lib/schema";

// Visible breadcrumbs + matching BreadcrumbList schema from one list.
export default function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <JsonLd json={jsonLd(breadcrumbList(items))} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-fg">{it.name}</span>
            ) : (
              <Link href={it.path} className="hover:text-fg underline-offset-4 hover:underline">{it.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
