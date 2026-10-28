import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata(
  "Software Development Portfolio",
  "Explore CryVon Tech web development, mobile app and AI projects, including the RB Heaters e-commerce storefront for a Gujranwala business.",
  "/projects",
);

import ProjectsClient from "../components/ProjectsClient";
export default function Page() {
  return <ProjectsClient />;
}
