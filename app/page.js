import { pageMetadata } from "./lib/pageMetadata";
export const metadata = pageMetadata(
  "Web, Mobile App & AI Development",
  "CryVon Tech is an online agency building websites, mobile apps, e-commerce stores, custom software and AI automation for businesses worldwide.",
  "/",
);

import Hero from "./components/Hero";
export default function Home() {
  return <Hero />;
}
