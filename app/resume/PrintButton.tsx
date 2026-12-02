"use client";

import { Download } from "lucide-react";

// The browser's own "Save as PDF" — one source of truth, no stale PDF to keep in sync.
export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-primary print:hidden">
      <Download size={16} aria-hidden="true" />
      Download PDF
    </button>
  );
}
