import type { NextConfig } from "next";
import { stemItems } from "./src/lib/stem";
import { mainUrl, stemUrl } from "./src/lib/urls";

const stemHost = [{ type: "host" as const, value: new URL(stemUrl).hostname }];
const stemSlugs = stemItems.map((i) => i.slug).join("|");

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // STEM host: tidy addresses, and send main-site pages back to the main site.
      { source: "/stem", has: stemHost, destination: "/", permanent: true },
      { source: "/stem/:slug([a-z0-9-]+)", has: stemHost, destination: "/:slug", permanent: true },
      {
        source: "/:page(about|contact|partners|products|projects|services|shop)/:rest*",
        has: stemHost,
        destination: `${mainUrl}/:page/:rest*`,
        permanent: false,
      },
      // Main host: the STEM range moved to its own address.
      { source: "/stem", missing: stemHost, destination: stemUrl, permanent: true },
      {
        source: "/stem/:slug",
        missing: stemHost,
        destination: `${stemUrl}/:slug`,
        permanent: true,
      },
      {
        source: `/shop/:slug(${stemSlugs})`,
        missing: stemHost,
        destination: `${stemUrl}/:slug`,
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // One segment without a dot, so /_next, /images and icons pass through.
        { source: "/:slug([a-z0-9-]+)", has: stemHost, destination: "/stem/:slug" },
        // Last, because rules run in order and /stem would match the one above.
        { source: "/", has: stemHost, destination: "/stem" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
