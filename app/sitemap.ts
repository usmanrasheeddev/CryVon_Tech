import type { MetadataRoute } from "next";
import { projects } from "./lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/services",
    "/projects",
    "/tech",
    "/team",
    "/careers",
    "/online-coaching",
    "/contact",
    ...projects.map((p) => `/projects/${p.slug}`),
  ].map((path) => ({
    url: `https://www.cryvon.tech${path || "/"}`,
  }));
}
