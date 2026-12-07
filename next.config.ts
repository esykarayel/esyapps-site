import type { NextConfig } from "next";
// Static exports cannot execute Next redirects. Vercel executes the same 301s
// from vercel.json. Kept here for a future server-mode deployment, not enabled
// in export mode (enabling redirects with output:export is unsupported).
export const hostRedirects = [
  {
    source: "/:path*",
    has: [{ type: "host" as const, value: "www.esyapps.com" }],
    destination: "https://esyapps.com/:path*",
    statusCode: 301 as const,
  },
  {
    source: "/autonarrate/privacy",
    destination: "https://autonarrate.esyapps.com/privacy",
    statusCode: 301 as const,
  },
  {
    source: "/hyathlete/privacy",
    destination: "https://hyathlete.esyapps.com/app-privacy",
    statusCode: 301 as const,
  },
  {
    source: "/marpesia/privacy",
    destination: "https://marpesia.esyapps.com/app-privacy",
    statusCode: 301 as const,
  },
  {
    source: "/yumika/privacy",
    destination: "https://yumika.esyapps.com/privacy",
    statusCode: 301 as const,
  },
  {
    source: "/winkway/privacy",
    destination: "https://winkway.vercel.app/privacy-en",
    statusCode: 301 as const,
  },
];
const config: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: { unoptimized: true },
};
export default config;
