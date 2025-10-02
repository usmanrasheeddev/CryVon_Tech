
import React from 'react';
import Link from 'next/link';

const courses = [
  {
    id: 'full-stack-web-development',
    title: 'Full-Stack Web Development',
    subtitle: 'HTML • CSS • JavaScript • React • Node.js • Databases',
    price: 'PKR 25,000 / month',
    duration: '3 months',
    level: 'Beginner → Advanced',
    features: [
      'Weekly live instructor-led sessions (recordings provided)',
      'Hands-on assignments with code reviews',
      'Capstone project to showcase in your portfolio',
      'Interview & resume preparation',
      'Lifetime access to course recordings and resources'
    ],
    description: `This intensive program covers building production-ready web applications.
    Students will learn frontend fundamentals with modern React practices, state management,
    RESTful APIs, authentication, and backend development with Node.js/Express and a relational
    or NoSQL database. Emphasis is placed on deployment, performance, security basics, and real-world best practices.`
  },
  {
    id: 'python-data-science',
    title: 'Python & Data Science',
    subtitle: 'Python • Pandas • NumPy • ML Fundamentals • Data Visualization',
    price: 'PKR 30,000 / month',
    duration: '3 months',
    level: 'Intermediate',
    features: [
      'Project-based learning with real datasets',
      'Guided Jupyter notebooks and code walkthroughs',
      'Machine learning basics and model evaluation',
      'Capstone data analysis & dashboard project',
      'Interview prep for data roles'
    ],
    description: `This course teaches data manipulation, exploratory data analysis, basic machine learning,
    and data visualization. Students will work on real datasets, learn to preprocess data, build simple
    models, and present insights through reproducible notebooks and dashboards.`
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development (React Native)',
    subtitle: 'React Native • Expo • Mobile UI • App Deployment',
    price: 'PKR 28,000 / month',
    duration: '3 months',
    level: 'Beginner → Intermediate',
    features: [
      'Build cross-platform mobile apps with React Native',
      'UI/UX-ready components and navigation patterns',
      'Publish apps to Play Store and App Store (guidance)',
      'Performance optimization and testing'
    ],
    description: `Learn to design and build performant mobile applications using React Native.
    Course covers native device APIs, navigation, state, offline strategies, and publishing steps.`
  },
  {
    id: 'ui-ux-design',
    title: 'UI / UX Design',
    subtitle: 'Figma • Prototyping • Usability Testing • Design Systems',
    price: 'PKR 20,000 / month',
    duration: '2 months',
    level: 'Beginner',
    features: [
      'Design systems and component libraries',
      'User research and prototyping',
      'Portfolio-ready projects and critiques',
      'Career coaching for design roles'
    ],
    description: `A practical design program that covers user-centered design principles,
    wireframing, high-fidelity prototyping, and usability testing. Students will graduate with
    portfolio pieces and a solid design process to present to employers or freelance clients.`
  }
];

export default function OnlineCoachingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-slate-100 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <header className="mb-8">
          <h1 className="text-4xl font-extrabold">Online Coaching • CryVon Tech</h1>
          <p className="mt-3 text-slate-300 max-w-3xl">
            Professional, industry-focused training designed to take you from concept to deployable product.
            Each program includes live instruction, practical projects, and career support to help you land
            your next role or build your freelance business.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="md:col-span-2 bg-slate-800/40 p-6 rounded-2xl border border-slate-700">
            <h2 className="text-2xl font-bold mb-3">Why Choose Our Programs?</h2>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
              <li>Mentorship from experienced industry professionals with real product experience.</li>
              <li>Project-centered curriculum — you build real work that demonstrates ability.</li>
              <li>Flexible learning: live sessions & recordings so you can learn at your own pace.</li>
              <li>Practical career support: resume review, mock interviews, and hiring introductions.</li>
              <li>Payment flexibility and local-friendly options (bank transfer, Easypaisa, JazzCash).</li>
            </ul>

            <div className="mt-6">
              <h3 className="font-semibold">How our cohorts run</h3>
              <p className="mt-2 text-slate-300">
                New cohorts begin regularly. Each cohort follows a structured syllabus with weekly milestones,
                live Q&amp;A, dedicated office hours, and continuous feedback on assignments. Students are expected
                to complete weekly tasks and collaborate on the capstone project.
              </p>
            </div>
          </div>

          <aside className="bg-slate-700/30 p-6 rounded-2xl border border-slate-700 text-sm text-slate-300">
            <h4 className="font-semibold mb-2">Enrollment Process</h4>
            <ol className="list-decimal list-inside space-y-2">
              <li>Fill the application form or contact our team.</li>
              <li>Attend a short screening call (15 minutes).</li>
              <li>Confirm your seat &amp; choose a payment plan.</li>
              <li>Receive onboarding and access to course materials.</li>
            </ol>

            <div className="mt-4">
              <Link href="/contact#enroll" className="inline-block px-4 py-2 rounded-2xl bg-emerald-500/80 text-slate-900 font-semibold">
  Apply / Contact
</Link>

            </div>
          </aside>
        </section>

        <section id="courses" className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Courses (Sample Intake / Demo Data)</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {courses.map(course => (
              <article key={course.id} className="bg-slate-700/40 border border-slate-600 rounded-2xl p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{course.title}</h3>
                    <p className="text-sm text-slate-300 mt-1">{course.subtitle}</p>
                    <div className="mt-2 text-slate-300 text-sm">{course.level} • {course.duration}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-300">Price</div>
                    <div className="font-bold mt-1">{course.price}</div>
                  </div>
                </div>

                <p className="mt-4 text-slate-300 text-sm">{course.description}</p>

                <ul className="mt-4 space-y-2 text-slate-300 text-sm">
                  {course.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-sky-400 inline-block mt-1" /> {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex gap-3">
                 <Link
  href={`/online-coaching/${course.id}`}
  className="px-4 py-2 rounded-lg bg-slate-600/70 hover:bg-slate-500/70 font-semibold"
>
  View Details
</Link>

                  <a href="/contact#enroll" className="px-4 py-2 rounded-lg border border-slate-600">Enroll</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="bg-slate-800/40 rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-3">Frequently Asked Questions</h3>
          <div className="space-y-4 text-slate-300">
            <div>
              <h4 className="font-semibold">Will I get recordings?</h4>
              <p className="mt-1 text-sm">Yes — all live sessions are recorded and provided to enrolled students.</p>
            </div>
            <div>
              <h4 className="font-semibold">What payment options are available?</h4>
              <p className="mt-1 text-sm">Bank transfer, Easypaisa, JazzCash, and card payments. Contact us for installment plans.</p>
            </div>
            <div>
              <h4 className="font-semibold">Do you provide placement support?</h4>
              <p className="mt-1 text-sm">Yes — resume reviews, mock interviews, and introductions to hiring partners are included.</p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-slate-300">Questions? Our team is here to help you choose the right program.</p>
            <Link
  href="/contact#enroll"
  className="px-5 py-3 rounded-2xl bg-emerald-500/80 text-slate-900 font-semibold"
>
  Apply Now
</Link>

          </div>
        </section>

        <footer className="mt-12 text-center text-slate-400 text-sm">© CryVon Tech — Online Coaching</footer>
      </div>
    </main>
  );
}
