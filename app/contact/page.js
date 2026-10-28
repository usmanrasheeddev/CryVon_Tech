import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata(
  "Contact Our Team",
  "Discuss your website, mobile app, e-commerce or AI automation project with CryVon Tech. Our online development agency serves businesses worldwide.",
  "/contact",
);

import Contact from "../components/Contact";
export default function Page() {
  return <Contact />;
}
