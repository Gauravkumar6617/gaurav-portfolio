import { ImageResponse } from "next/og";
import { site } from "./site";

export const ogSize = { width: 1200, height: 630 };

// One OG card design for the site and every project.
export function ogCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#fafaf9", color: "#0f172a", borderTop: "16px solid #4f46e5" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#4338ca", fontWeight: 600 }}>{eyebrow}</div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, marginTop: 20, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 34, color: "#475569", marginTop: 28, lineHeight: 1.3 }}>{subtitle}</div>
        </div>
        <div style={{ fontSize: 26, color: "#475569" }}>{site.brand}</div>
      </div>
    ),
    ogSize,
  );
}
