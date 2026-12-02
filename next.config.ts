import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  // Old database ids → slugs, so already-shared/indexed links keep working.
  async redirects() {
    return [
      { source: "/projects/7", destination: "/projects/blogbyte", permanent: true },
      { source: "/projects/8", destination: "/projects/relieftrace", permanent: true },
      { source: "/projects/9", destination: "/projects/magebroker", permanent: true },
    ];
  },
};

export default nextConfig;
