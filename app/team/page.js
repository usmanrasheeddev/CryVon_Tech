import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata("Meet Our Team", "Meet the CryVon Tech team building websites, mobile apps, custom software and AI solutions from Gujranwala, Pakistan.", "/team");

// app/team/page.js
import { Team } from "../components/Team";

export default function TeamPage() {
  return (
    <>
      <main className="min-h-screen bg-slate-900 text-white p-8">
        <Team />
      </main>
    </>
  );
}
