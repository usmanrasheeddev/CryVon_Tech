import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "../../lib/projects";
import { pageMetadata } from "../../lib/pageMetadata";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return p ? pageMetadata(p.title, p.description, `/projects/${slug}`) : {};
}
export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <article className="shell">
      <header className="page-intro">
        <Link className="text-link" href="/projects">
          ← All projects
        </Link>
        <p className="eyebrow" style={{ marginTop: 35 }}>
          {p.kind} / {p.category}
        </p>
        <h1>{p.title.split(" |")[0]}</h1>
        <p>{p.description}</p>
        <div className="actions">
          {p.link && (
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
              data-track="project_view"
              data-detail={p.slug}
            >
              {p.link.includes("github.com") ? "View source" : "Visit project"}{" "}
              ↗
            </a>
          )}
          <Link
            className="text-link"
            href={`/contact?service=${p.category === "software" ? "software" : p.category === "ai" ? "ai" : "web"}`}
          >
            Build something like this ↗
          </Link>
        </div>
      </header>
      {p.image && (
        <Image
          className="case-hero"
          src={p.image}
          alt={`${p.title} overview`}
          width={1400}
          height={850}
          priority
        />
      )}
      <div className="case-grid">
        <section>
          <p className="eyebrow">{p.concept ? "THE CONCEPT" : "THE BRIEF"}</p>
          <h2>
            {p.concept
              ? "An idea worth exploring."
              : "From a need to a working experience."}
          </h2>
          <p>
            {p.concept
              ? `This concept explores ${p.description.toLowerCase()} It is not a delivered client project; scope and feasibility would be defined during discovery.`
              : p.fullDescription.replace(
                  "The system is built production-ready with strong typing, validations, CI/CD, and a scalable monorepo backend.",
                  "",
                )}
          </p>
          <h3>
            {p.concept ? "Potential capabilities" : "What the build includes"}
          </h3>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
        <aside>
          <p className="eyebrow">
            {p.concept ? "EXPLORATION" : "PROJECT DETAILS"}
          </p>
          <h3>{p.client}</h3>
          <p>{p.result}</p>
          <p className="eyebrow" style={{ marginTop: 30 }}>
            {p.concept ? "PROPOSED TECHNOLOGIES" : "TECHNOLOGIES"}
          </p>
          <div className="tag-list">
            {p.technologies.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </aside>
      </div>
      {p.screenshots && (
        <div className="case-gallery">
          {p.screenshots.slice(1, 3).map((src, i) => (
            <a
              href={src}
              key={src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${p.title} screenshot ${i + 2} full size`}
            >
              <Image
                src={src}
                alt={`${p.title} screenshot ${i + 2}`}
                width={900}
                height={600}
                sizes="(max-width:700px) 100vw, 50vw"
              />
            </a>
          ))}
        </div>
      )}
      <div className="final-cta">
        <h2>Your idea could be next.</h2>
        <Link className="button" href="/contact">
          Start a conversation ↗
        </Link>
      </div>
    </article>
  );
}
