import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata(
  "Careers at CryVon Tech",
  "Explore career opportunities with CryVon Tech across software development, design and technology. Learn about our team and application process.",
  "/careers",
);

// app/careers/page.js
import Careers from "../components/Careers";

export default function CareersPage() {
  return (
    <>
      <div className="min-h-screen text-white">
        <Careers />
      </div>
    </>
  );
}
