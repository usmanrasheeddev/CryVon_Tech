"use client";
import React, { useState } from "react";
import Link from "next/link";

const courses = [
  {
    id: "full-stack-web-development",
    title: "Full-Stack Web Development",
    subtitle:
      "HTML • CSS • JavaScript • React • Node.js • MongoDB • PostgreSQL",
    category: "Development",
    level: "Beginner → Advanced",
    duration: "4 months",
    intensity: "15-20 hours/week",
    features: [
      "Modern React with Hooks & Context API",
      "Node.js, Express & RESTful APIs",
      "Database Design & Optimization",
      "Authentication & Authorization",
      "Deployment & DevOps Basics",
      "Real-time Features with Socket.io",
      "Performance Optimization",
      "Capstone Project & Portfolio Development",
    ],
    outcomes: [
      "Build production-ready web applications",
      "Master both frontend and backend technologies",
      "Deploy and maintain live applications",
      "Prepare for junior full-stack roles",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "JWT",
      "Docker",
    ],
    popular: true,
  },
  {
    id: "python-data-science",
    title: "Python & Data Science",
    subtitle:
      "Python • Pandas • NumPy • Scikit-learn • SQL • Data Visualization",
    category: "Data Science",
    level: "Beginner → Intermediate",
    duration: "3 months",
    intensity: "12-15 hours/week",
    features: [
      "Python Programming Fundamentals",
      "Data Analysis with Pandas & NumPy",
      "Machine Learning Algorithms",
      "Data Visualization with Matplotlib & Seaborn",
      "SQL for Data Analysis",
      "Statistical Analysis & Hypothesis Testing",
      "Real-world Data Projects",
      "Model Deployment Basics",
    ],
    outcomes: [
      "Analyze and visualize complex datasets",
      "Build and evaluate ML models",
      "Create data-driven insights and reports",
      "Prepare for data analyst roles",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "SQL",
      "Matplotlib",
    ],
    popular: false,
  },
  {
    id: "java-spring-development",
    title: "Java & Spring Boot Development",
    subtitle: "Java • Spring Boot • Microservices • Hibernate • REST APIs",
    category: "Development",
    level: "Intermediate → Advanced",
    duration: "4 months",
    intensity: "15-20 hours/week",
    features: [
      "Core Java & OOP Principles",
      "Spring Boot & Spring Framework",
      "REST API Development",
      "Database Integration with Hibernate",
      "Microservices Architecture",
      "Testing & Debugging",
      "Security & Authentication",
      "Enterprise Application Patterns",
    ],
    outcomes: [
      "Build enterprise-grade applications",
      "Master Spring ecosystem",
      "Design scalable microservices",
      "Prepare for Java developer roles",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "Maven",
      "JUnit",
      "Docker",
    ],
    popular: true,
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    subtitle: "React Native • Expo • Firebase • Mobile UI/UX",
    category: "Mobile Development",
    level: "Beginner → Intermediate",
    duration: "3 months",
    intensity: "12-15 hours/week",
    features: [
      "Cross-platform Development",
      "Native Device APIs",
      "State Management",
      "Firebase Integration",
      "App Store Deployment",
      "Performance Optimization",
      "Offline Capabilities",
      "UI/UX for Mobile",
    ],
    outcomes: [
      "Build and publish mobile apps",
      "Work with device hardware APIs",
      "Create responsive mobile interfaces",
      "Deploy to Apple & Google stores",
    ],
    technologies: ["React Native", "Expo", "Firebase", "Redux", "Jest"],
    popular: false,
  },
  {
    id: "wordpress-development",
    title: "WordPress Development",
    subtitle:
      "WordPress • PHP • Theme Development • Plugin Development • WooCommerce",
    category: "Development",
    level: "Beginner → Advanced",
    duration: "2 months",
    intensity: "10-12 hours/week",
    features: [
      "WordPress Theme Development",
      "Custom Plugin Creation",
      "WooCommerce Integration",
      "PHP for WordPress",
      "Security Best Practices",
      "Performance Optimization",
      "API Integration",
      "Website Migration",
    ],
    outcomes: [
      "Build custom WordPress websites",
      "Create themes and plugins",
      "Set up e-commerce solutions",
      "Start freelance business",
    ],
    technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "REST API"],
    popular: true,
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design Professional",
    subtitle: "Figma • User Research • Prototyping • Design Systems",
    category: "Design",
    level: "Beginner → Intermediate",
    duration: "3 months",
    intensity: "10-15 hours/week",
    features: [
      "User Research & Personas",
      "Wireframing & Prototyping",
      "Design Systems & Components",
      "Usability Testing",
      "Interactive Prototypes",
      "Mobile-First Design",
      "Portfolio Development",
      "Design Thinking Process",
    ],
    outcomes: [
      "Design user-centered interfaces",
      "Create professional prototypes",
      "Build comprehensive design systems",
      "Prepare for UX designer roles",
    ],
    technologies: ["Figma", "Adobe XD", "Prototyping", "User Testing"],
    popular: false,
  },
  {
    id: "devops-cloud",
    title: "DevOps & Cloud Engineering",
    subtitle: "Docker • Kubernetes • AWS • CI/CD • Linux",
    category: "DevOps",
    level: "Intermediate → Advanced",
    duration: "4 months",
    intensity: "15-20 hours/week",
    features: [
      "Containerization with Docker",
      "Orchestration with Kubernetes",
      "AWS Cloud Services",
      "CI/CD Pipeline Setup",
      "Infrastructure as Code",
      "Monitoring & Logging",
      "Linux Administration",
      "Security Best Practices",
    ],
    outcomes: [
      "Deploy and manage cloud infrastructure",
      "Automate development workflows",
      "Master container technologies",
      "Prepare for DevOps engineer roles",
    ],
    technologies: ["Docker", "Kubernetes", "AWS", "Terraform", "Jenkins"],
    popular: true,
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Strategy",
    subtitle: "SEO • Social Media • Content Marketing • Analytics",
    category: "Marketing",
    level: "Beginner → Intermediate",
    duration: "2 months",
    intensity: "8-10 hours/week",
    features: [
      "Search Engine Optimization",
      "Social Media Marketing",
      "Content Strategy",
      "Google Analytics",
      "Email Marketing",
      "Conversion Optimization",
      "Marketing Automation",
      "Campaign Management",
    ],
    outcomes: [
      "Develop comprehensive marketing strategies",
      "Optimize for search engines",
      "Analyze marketing performance",
      "Grow online presence",
    ],
    technologies: [
      "Google Analytics",
      "SEO Tools",
      "Social Media",
      "Email Marketing",
    ],
    popular: false,
  },
];

// Demo Consultation Modal Component
const DemoConsultationModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl max-w-md w-full p-8 border border-slate-600">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🎯</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">
            Free Demo Consultation
          </h3>
          <p className="text-slate-300">
            Let&apos;s discuss your goals and find the perfect learning path for
            you!
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-sm">
              ✓
            </span>
            <span className="text-slate-300">
              Personalized course recommendations
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-sm">
              ✓
            </span>
            <span className="text-slate-300">Career path guidance</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-sm">
              ✓
            </span>
            <span className="text-slate-300">Curriculum walkthrough</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-sm">
              ✓
            </span>
            <span className="text-slate-300">Payment plan options</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 border border-slate-600 text-slate-300 font-semibold rounded-lg hover:border-slate-400 transition-colors duration-300"
          >
            Maybe Later
          </button>
          <Link
            href="/contact#consultation"
            className="flex-1 text-center px-4 py-3 bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-emerald-600 transition-all duration-300"
            onClick={onClose}
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default function OnlineCoachingPage() {
  const [showDemoModal, setShowDemoModal] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
      {/* Demo Consultation Modal */}
      <DemoConsultationModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />

      {/* Hero Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent mb-6">
            Transform Your Career
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
            Industry-driven tech education with personalized mentorship,
            real-world projects, and career support to launch your tech career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact#enroll"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-emerald-600 transition-all duration-300 transform hover:-translate-y-1"
            >
              Start Your Journey
            </Link>
            <button
              onClick={() => setShowDemoModal(true)}
              className="px-8 py-4 border border-blue-500 text-blue-400 font-semibold rounded-xl hover:bg-blue-500/10 transition-all duration-300 transform hover:-translate-y-1"
            >
              Free Demo Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-800/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-400">500+</div>
              <div className="text-slate-400">Students Trained</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-400">95%</div>
              <div className="text-slate-400">Completion Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400">200+</div>
              <div className="text-slate-400">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-violet-400">50+</div>
              <div className="text-slate-400">Hiring Partners</div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Comprehensive Course Catalog
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Choose from our industry-relevant programs designed to get you
              job-ready
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {[
              "All",
              "Development",
              "Data Science",
              "Mobile Development",
              "Design",
              "DevOps",
              "Marketing",
            ].map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-full border border-slate-600 hover:border-slate-400 transition-colors duration-300"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className={`bg-slate-800/40 rounded-2xl p-6 border-2 transition-all duration-300 hover:transform hover:-translate-y-2 ${
                  course.popular
                    ? "border-blue-500 shadow-lg shadow-blue-500/20"
                    : "border-slate-700 hover:border-slate-500"
                }`}
              >
                {course.popular && (
                  <div className="inline-block px-3 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full mb-4">
                    Most Popular
                  </div>
                )}

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{course.title}</h3>
                    <p className="text-slate-400 text-sm mt-1">
                      {course.subtitle}
                    </p>
                  </div>
                  <span className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded">
                    {course.category}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                  <span>{course.level}</span>
                  <span>•</span>
                  <span>{course.duration}</span>
                  <span>•</span>
                  <span>{course.intensity}</span>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-sm mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {course.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2 mb-4">
                  {course.features.slice(0, 4).map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3 mt-6">
                  <Link
                    href={`/online-coaching/${course.id}`}
                    className="flex-1 text-center px-4 py-2 bg-slate-700 hover:bg-slate-600 font-semibold rounded-lg transition-colors duration-300"
                  >
                    Details
                  </Link>
                  <button
                    onClick={() => setShowDemoModal(true)}
                    className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-blue-500 to-emerald-500 hover:from-blue-600 hover:to-emerald-600 font-semibold rounded-lg transition-all duration-300"
                  >
                    Free Demo
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Experience Section */}
      <section className="py-16 bg-slate-800/20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Why Learn With CryVon Tech?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👨‍💻</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Industry Expert Instructors
              </h3>
              <p className="text-slate-300">
                Learn from professionals with real-world experience at top tech
                companies and startups.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📁</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Project-Based Learning
              </h3>
              <p className="text-slate-300">
                Build portfolio-worthy projects that demonstrate your skills to
                potential employers.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Career Support</h3>
              <p className="text-slate-300">
                Get personalized career coaching, interview prep, and
                connections to hiring partners.
              </p>
            </div>
          </div>

          {/* Demo CTA Section */}
          <div className="text-center mt-12 p-8 bg-slate-800/40 rounded-2xl border border-slate-700">
            <h3 className="text-2xl font-bold mb-4">
              Not Sure Which Course is Right for You?
            </h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Get personalized guidance from our education consultants.
              We&apos;ll help you choose the perfect learning path based on your
              goals, background, and career aspirations.
            </p>
            <button
              onClick={() => setShowDemoModal(true)}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-emerald-600 transition-all duration-300 transform hover:-translate-y-1"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Flexible Learning Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Flexible Learning Options
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📅</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Self-Paced with Live Support
                    </h3>
                    <p className="text-slate-300">
                      Learn at your own pace with recorded content, supplemented
                      by weekly live Q&A sessions and dedicated office hours
                      with instructors.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">👥</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Cohort-Based Learning
                    </h3>
                    <p className="text-slate-300">
                      Join structured cohorts with fixed start dates, peer
                      collaboration, and group projects that simulate real-world
                      team environments.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">💼</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      1:1 Mentorship
                    </h3>
                    <p className="text-slate-300">
                      Get personalized guidance with dedicated mentor sessions,
                      customized learning paths, and career coaching tailored to
                      your goals.
                    </p>
                  </div>
                </div>
              </div>

              {/* Demo Button in Learning Section */}
              <div className="mt-8">
                <button
                  onClick={() => setShowDemoModal(true)}
                  className="px-6 py-3 border-2 border-blue-500 text-blue-400 font-semibold rounded-lg hover:bg-blue-500/10 transition-all duration-300 flex items-center gap-2"
                >
                  <span>🎯</span>
                  Schedule Free Demo Session
                </button>
              </div>
            </div>

            <div className="bg-slate-800/40 rounded-2xl p-8 border border-slate-700">
              <h3 className="text-2xl font-semibold mb-6">
                Ready to Start Your Tech Journey?
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span>No prior experience required for beginner tracks</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span>Flexible payment plans available</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span>Money-back guarantee within first 2 weeks</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span>Lifetime access to updated course materials</span>
                </div>
              </div>

              <div className="mt-8 p-6 bg-slate-700/50 rounded-xl">
                <h4 className="font-semibold mb-3">Next Cohort Starts:</h4>
                <div className="text-2xl font-bold text-emerald-400 mb-4">
                  November 1, 2025
                </div>
                <div className="flex gap-3">
                  <Link
                    href="/contact#enroll"
                    className="flex-1 text-center px-4 py-3 bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-emerald-600 transition-all duration-300"
                  >
                    Enroll Now
                  </Link>
                  <button
                    onClick={() => setShowDemoModal(true)}
                    className="flex-1 text-center px-4 py-3 border border-blue-500 text-blue-400 font-semibold rounded-lg hover:bg-blue-500/10 transition-all duration-300"
                  >
                    Free Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-slate-800/30 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  What is the time commitment?
                </h3>
                <p className="text-slate-300">
                  Most courses require 10-20 hours per week depending on the
                  program intensity. We offer flexible scheduling to accommodate
                  working professionals and students.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Do you offer payment plans?
                </h3>
                <p className="text-slate-300">
                  Yes! We offer monthly installment plans, deferred payment
                  options, and scholarships for deserving students. Contact our
                  admissions team to discuss options.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">
                  What if I miss a live session?
                </h3>
                <p className="text-slate-300">
                  All live sessions are recorded and available within hours. You
                  will have lifetime access to all course recordings and
                  materials.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Is there job placement support?
                </h3>
                <p className="text-slate-300">
                  Absolutely. Our career services include resume reviews, mock
                  interviews, portfolio building, and introductions to our
                  network of hiring partners.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">
                  What prerequisites are required?
                </h3>
                <p className="text-slate-300">
                  Beginner courses require no prior experience.
                  Intermediate/advanced courses may have prerequisites listed in
                  their detailed descriptions.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Can I switch between courses?
                </h3>
                <p className="text-slate-300">
                  Yes, within the first two weeks you can transfer to a
                  different course if space is available. We will help you find
                  the right fit for your goals.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-300 mb-6">
              Still have questions? We are here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact#enroll"
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-emerald-600 transition-all duration-300"
              >
                Contact Admissions Team
              </Link>
              <button
                onClick={() => setShowDemoModal(true)}
                className="px-8 py-4 border-2 border-blue-500 text-blue-400 font-semibold rounded-xl hover:bg-blue-500/10 transition-all duration-300"
              >
                Free Consultation Call
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
