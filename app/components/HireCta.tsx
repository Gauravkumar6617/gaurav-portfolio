import Link from "next/link";
import { Mascot } from "./Mascot";

// Closing call to action on service and project pages.
export default function HireCta({ title }: { title: string }) {
  return (
    <div className="card mt-14 flex items-center gap-6 p-6">
      <div className="flex-1">
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-muted">New build or maintenance of an existing system. Free 15-minute call, then a fixed scope and quote. Price is negotiable.</p>
        <Link href="/#contact" className="btn-primary mt-4">Hire me</Link>
      </div>
      <Mascot slug="hello" className="mascot hidden h-24 w-auto sm:block" />
    </div>
  );
}
