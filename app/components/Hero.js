"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { featuredProjects } from "../lib/projects";
import { trackEvent } from "../lib/analytics";
const steps = [
  [
    "Discover",
    "We start with your users, business goals and the problem worth solving.",
  ],
  [
    "Design",
    "Clear journeys and a visual direction you can review before development.",
  ],
  [
    "Build",
    "Working features, regular feedback and integrations that fit your operations.",
  ],
  [
    "Launch",
    "Testing, deployment and a clear handover, with support scoped to your needs.",
  ],
];
export default function Hero() {
  const [active, setActive] = useState(0),
    [step, setStep] = useState(0),
    [demo, setDemo] = useState(false),
    [scenario, setScenario] = useState("New project inquiry");
  const project = featuredProjects[active];
  return (
    <div className="experience">
      <section className="shell hero-section">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> DIGITAL PRODUCTS. HUMAN AMBITION.
          </p>
          <h1>
            Your next
            <br />
            big move.
            <br />
            <span className="gradient-text">Built right.</span>
          </h1>
          <p className="intro">
            Websites, custom software and practical AI automation. We turn your
            next idea into something people love to use.
          </p>
          <div className="actions">
            <Link className="button" href="/contact">
              Let’s build something <span>↗</span>
            </Link>
            <Link className="text-link" href="#selected-work">
              Explore our work ↓
            </Link>
          </div>
          <p className="microcopy">
            Clear scope. Thoughtful design. Built together.
          </p>
        </div>
        <div className="hero-visual">
          <div className="orbit-label">IDEA → DESIGN → DEVELOPMENT</div>
          <div className="browser-card">
            <div className="browser-bar">
              <span>● ● ●</span>
              <span>{project.title.split(" |")[0]}</span>
              <span>↗</span>
            </div>
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Explore ${project.title}`}
            >
              <Image
                src={project.image}
                alt={`${project.title} website preview`}
                width={1000}
                height={700}
                priority
                className="hero-project-image"
              />
            </Link>
            <div className="preview-caption">
              <div>
                <span className="eyebrow">IN THE STUDIO / 0{active + 1}</span>
                <h3>{project.title.split(" |")[0]}</h3>
              </div>
              <Link
                href={`/projects/${project.slug}`}
                className="round-link"
                aria-label="View project"
              >
                ↗
              </Link>
            </div>
          </div>
          <div
            className="project-switcher"
            aria-label="Featured project selector"
          >
            {featuredProjects.map((p, i) => (
              <button
                key={p.id}
                aria-pressed={active === i}
                onClick={() => {
                  setActive(i);
                  trackEvent("project_preview", p.slug);
                }}
              >
                <span>0{i + 1}</span> {p.title.split(" |")[0]}
              </button>
            ))}
          </div>
          <div className="floating-note">
            <span className="status-dot" /> From possibility to product.
          </div>
        </div>
      </section>
      <div className="capability-strip">
        <div className="shell">
          WEB EXPERIENCES <span>✳</span> CUSTOM SOFTWARE <span>✳</span> AI &
          AUTOMATION <span>✳</span> DESIGN THAT CONNECTS
        </div>
      </div>
      <section className="shell section" id="selected-work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2>
              Ideas out in
              <br />
              <span className="muted">the real world.</span>
            </h2>
          </div>
          <Link className="text-link" href="/projects">
            All projects ↗
          </Link>
        </div>
        <div className="work-grid">
          {featuredProjects.map((p, i) => (
            <Link
              className={`work-card work-${i}`}
              href={`/projects/${p.slug}`}
              key={p.id}
            >
              <div className="work-image">
                <Image
                  src={p.image}
                  alt={`${p.title} interface`}
                  width={900}
                  height={600}
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </div>
              <div className="work-caption">
                <div>
                  <p className="eyebrow">
                    {p.kind} /{" "}
                    {p.category === "web"
                      ? "WEB EXPERIENCE"
                      : "CUSTOM SOFTWARE"}
                  </p>
                  <h3>{p.title.split(" |")[0]}</h3>
                  <p>{p.description}</p>
                </div>
                <span className="round-link">↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section service-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / WHAT WE DO</p>
              <h2>
                The right tech.
                <br />
                <span className="muted">For your next chapter.</span>
              </h2>
            </div>
            <p className="section-aside">
              One team connecting strategy, design and development, from the
              first sketch to the final interaction.
            </p>
          </div>
          <div className="service-grid">
            {[
              [
                "↗",
                "Web experiences",
                "Fast, intuitive websites and online stores that turn curiosity into action.",
                "web",
              ],
              [
                "⌘",
                "Custom software",
                "Dashboards, platforms and business tools built around the way you work.",
                "software",
              ],
              [
                "✳",
                "AI & automation",
                "Connect your tools, streamline repetitive work and make information easier to use.",
                "ai",
              ],
            ].map(([icon, title, description, key], i) => (
              <Link
                href={`/contact?service=${key}`}
                className="service-card"
                key={key}
                data-track="service_select"
                data-detail={key}
              >
                <div className="service-top">
                  <span className="service-icon">{icon}</span>
                  <span>0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="text-link">Explore the possibilities ↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="shell section process-grid">
        <div>
          <p className="eyebrow">03 / HOW WE WORK</p>
          <h2>
            No mystery.
            <br />
            <span className="muted">Just momentum.</span>
          </h2>
          <p className="intro">
            You stay involved at every stage. Clear decisions, visible progress
            and a shared destination.
          </p>
          <div className="process-tabs" aria-label="Our process">
            {steps.map(([name], i) => (
              <button
                key={name}
                aria-pressed={step === i}
                onClick={() => setStep(i)}
              >
                <span>0{i + 1}</span>
                {name}
                <span>↗</span>
              </button>
            ))}
          </div>
        </div>
        <div className="process-panel" aria-live="polite">
          <span className="giant-number">0{step + 1}</span>
          <div>
            <p className="eyebrow">FROM FIRST CONVERSATION TO LAUNCH</p>
            <h3>{steps[step][0]}</h3>
            <p>{steps[step][1]}</p>
          </div>
        </div>
      </section>
      <section className="shell section">
        <div className="demo-panel">
          <div>
            <p className="eyebrow">A LITTLE LESS BUSYWORK</p>
            <h2>
              See a workflow
              <br />
              <span className="gradient-text">click into place.</span>
            </h2>
            <p>
              Explore how an inquiry could move from your inbox to an organized
              project brief.
            </p>
            <p className="microcopy">
              Interactive example only. No AI request or external data is sent.
            </p>
          </div>
          <div className="demo-console">
            <label htmlFor="demo-scenario">Choose an example</label>
            <select
              id="demo-scenario"
              value={scenario}
              onChange={(e) => {
                setScenario(e.target.value);
                setDemo(false);
              }}
            >
              <option>New project inquiry</option>
              <option>Customer support request</option>
            </select>
            <button
              className="button"
              onClick={() => {
                setDemo(true);
                trackEvent("demo_run", scenario);
              }}
            >
              Run sample workflow ↗
            </button>
            <div className="workflow-result" aria-live="polite">
              {demo ? (
                <>
                  <p>✓ Request captured</p>
                  <p>
                    ✓{" "}
                    {scenario === "New project inquiry"
                      ? "Tagged: new business opportunity"
                      : "Tagged: customer support"}
                  </p>
                  <p>
                    ✓{" "}
                    {scenario === "New project inquiry"
                      ? "Draft brief prepared for team review"
                      : "Draft response queued for human review"}
                  </p>
                </>
              ) : (
                <p>Your sample workflow will appear here.</p>
              )}
            </div>
            <Link className="text-link" href="/contact?service=ai">
              Build a workflow for my business ↗
            </Link>
          </div>
        </div>
      </section>
      <section className="shell section faq-grid">
        <div>
          <p className="eyebrow">GOOD QUESTIONS</p>
          <h2>
            A little clarity
            <br />
            <span className="muted">before we start.</span>
          </h2>
        </div>
        <div>
          {[
            [
              "What can you help us build?",
              "Business websites, e-commerce experiences, custom software, dashboards and AI-assisted workflows. We’ll help define the right scope for your goals.",
            ],
            [
              "How much does a project cost?",
              "Pricing depends on scope, integrations and complexity. Share your idea and budget range so we can propose a realistic approach.",
            ],
            [
              "Can you improve an existing product?",
              "Yes. We can review your current experience, identify priorities and agree on focused improvements within your existing technology stack.",
            ],
            [
              "What happens after launch?",
              "We agree on handover and support before work starts. Maintenance, new features and ongoing improvements can be scoped separately.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span>+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="shell final-cta">
        <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
        <h2>
          Have a vision?
          <br />
          <span className="gradient-text">Let’s make it work.</span>
        </h2>
        <Link className="button" href="/contact">
          Tell us about your project ↗
        </Link>
        <a
          className="text-link"
          href="https://wa.me/923044993095"
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
        >
          Prefer WhatsApp? Say hello ↗
        </a>
      </section>
    </div>
  );
}
