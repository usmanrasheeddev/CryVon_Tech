
import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';

const courses = {
  'full-stack-web-development': {
    title: 'Full-Stack Web Development',
    subtitle: 'HTML • CSS • JavaScript • React • Node.js • Databases',
    price: 'PKR 25,000 / month',
    duration: '3 months',
    level: 'Beginner → Advanced',
    syllabus: [
      'Week 1-2: HTML & CSS fundamentals, responsive layout',
      'Week 3-4: JavaScript fundamentals and DOM manipulation',
      'Week 5-7: React, component patterns, hooks, and state management',
      'Week 8-10: Backend with Node.js/Express, REST APIs, authentication',
      'Week 11-12: Deployment, performance, security basics, capstone project'
    ],
    outcomes: [
      'Build and deploy a full-stack web application',
      'Strong portfolio-ready project',
      'Interview readiness for junior developer roles'
    ]
  },
  'python-data-science': {
    title: 'Python & Data Science',
    subtitle: 'Python • Pandas • NumPy • ML Fundamentals • Data Visualization',
    price: 'PKR 30,000 / month',
    duration: '3 months',
    level: 'Intermediate',
    syllabus: [
      'Week 1-3: Python fundamentals & data manipulation with Pandas',
      'Week 4-6: Exploratory data analysis & visualization',
      'Week 7-9: Machine learning fundamentals & model evaluation',
      'Week 10-12: Project: end-to-end data analysis & dashboard'
    ],
    outcomes: [
      'Perform data cleaning and EDA on real datasets',
      'Build and evaluate basic ML models',
      'Create reproducible notebooks and dashboards'
    ]
  },
  'mobile-app-development': {
    title: 'Mobile App Development (React Native)',
    subtitle: 'React Native • Expo • Mobile UI • App Deployment',
    price: 'PKR 28,000 / month',
    duration: '3 months',
    level: 'Beginner → Intermediate',
    syllabus: [
      'Week 1-2: React Native basics & Expo setup',
      'Week 3-5: Navigation, components, and state management',
      'Week 6-8: Device APIs, storage, and offline strategies',
      'Week 9-12: App testing, optimization, and publishing'
    ],
    outcomes: [
      'Publish a cross-platform mobile app',
      'Understand mobile performance patterns',
      'Prepare apps for app-store submission'
    ]
  },
  'ui-ux-design': {
    title: 'UI / UX Design',
    subtitle: 'Figma • Prototyping • Usability Testing • Design Systems',
    price: 'PKR 20,000 / month',
    duration: '2 months',
    level: 'Beginner',
    syllabus: [
      'Week 1: Design fundamentals & user research',
      'Week 2-3: Wireframing & low-fi prototypes',
      'Week 4-5: High-fidelity design in Figma & design systems',
      'Week 6-8: Usability testing & portfolio refinement'
    ],
    outcomes: [
      'Create portfolio-ready design case studies',
      'Run usability tests and iterate design',
      'Build a reusable design system'
    ]
  }
};

export default function CoursePage({ params }) {
  const id = params.id;
  const course = courses[id];
  if (!course) return notFound();

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-slate-100 py-16">
      <div className="max-w-4xl mx-auto px-6">
        <Link href="/online-coaching" className="text-slate-300 mb-4 inline-block">
  &larr; Back to courses
</Link>

        <header className="mb-6">
          <h1 className="text-3xl font-extrabold">{course.title}</h1>
          <p className="text-slate-300 mt-2">{course.subtitle} • {course.level} • {course.duration}</p>
        </header>

        <section className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 mb-6">
          <h2 className="font-semibold text-xl mb-2">What you'll learn</h2>
          <ul className="list-disc list-inside text-slate-300 space-y-2">
            {course.syllabus.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </section>

        <section className="bg-slate-700/30 p-6 rounded-2xl border border-slate-700 mb-6">
          <h3 className="font-semibold text-lg">Outcomes</h3>
          <ul className="list-disc list-inside text-slate-300 mt-2 space-y-2">
            {course.outcomes.map((o, i) => <li key={i}>{o}</li>)}
          </ul>
        </section>

        <div className="flex items-center gap-4">
          <div className="text-lg font-bold">{course.price}</div>
          <a href="/contact#enroll" className="px-4 py-2 rounded-2xl bg-emerald-500/90 text-slate-900 font-semibold">Enroll Now</a>
        </div>
      </div>
    </main>
  );
}
