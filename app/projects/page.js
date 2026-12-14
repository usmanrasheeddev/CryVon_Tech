import Link from "next/link";
import { ECOMMERCE_PATH } from "../lib/siteSeo";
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
        <p className="mx-auto mt-12 max-w-5xl text-slate-200">
          Planning a store like RB Heaters? <Link href={ECOMMERCE_PATH} className="font-medium text-sky-300 underline underline-offset-4">See how we build e-commerce websites</Link>.
        </p>
      </main>
    </>
  );
}
