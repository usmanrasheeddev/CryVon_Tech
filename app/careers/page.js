import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata("Careers at CryVon Tech", "Explore career opportunities with CryVon Tech across software development, design and technology. Learn about our team and application process.", "/careers");

// app/careers/page.js
import Careers from "../components/Careers";

export default function CareersPage() {
  return (
    <>
      <main className="min-h-screen bg-slate-900 text-white p-8">
        <Careers />
      </main>
    </>
  );
}
