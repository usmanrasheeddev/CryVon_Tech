export function pageMetadata(title, description, path) {
  const url = `https://getcryvon.tech${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "CryVon Tech", title, description, url },
    twitter: { card: "summary", title, description },
  };
}
