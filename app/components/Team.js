"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { team } from "../lib/team";
export function Team() {
  const [filter, setFilter] = useState("all");
  const members = filter === "all" ? Object.values(team).flat() : team[filter];
  return (
    <div className="shell section-end">
      <header className="page-intro">
        <p className="eyebrow">THE PEOPLE BEHIND THE PIXELS</p>
        <h1>
          Different strengths.
          <br />
          <span className="gradient-text">One shared ambition.</span>
        </h1>
        <p>
          Designers, developers and collaborators working together to bring your
          next idea to life.
        </p>
      </header>
      <div className="filter-row" aria-label="Filter team">
        {["all", ...Object.keys(team)].map((k) => (
          <button
            key={k}
            aria-pressed={filter === k}
            onClick={() => setFilter(k)}
          >
            {k === "all" ? "Everyone" : k[0].toUpperCase() + k.slice(1)}
          </button>
        ))}
      </div>
      <div className="team-grid">
        {members.map((p) => (
          <article key={p.id} className="team-card">
            <div className="team-photo">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.name}
                  width={500}
                  height={600}
                  sizes="(max-width:700px) 50vw, 33vw"
                />
              ) : (
                <span aria-hidden="true">
                  {p.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </span>
              )}
            </div>
            <h3>{p.name}</h3>
            <p>{p.role}</p>
            <div className="tag-list">
              {p.skills.slice(0, 3).map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="team-social">
              {Object.entries(p.social).map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.name} on ${name}`}
                >
                  {name} ↗
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="final-cta">
        <h2>Build your next chapter with us.</h2>
        <Link href="/contact" className="button">
          Let’s meet ↗
        </Link>
      </div>
    </div>
  );
}
