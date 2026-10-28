import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata(
  "Meet Our Team",
  "Meet the CryVon Tech team building websites, mobile apps, custom software and AI solutions from Gujranwala, Pakistan.",
  "/team",
);

import { Team } from "../components/Team";
export default function Page() {
  return <Team />;
}
