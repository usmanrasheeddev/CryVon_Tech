import type { MetadataRoute } from "next";
import { absoluteSiteUrl, PUBLIC_PATHS } from "./lib/siteSeo";

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.map(path => ({ url: absoluteSiteUrl(path) }));
}
