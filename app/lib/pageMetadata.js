import { absoluteSiteUrl } from "./siteSeo";

export function pageMetadata(title, description, path) {
  const url = absoluteSiteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "CryVon Tech", title, description, url },
    twitter: { card: "summary", title, description },
  };
}
