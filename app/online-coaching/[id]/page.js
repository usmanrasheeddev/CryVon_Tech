import Link from "next/link";
import { notFound } from "next/navigation";
import { courses } from "../../lib/websiteContent";
import { pageMetadata } from "../../lib/pageMetadata";
import { absoluteSiteUrl } from "../../lib/siteSeo";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map(({ id }) => ({ id }));
}

async function getCourse(params) {
  const { id } = await params;
  const course = courses.find((item) => item.id === id);
  if (!course) notFound();
  return course;
}

function description(course) {
  return `Explore ${course.title} online with CryVon Tech. ${course.duration} at ${course.intensity}. Review the syllabus, tools and learning outcomes.`;
}

export async function generateMetadata({ params }) {
  const course = await getCourse(params);
  return pageMetadata(course.title + " Course", description(course), "/online-coaching/" + course.id);
}

export default async function CoursePage({ params }) {
  const course = await getCourse(params);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: description(course),
    url: absoluteSiteUrl("/online-coaching/" + course.id),
    provider: { "@type": "Organization", name: "CryVon Tech", "@id": absoluteSiteUrl("/#organization") },
    educationalLevel: course.level,
    teaches: course.outcomes,
  };

  return (
    <article className="bg-slate-950 text-slate-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16">
        <Link href="/online-coaching" className="text-sm text-blue-300 hover:underline">← All online courses</Link>
        <header className="mt-10 border-b border-slate-800 pb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">{course.category} · Online coaching</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{course.title}</h1>
          <p className="mt-5 text-lg text-slate-300">{course.subtitle}</p>
        </header>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_21rem]">
          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-semibold">What you’ll learn</h2>
              <ol className="mt-5 divide-y divide-slate-800">
                {course.features.map((topic, i) => (
                  <li key={topic} className="flex gap-4 py-3 text-slate-200">
                    <span className="font-mono text-blue-300">{String(i + 1).padStart(2, "0")}</span>{topic}
                  </li>
                ))}
              </ol>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Learning outcomes</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-slate-300 marker:text-emerald-400">
                {course.outcomes.map((goal) => <li key={goal}>{goal}</li>)}
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Tools and technologies</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {course.technologies.map((tool) => <li key={tool} className="rounded-lg bg-slate-800 px-3 py-2 text-sm">{tool}</li>)}
              </ul>
            </section>
          </div>
          <aside className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold">Course overview</h2>
            <dl className="mt-5 space-y-5">
              {[["Level", course.level], ["Duration", course.duration], ["Weekly commitment", course.intensity]].map(([label, value]) => (
                <div key={label}><dt className="text-sm text-slate-400">{label}</dt><dd className="mt-1 font-medium">{value}</dd></div>
              ))}
            </dl>
            <p className="mt-6 border-t border-slate-700 pt-5 text-sm text-slate-300">Contact our team for fees, upcoming start dates or a free demo.</p>
            <Link href="/contact" className="mt-5 block rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold text-white hover:bg-blue-700">Ask about enrollment →</Link>
          </aside>
        </div>
      </div>
    </article>
  );
}
