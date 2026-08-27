"use client";

import Link from "next/link";

function CheckIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className={props.className}
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function HomeExpertiseShowcase() {
  const pillars = [
    {
      title: "Product-Ready Web Apps",
      accent: "text-blue-400",
      items: ["Next.js + React", "Performance + SEO", "Clean UI systems"],
    },
    {
      title: "AI & Automation",
      accent: "text-purple-400",
      items: ["AI agents & workflows", "Smart dashboards", "Integrations"],
    },
    {
      title: "Backend & APIs",
      accent: "text-amber-400",
      items: ["Secure REST APIs", "Scalable architecture", "Reliable deployments"],
    },
    {
      title: "Long-Term Support",
      accent: "text-green-400",
      items: ["Monitoring & fixes", "Feature iterations", "Fast response"],
    },
  ];

  const guarantees = [
    "Transparent scope, timelines, and weekly updates",
    "Quality-first delivery (no shortcuts)",
    "Security and performance baked in",
  ];

  return (
    <section id="tech" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-10 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 left-10 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/40 text-slate-200 text-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Built for real business outcomes
            </div>

            <h2 className="mt-5 text-3xl md:text-4xl font-bold leading-tight">
              The agency experience that feels like an in-house team
            </h2>

            <p className="mt-4 text-slate-300 leading-relaxed">
              CryVon Tech delivers modern software with a crisp process: clear communication, fast iteration,
              and production-grade engineering from day one.
            </p>

            <ul className="mt-8 space-y-4">
              {guarantees.map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <CheckIcon className="h-5 w-5 text-amber-400" />
                  </span>
                  <span className="text-slate-200">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg font-medium">
                  Get a free consultation
                </button>
              </Link>
              <Link href="/projects">
                <button className="px-8 py-3 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-all duration-300 transform hover:-translate-y-1 font-medium border border-slate-600 hover:border-slate-500">
                  See recent work
                </button>
              </Link>
            </div>

            {/* Mini metrics */}
            <div className="mt-10 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-slate-800/30 border border-slate-700/40 p-4 text-center">
                <div className="text-2xl font-bold text-blue-400">48h</div>
                <div className="text-xs text-slate-400 mt-1">Typical kickoff</div>
              </div>
              <div className="rounded-xl bg-slate-800/30 border border-slate-700/40 p-4 text-center">
                <div className="text-2xl font-bold text-amber-400">Weekly</div>
                <div className="text-xs text-slate-400 mt-1">Progress updates</div>
              </div>
              <div className="rounded-xl bg-slate-800/30 border border-slate-700/40 p-4 text-center">
                <div className="text-2xl font-bold text-green-400">24/7</div>
                <div className="text-xs text-slate-400 mt-1">Support options</div>
              </div>
            </div>
          </div>

          {/* Pillars */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="group rounded-2xl bg-slate-800/25 border border-slate-700/40 p-6 hover:bg-slate-800/35 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between">
                    <h3 className={`text-xl font-semibold ${p.accent}`}>{p.title}</h3>
                    <span className="text-slate-500 text-sm group-hover:text-slate-400 transition-colors">→</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {p.items.map((it) => (
                      <div key={it} className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                        <span className="text-slate-300">{it}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 h-px bg-gradient-to-r from-transparent via-slate-700/60 to-transparent" />
                  <p className="mt-4 text-sm text-slate-400">
                    Designed to ship fast and scale smoothly—without sacrificing quality.
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-r from-slate-800/40 to-slate-900/30 border border-slate-700/40 p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="text-sm text-slate-400">A simple promise</div>
                  <div className="text-lg font-semibold text-slate-100">
                    You’ll always know what we’re building, why, and what’s next.
                  </div>
                </div>
                <Link href="/services" className="text-amber-400 hover:text-amber-300 text-sm font-medium flex items-center justify-center md:justify-start">
                  Explore services
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
