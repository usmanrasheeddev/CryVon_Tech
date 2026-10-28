"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "../lib/projects";
export default function ProjectsClient() {
  const [filter, setFilter] = useState("all");
  const visible = projects.filter((p) =>
    filter === "concept"
      ? p.concept
      : !p.concept && (filter === "all" || p.category === filter),
  );
  return (
    <div className="shell project-list">
      <header className="page-intro">
        <p className="eyebrow">OUR WORK / FROM IDEA TO INTERFACE</p>
        <h1>
          Made to be used.
          <br />
          <span className="gradient-text">Built to make a difference.</span>
        </h1>
        <p>
          A closer look at client projects, portfolio builds and ideas we’re
          exploring.
        </p>
      </header>
      <div className="filter-row" aria-label="Filter projects">
        {[
          ["all", "All builds"],
          ["web", "Web experiences"],
          ["software", "Software"],
          ["concept", "Concept explorations"],
        ].map(([key, label]) => (
          <button
            aria-pressed={filter === key}
            key={key}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>
      {filter === "concept" && (
        <p className="intro">
          These are proposed product concepts, not delivered client projects.
          Features describe possible directions.
        </p>
      )}
      <p className="microcopy" role="status">
        {visible.length} {filter === "concept" ? "concept" : "project"}
        {visible.length === 1 ? "" : "s"}
      </p>
      <div className="work-grid">
        {visible.map((p) => (
          <Link href={`/projects/${p.slug}`} key={p.id} className="work-card">
            {p.image ? (
              <div className="work-image">
                <Image
                  src={p.image}
                  alt={`${p.title} interface`}
                  width={800}
                  height={550}
                  sizes="(max-width:700px) 100vw, 50vw"
                />
              </div>
            ) : (
              <div className="concept-cover">
                <span>✳</span>
                <p>{p.title}</p>
                <small>CONCEPT EXPLORATION</small>
              </div>
            )}
            <div className="work-caption">
              <div>
                <p className="eyebrow">{p.kind}</p>
                <h3>{p.title.split(" |")[0]}</h3>
                <p>{p.description}</p>
              </div>
              <span className="round-link">↗</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
