import type { NextConfig } from "next";
import { PUBLIC_PATHS, SITE_ORIGIN } from "./app/lib/siteSeo";

const nextConfig: NextConfig = {
  async redirects() {
    // Redirect public pages only, so existing admin sessions and API calls are unaffected.
    return [...PUBLIC_PATHS, "/robots.txt", "/sitemap.xml"].map(path => ({
      source: path,
      has: [{ type: "host", value: String.raw`www\.getcryvon\.tech` }],
      destination: SITE_ORIGIN + path,
      permanent: true,
    }));
  },
  turbopack: { root: process.cwd() },
};

export default nextConfig;
