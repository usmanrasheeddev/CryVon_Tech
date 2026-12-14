import Link from "next/link";
import { ECOMMERCE_PATH } from "../lib/siteSeo";
import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata("Web Development, Mobile Apps & AI Automation Services", "Explore CryVon Tech services: business websites, mobile applications, e-commerce development, custom software, API integrations and AI automation.", "/services");

// app/services/page.js
import Services from "../components/Services";

export default function ServicesPage() {
  return (
    <>
      <main className="min-h-screen bg-slate-900 text-white p-8">
        <Services />
        <section aria-labelledby="storefront-service" className="mx-auto mt-16 max-w-5xl rounded-2xl border border-blue-400/30 bg-slate-800 p-6 sm:p-8">
          <h2 id="storefront-service" className="text-2xl font-semibold">Sell online without managing orders in chat</h2>
          <p className="mt-3 max-w-2xl text-slate-200">See how a product catalog, cash-on-delivery checkout and order dashboard can work together for your business.</p>
          <Link href={ECOMMERCE_PATH} className="mt-4 inline-block font-medium text-sky-300 underline underline-offset-4">Explore e-commerce website development</Link>
        </section>
      </main>
    </>
  );
}
