import { pageMetadata } from "../lib/pageMetadata";
export const metadata = pageMetadata("Contact Our Team", "Discuss your website, mobile app, e-commerce or AI automation project with CryVon Tech. Our online development agency serves businesses worldwide.", "/contact");

// app/contact/page.js
import Contact from "../components/Contact";

export default function ContactPage() {
  return (
    <>
      <main className="min-h-screen bg-slate-900 text-white p-8">
        <Contact />
      </main>
    </>
  );
}
