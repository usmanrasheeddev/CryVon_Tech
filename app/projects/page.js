import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata("Software Development Portfolio", "Explore CryVon Tech web development, mobile app and AI projects, including the RB Heaters e-commerce storefront for a Gujranwala business.", "/projects");

// app/projects/page.js
import Header from "../components/Header";
import ProjectsClient from "../components/ProjectsClient";

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-900 text-white p-8">
        <ProjectsClient />
      </main>
    </>
  );
}
