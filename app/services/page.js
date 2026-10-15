import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata("Web Development, Mobile Apps & AI Automation Services", "Explore CryVon Tech services: business websites, mobile applications, e-commerce development, custom software, API integrations and AI automation.", "/services");

// app/services/page.js
import Services from "../components/Services";

export default function ServicesPage() {
  return (
    <>
      <main className="min-h-screen bg-slate-900 text-white p-8">
        <Services />
      </main>
    </>
  );
}
