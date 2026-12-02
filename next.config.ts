import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      // Permanently send the public Vercel URL to the primary domain so Google
      // consolidates ranking signals on wasifsaeed.com.
      {
        source: "/:path*",
        has: [{ type: "host", value: "wasif-portfolio-ebon.vercel.app" }],
        destination: "https://wasifsaeed.com/:path*",
        permanent: true,
      },
      // The old resume file name, so links already shared still work.
      {
        source: "/WasifSaeed_Updated_ML_AI_Resume.pdf",
        destination: "/WasifSaeed_Resume.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
