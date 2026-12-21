import Link from "next/link";
import Image from "next/image";
import { teamData } from "../../lib/websiteContent";
import { absoluteSiteUrl } from "../../lib/siteSeo";

const person = teamData.leadership.find(member => member.profile === "/team/usman-rasheed");
const url = absoluteSiteUrl(person.profile);
const image = absoluteSiteUrl(person.image);
const title = "Usman Rasheed | Co-Founder of CryVon Tech";
const description = "Usman Rasheed is a co-founder of CryVon Tech in Gujranwala, Pakistan. His work focuses on web development and AI automation.";
const profiles = [person.social.linkedin, person.social.github];

export const metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  openGraph: { title, description, url, type: "profile", siteName: "CryVon Tech",
    images: [{ url: image, width: 1152, height: 1536, alt: person.name }] },
  twitter: { card: "summary_large_image", title, description, images: [image] }
};

const schema = {
  "@context": "https://schema.org", "@type": "ProfilePage", url, name: title,
  mainEntity: {
    "@type": "Person", "@id": url + "#person", name: person.name, url,
    image, description, jobTitle: person.role, sameAs: profiles,
    worksFor: { "@type": "Organization", "@id": absoluteSiteUrl("/#organization"), name: "CryVon Tech" }
  }
};

export default function UsmanProfile() {
  return (
    <article className="bg-slate-950 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-20">
        <Link className="text-sm text-blue-300 hover:underline" href="/team">← Meet the team</Link>
        <div className="mt-8 grid items-center gap-9 md:grid-cols-[2fr_3fr] md:gap-16">
          <Image src={person.image} width={1152} height={1536} priority unoptimized
            className="w-full rounded-2xl max-h-80 object-cover md:max-h-none"
            alt="Usman Rasheed, co-founder of CryVon Tech" />
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-blue-300">Gujranwala, Pakistan</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-7xl">{person.name}</h1>
            <p className="mt-4 text-2xl">Co-Founder at <Link className="text-blue-300 hover:underline" href="/">CryVon Tech</Link></p>
            <p className="mt-7 max-w-lg text-lg leading-8 text-slate-300">I work on web development and AI automation. At CryVon Tech, our team builds websites, online stores and software that helps businesses automate repetitive tasks.</p>
            <p className="mt-4 text-slate-300">I also study computer science at GIFT University, with an interest in data analytics and machine learning.</p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link href="/projects" className="rounded-full bg-blue-600 px-6 py-3 font-medium hover:bg-blue-700">Explore our work</Link>
              <a className="hover:underline" href={profiles[0]}>LinkedIn ↗</a>
              <a className="hover:underline" href={profiles[1]}>GitHub ↗</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
