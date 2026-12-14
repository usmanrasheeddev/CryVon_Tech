import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "../../lib/pageMetadata";
import { absoluteSiteUrl, ECOMMERCE_PATH } from "../../lib/siteSeo";

const title = "E-commerce Website Development in Gujranwala";
const description = "Build an online store with CryVon Tech: product catalogs, cash-on-delivery checkout and order management for Gujranwala businesses and brands across Pakistan.";
export const metadata = pageMetadata(title, description, ECOMMERCE_PATH);

const options = [
  ["Start with the essentials", "Publish your catalog with product photos, prices, and variants. Buyers can browse on their phones and place a cash-on-delivery order. Your team gets one place to review and update orders."],
  ["Keep WhatsApp for questions", "Use WhatsApp for sizing, availability, or help choosing a model. Let customers who are ready to buy place an order through the store, so your team doesn't have to copy every order out of chat."],
  ["Sell wholesale or online", "If you sell wholesale, start with a searchable catalog and a request-a-quote step instead of retail checkout. Online payments, delivery integrations, and stock syncing can be scoped separately."],
];

const faqs = [
  ["Can my website support cash on delivery?", "Yes. CryVon can build a COD checkout and an order dashboard. Tell us where you deliver and how your team confirms orders, so we can scope the right checkout."],
  ["Can you help if I already sell on WhatsApp or Instagram?", "Yes. A first version can put your product range and prices in one place while letting customers message you with questions. We'll discuss which steps should move to the website and which should stay in chat."],
  ["What will it cost and how long will it take?", "It depends on your catalog, product variants, payment options, delivery rules, and any system integrations. Share how you take orders now and what you need to launch; the team can then review scope before providing a quote and timeline."],
];

export default function EcommerceWebsiteDevelopment() {
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteSiteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Services", item: absoluteSiteUrl("/services") },
      { "@type": "ListItem", position: 3, name: "E-commerce website development", item: absoluteSiteUrl(ECOMMERCE_PATH) },
    ],
  };
  return (
    <main className="bg-slate-900 px-5 py-16 text-white sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-5xl space-y-16">
        <header>
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap gap-2 text-sm text-slate-300">
            <Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services" className="underline">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">E-commerce websites</span>
          </nav>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-sky-300">CryVon Tech · Pakistan</p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">Give customers a place to browse and order, and give your team one place to manage those orders. We build online stores for businesses in Gujranwala and across Pakistan.</p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link href="/contact" className="rounded-lg bg-sky-300 px-5 py-3 font-semibold text-slate-950 hover:bg-sky-200">Request a store quote</Link>
            <Link href="#rb-heaters" className="rounded-lg border border-slate-400 px-5 py-3 font-semibold">See the RB Heaters example</Link>
            <a href="https://wa.me/923044993095" className="rounded-lg border border-slate-400 px-5 py-3 font-semibold">Ask on WhatsApp</a>
          </div>
        </header>
        <section aria-labelledby="store-options">
          <h2 id="store-options" className="mb-5 text-3xl font-semibold">What should your store do first?</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {options.map(([heading, body]) => <article key={heading} className="rounded-xl border border-slate-700 bg-slate-800 p-5"><h3 className="text-xl font-semibold">{heading}</h3><p className="mt-2 leading-relaxed text-slate-200">{body}</p></article>)}
          </div>
        </section>
        <section id="rb-heaters" aria-labelledby="rb-heaters-title" className="scroll-mt-28 rounded-2xl border border-slate-700 bg-slate-800 p-6 sm:p-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-sky-300">Gujranwala portfolio example</p>
          <h2 id="rb-heaters-title" className="text-3xl font-semibold">RB Heaters: storefront, COD and order management</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-200">For Rehan Brothers, CryVon built an online storefront where customers could browse heaters and check out using cash on delivery. The order dashboard gave the store team a dedicated place to manage orders.</p>
          <Image src="/rb-heaters-storefront.jpg" width={1265} height={712} sizes="(max-width: 768px) 90vw, 850px" alt="RB Heaters online storefront built by CryVon Tech" className="mt-5 h-auto w-full max-w-3xl rounded-xl" />
          <Link href="/projects" className="mt-5 inline-block font-medium text-sky-300 underline underline-offset-4">See more CryVon projects</Link>
        </section>
        <section aria-labelledby="store-faq">
          <h2 id="store-faq" className="mb-5 text-3xl font-semibold">Questions about building your store</h2>
          {faqs.map(([heading, body]) => <div key={heading} className="border-t border-slate-700 py-4"><h3 className="text-xl font-semibold">{heading}</h3><p className="mt-2 max-w-3xl leading-relaxed text-slate-200">{body}</p></div>)}
          <p className="mt-6 max-w-2xl text-slate-200">When you get in touch, tell us what you sell, roughly how many products you want online, and how you currently take orders.</p>
          <Link href="/contact" className="mt-4 inline-block rounded-lg bg-sky-300 px-5 py-3 font-semibold text-slate-950 hover:bg-sky-200">Tell us about your store</Link>
        </section>
      </div>
    </main>
  );
}
