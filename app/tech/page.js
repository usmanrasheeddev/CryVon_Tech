import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata("Our Technology Stack", "Explore the technologies CryVon Tech uses to build web applications, mobile apps, backend systems and AI solutions.", "/tech");

// app/tech/page.js
import Tech from "../components/Tech";

export default function TechPage() {
  return (
    <>
      <main className="min-h-screen bg-slate-900 text-white p-8">
        <Tech />
      </main>
    </>
  );
}
