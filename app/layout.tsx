import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/shared/Navbar";
import WhatsAppButton from "./components/shared/WhatsAppButton";
import { SITE_URL, site } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: site.metaTitle,
    template: "%s | Gaurav Kumar",
  },
  description: site.metaDescription,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Gaurav Kumar",
    title: site.metaTitle,
    description: site.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: site.metaTitle,
    description: site.metaDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${jakarta.className} bg-[#0a0a0a] text-white antialiased`}>
        <Navbar />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
