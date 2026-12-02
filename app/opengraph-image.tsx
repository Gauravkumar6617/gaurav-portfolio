import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0a",
          color: "white",
          borderLeft: "24px solid #f97316",
        }}
      >
        <div style={{ fontSize: 40, color: "#f97316", fontWeight: 700 }}>{site.name}</div>
        <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1.05, marginTop: 24, letterSpacing: -2 }}>
          {site.title}
        </div>
        <div style={{ fontSize: 40, color: "#a1a1aa", marginTop: 32 }}>{site.subline}</div>
      </div>
    ),
    size,
  );
}
