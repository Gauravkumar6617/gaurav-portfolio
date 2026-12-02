import { ogCard, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = site.brand;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({ eyebrow: site.name, title: site.title, subtitle: site.subline });
}
