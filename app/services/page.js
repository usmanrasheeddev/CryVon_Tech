import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata(
  "Web Development, Mobile Apps & AI Automation Services",
  "Explore CryVon Tech services: business websites, mobile applications, e-commerce development, custom software, API integrations and AI automation.",
  "/services",
);

import Services from "../components/Services";
export default function Page() {
  return <Services />;
}
