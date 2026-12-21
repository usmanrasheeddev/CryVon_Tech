import type { MetadataRoute } from "next";
import { absoluteSiteUrl, PUBLIC_PATHS } from "./lib/siteSeo";

import { courses } from "./lib/websiteContent";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...PUBLIC_PATHS, ...courses.map(({ id }) => "/online-coaching/" + id)];
  return paths.map(path => ({ url: absoluteSiteUrl(path) }));
}
