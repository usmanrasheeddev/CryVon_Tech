import Link from "next/link";
const services = [
  {
    key: "web",
    number: "01",
    title: "Web experiences",
    description:
      "A digital front door that feels like your brand and helps people take the next step.",
    items: [
      "Business websites & landing pages",
      "E-commerce storefronts & checkout",
      "Responsive UI and UX design",
      "Website improvements & integrations",
    ],
  },
  {
    key: "software",
    number: "02",
    title: "Custom software",
    description:
      "Purpose-built tools that fit your workflows, connect your data and simplify everyday work.",
    items: [
      "Business dashboards & admin tools",
      "Custom web applications",
      "API design & system integrations",
      "Mobile application development",
    ],
  },
  {
    key: "ai",
    number: "03",
    title: "AI & automation",
    description:
      "Practical automation with a clear purpose, useful integrations and human review where it matters.",
    items: [
      "Workflow and process automation",
      "AI-assisted support experiences",
      "Knowledge search & document workflows",
      "Integration with your existing tools",
    ],
  },
];
export default function Services() {
  return (
    <div className="shell section-end">
      <header className="page-intro">
        <p className="eyebrow">WHAT WE DO</p>
        <h1>
          Complex challenges.
          <br />
          <span className="gradient-text">Thoughtful solutions.</span>
        </h1>
        <p>
          From a better website to a smarter workflow, we bring design and
          development together around your business.
        </p>
      </header>
      {services.map((s) => (
        <section className="service-detail" key={s.key}>
          <div>
            <p className="eyebrow">{s.number} / CAPABILITY</p>
            <h2>{s.title}</h2>
            <p className="intro">{s.description}</p>
            <Link
              className="text-link"
              href={`/contact?service=${s.key}`}
              data-track="service_select"
              data-detail={s.key}
            >
              Let’s discuss your {s.key === "ai" ? "workflow" : "project"} ↗
            </Link>
          </div>
          <ul>
            {s.items.map((i) => (
              <li key={i}>
                {i}
                <span>↗</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="demo-panel" style={{ marginTop: 60 }}>
        <div>
          <p className="eyebrow">ALREADY HAVE A PRODUCT?</p>
          <h2>
            Make what’s next
            <br />
            work with what’s there.
          </h2>
        </div>
        <div>
          <p>
            We can assess your existing codebase and prioritize UI,
            functionality and performance improvements within your current
            structure.
          </p>
          <Link className="button" href="/contact?service=other">
            Talk through your challenge ↗
          </Link>
        </div>
      </section>
    </div>
  );
}
