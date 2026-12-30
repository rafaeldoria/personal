import type { NextConfig } from "next";
import { defaultLocale, localeCookie } from "./src/i18n/config";

/** Every path without a locale prefix, except Next.js internals and files. */
const unprefixed = "/:path((?!_next/|(?:en|pt)(?:/|$)|.*\\.).+)";

const prefersPortuguese = { type: "cookie", key: localeCookie, value: "pt" } as const;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Visitors who chose Portuguese get it again on their next visit.
  async redirects() {
    return [
      { source: "/", has: [prefersPortuguese], destination: "/pt", permanent: false },
      { source: unprefixed, has: [prefersPortuguese], destination: "/pt/:path", permanent: false },
    ];
  },

  // English is served without a prefix. Vercel turns the client navigations to /about into /about.rsc
  // before the default rewrites run, and /[lang] would take "about" as a language. beforeFiles runs earlier.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: `/${defaultLocale}` },
        { source: unprefixed, destination: `/${defaultLocale}/:path` },
      ],
    };
  },

  // Safari keeps cookies written by JavaScript for 7 days. Sending the cookie from the server keeps it for a year.
  async headers() {
    return [
      {
        source: "/pt/:path*",
        has: [prefersPortuguese],
        missing: [{ type: "header", key: "rsc" }],
        headers: [{ key: "Set-Cookie", value: `${localeCookie}=pt; Path=/; Max-Age=31536000; SameSite=Lax` }],
      },
    ];
  },
};

export default nextConfig;
