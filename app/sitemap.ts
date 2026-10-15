import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/projects", "/tech", "/team", "/careers", "/online-coaching", "/contact"].map(path => ({
    url: `https://www.cryvon.tech${path || "/"}`,
  }));
}
