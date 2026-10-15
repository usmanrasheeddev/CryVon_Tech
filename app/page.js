import { pageMetadata } from "./lib/pageMetadata";
export const metadata = pageMetadata("Web, Mobile App & AI Development", "CryVon Tech is an online agency building websites, mobile apps, e-commerce stores, custom software and AI automation for businesses worldwide.", "/");

// app/page.js
import Hero from "./components/Hero";
// import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <main className="bg-slate-900 text-white">
        <Hero />
      </main>
  {/* <Footer /> */}
    </>
  );
}
