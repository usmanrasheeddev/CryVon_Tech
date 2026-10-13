"use client";

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const projectsRef = useRef(null);

  // Derived media state for the currently selected project
  const projectScreens = Array.isArray(selectedProject?.screenshots)
    ? selectedProject.screenshots.filter(Boolean)
    : [];
  const hasScreens = projectScreens.length > 0;
  const fallbackImage = selectedProject?.image || '';
  const lightboxSources = hasScreens ? projectScreens : (fallbackImage ? [fallbackImage] : []);

  const projectsData = [
    {
      id: 10,
      title: "RB Heaters | Rehan Brothers",
      category: "web",
      description: "A Gujranwala heater business brought online with a storefront, COD checkout and order-management dashboard.",
      fullDescription: "Rehan Brothers approached CryVon Tech with an idea: make its heater range accessible online. We built a responsive storefront where customers can explore products and colour variants, create an account, place Cash on Delivery orders and share reviews. A protected admin dashboard helps the team search orders, update their status and manage reviews, with new-order notification emails sent to the store team.",
      technologies: ["Next.js", "React", "Vercel"],
      result: "Connected the customer shopping experience with practical tools for the store team.",
      image: "/rb-heaters-storefront.jpg",
      screenshots: ["/rb-heaters-storefront.jpg", "/rb-heaters-products.jpg", "/rb-heaters-details.jpg"],
      features: ["Responsive product storefront", "Product galleries and colour variants", "Cash on Delivery checkout", "Customer accounts and reviews", "Protected admin dashboard", "Order search and status updates", "Store-team order notifications"],
      client: "Rehan Brothers, Gujranwala",
      duration: "Delivered",
      link: "https://rb-heaters.vercel.app/"
    },
   {
  id: 1,
  title: "A Step towards Haq",
  category: "web",
  description: "Islamic education platform for online Qur'an courses, scholar profiles, certificates, and community outreach.",
  fullDescription: "A Step towards Haq is a non‑profit Islamic education platform focused on making Qur'an learning accessible. The site features a course catalog, scholar profiles, certificate information, and a contact channel. It delivers a responsive, mobile‑first user experience with a hero slider, clear navigation, and fast static deployment on Netlify.",
  technologies: ["EJS/React", "PostgreSQL", "REST APIs", "Bootstrap 5", "Node.js", "Express.js", "Swiper.js", "Font Awesome", "HTML5", "CSS3", "Netlify"],
  result: "Launched a responsive education platform with course discovery, certificates, and user onboarding.",
  image: "https://asteptowardhaq.netlify.app/assets/images/main-slider/main.png",
  screenshots: [
    "/s01.png",
    "/s02.png",
    "/s03.png",
    "/s04.png",
    "/s05.png",
    "/certificate.png"
  ],
  more: {
    title: "Course Management System (Referral-Based)",
    overview: "Developed a smart course management platform featuring an integrated referral system, automated certification, and real-time notification handling.",
    features: [
      "Referral system with multi-level referral tree (admin view)",
      "Chain broken notification alerts",
      "Auto-generated course completion certificates",
      "Admin dashboard to manage users, courses, and referral data"
    ],
    techStack: ["Express.js", "PostgreSQL", "Node.js", "REST APIs", "Authentication", "EJS/React"]
  },
  features: [
    "Course Catalog & Enrollment CTA",
    "Scholar Profiles",
    "Certificates & Verification Info",
    "Responsive UI with Swiper Hero",
    "Contact & Support",
    "User Login/Profile",
    "SEO‑friendly static deployment"
  ],
  client: "A Step towards Haq",
  duration: "3 months",
  link: "https://asteptowardhaq.netlify.app/"
},

    {
      id: 8,
      title: "FinDash",
      category: "Personal Finance / FinTech Dashboard",
      description: "SaaS-ready personal finance dashboard with charts, transactions, goals, and secure auth.",
      fullDescription: "FinDash — Personal Finance Dashboard designed for speed, clarity, and scale. It includes an interactive analytics dashboard (Cash Flow, Expense Breakdown, Summary KPIs), full Transactions CRUD with bulk operations and CSV import/export, goals management, secure authentication, and a polished responsive UI with animations and global fallbacks. The system is built production-ready with strong typing, validations, CI/CD, and a scalable monorepo backend.",
      technologies: [
        "Next.js 14 (App Router)",
        "TypeScript",
        "Tailwind CSS",
        "React Query",
        "Recharts",
        "Framer Motion",
        "lucide-react",
        "Node.js/Express",
        "Prisma ORM",
        "PostgreSQL",
        "Zod",
        "CSV (multer)",
        "JWT (jose)",
        "Helmet",
        "CORS",
        "GitHub Actions",
        "ESLint/Prettier",
        "Vercel (Web)",
        "Railway (API/DB)"
      ],
      result: "Production-ready, scalable, and visually polished—ideal for fintech dashboards and personal finance SaaS.",
      image: "/findash01.png",
      screenshots: [
        "/findash01.png",
        "/findash02.png",
        "/findash03.png",
        "/findash05.png",
        "/findash06.png"
      ],
      features: [
        "Interactive Dashboard & KPIs",
        "Transactions CRUD + Bulk Delete",
        "CSV Import/Export",
        "Goals Management",
        "Secure Auth (Auth0)",
        "Light/Dark Theme"
      ],
      more: {
        title: "FinDash — Personal Finance Dashboard (SaaS-ready)",
        overview: "Use is very simple: sign in, explore the dashboard (Cash Flow, KPIs, Breakdown), manage transactions (create/edit/delete, bulk delete all), import/export CSV, manage goals, and switch light/dark theme. New users get demo data to avoid blank states. The app includes global loading/error fallbacks and health endpoints.",
        features: [
          "Interactive Dashboard (Cash Flow, Expense Breakdown, Summary KPIs)",
          "Transactions CRUD with bulk Delete All",
          "CSV Import/Export",
          "Goals management",
          "Secure Auth (Auth0 login/signup)",
          "Demo data for new users (no blank state)",
          "Light/Dark theme",
          "Polished responsive UI with animations",
          "Global loading/error fallbacks",
          "Health endpoints"
        ],
        techStack: [
          "Next.js 14 (App Router) + TypeScript",
          "TailwindCSS, React Query, Recharts, Framer Motion, lucide-react",
          "Node.js/Express, Prisma ORM, PostgreSQL, Zod, multer (CSV), JWT (jose), helmet, CORS",
          "CI/CD: GitHub Actions, ESLint/Prettier",
          "Deployment: Vercel (web) + Railway (API/DB)",
          "Monorepo architecture with proxy layer and graceful shutdown"
        ]
      },
      client: "Internal Portfolio",
  duration: "1 week",
      link: "https://fin-dash-web.vercel.app/",
      github: "https://github.com/usmanrasheeddev/FinDash"
    },

    {
      id: 9,
      title: "Blogify - Personal Blogging System",
      category: "web",
      description: "Beginner-friendly personal blogging system built with core web fundamentals.",
      fullDescription: "Blogify is a fully basic and beginner-level personal blogging system design. It focuses on fundamental CRUD flows, clean page structure, and simple data management to help new developers understand how a blog works end to end.",
      technologies: ["PHP", "MYSQL", "HTML", "CSS"],
      result: "Delivered a polished blogging platform with authoring, discovery, and secure access controls.",
      image: "/blog_project1.png",
      screenshots: [
        "/blog_project1.png",
        "/blog_project2.png",
        "/blog_project3.png",
        "/blog_project4.png",
        "/blog_project5.png",
        "/blog_project6.png",
        "/blog_project7.png",
        "/blog_project8.png"
      ],
      features: [
        "Post creation, editing, and scheduling",
        "Categories and tags for content organization",
        "Search and filtering for fast discovery",
        "User authentication and role-based access",
        "Responsive reading and admin dashboards",
        "SEO-friendly URLs and metadata"
      ],
      client: "Student",
      duration: "3 working hours",
      link: "https://github.com/usmanrasheeddev/Blogify-Personal-Blogging-System"
    },

    

    {
      id: 2,
      title: "ShopEdge E-commerce",
      category: "web",
      description: "Scalable e-commerce platform with multi-vendor support.",
      fullDescription: "ShopEdge is a fully-featured e-commerce solution supporting multiple vendors, inventory management, and advanced analytics. The platform includes a sophisticated admin dashboard, customer relationship management tools, and seamless payment integration.",
      technologies: ["Next.js", "Stripe", "AWS", "Tailwind CSS", "GraphQL"],
      result: "Boosted sales by 60% for client",
      image: "/api/placeholder/400/250",
      features: ["Multi-vendor Support", "Inventory Management", "Advanced Analytics", "Payment Integration"],
      client: "Global Retail Group",
      duration: "8 months",
      link: "#"
    },
    {
      id: 3,
      title: "BizAI Agent",
      category: "ai",
      description: "Custom AI chatbot for customer support.",
      fullDescription: "BizAI Agent is an intelligent chatbot solution that uses natural language processing to handle customer inquiries. The system integrates with existing CRM platforms, provides 24/7 customer support, and learns from interactions to improve response accuracy over time.",
      technologies: ["Python", "NLP", "TensorFlow", "React", "Firebase"],
      result: "Reduced support costs by 40%",
      image: "/api/placeholder/400/250",
      features: ["Natural Language Processing", "CRM Integration", "24/7 Support", "Learning Algorithm"],
      client: "TechSpark Enterprises",
      duration: "4 months",
      link: "#"
    },
    {
      id: 4,
      title: "HealthTrack Pro",
      category: "mobile",
      description: "Health monitoring app with real-time analytics.",
      fullDescription: "HealthTrack Pro is a mobile application that allows users to monitor their health metrics, set fitness goals, and receive personalized recommendations. The app syncs with popular wearables and provides detailed reports and insights.",
      technologies: ["React Native", "Redux", "Node.js", "MongoDB"],
      result: "100,000+ downloads in first month",
      image: "/api/placeholder/400/250",
      features: ["Health Metrics Tracking", "Goal Setting", "Wearable Integration", "Personalized Recommendations"],
      client: "HealthPlus Network",
      duration: "5 months",
      link: "#"
    },
    {
      id: 5,
      title: "FinSecure Platform",
      category: "web",
      description: "Banking security solution with advanced encryption.",
      fullDescription: "FinSecure is a comprehensive banking security platform that utilizes advanced encryption algorithms and multi-factor authentication to protect financial transactions. The system includes real-time threat detection and automated fraud prevention mechanisms.",
      technologies: ["Java", "Spring Boot", "React", "MySQL", "AWS"],
      result: "Prevented 99.9% of fraud attempts",
      image: "/api/placeholder/400/250",
      features: ["Advanced Encryption", "Multi-factor Authentication", "Threat Detection", "Fraud Prevention"],
      client: "SecureBank International",
      duration: "9 months",
      link: "#"
    },
    {
      id: 6,
      title: "TravelEase App",
      category: "mobile",
      description: "All-in-one travel planning and booking application.",
      fullDescription: "TravelEase is a comprehensive travel application that allows users to plan trips, book flights and accommodations, and discover local attractions. The app features personalized recommendations based on user preferences and travel history.",
      technologies: ["Flutter", "Dart", "Firebase", "Google Maps API"],
      result: "4.8-star rating on app stores",
      image: "/api/placeholder/400/250",
      features: ["Trip Planning", "Flight & Hotel Booking", "Local Attractions", "Personalized Recommendations"],
      client: "Wanderlust Travel",
      duration: "7 months",
      link: "#"
    }
  ];

  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Development' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'ai', name: 'AI Solutions' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projectsData 
    : projectsData.filter(project => project.category === activeFilter);

  const openProjectDetail = (project) => {
    setSelectedProject(project);
    setCurrentSlide(0);
    setShowMore(false);
    setIsLightboxOpen(false);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectDetail = () => {
    setSelectedProject(null);
    setShowMore(false);
    setIsLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  const openLightbox = (index = 0) => {
    // Only open if there is at least one valid image source
    if ((Array.isArray(selectedProject?.screenshots) && selectedProject.screenshots.filter(Boolean).length > 0) || selectedProject?.image) {
      setLightboxIndex(index);
      setIsLightboxOpen(true);
    }
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  // Auto-play slides when modal open and screenshots available
  useEffect(() => {
    if (!selectedProject || isLightboxOpen || !hasScreens || projectScreens.length < 2) return;
    const total = projectScreens.length;
    const id = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % total);
    }, 3000);
    return () => clearInterval(id);
  }, [selectedProject, isLightboxOpen, hasScreens, projectScreens.length]);

  // Keyboard navigation for slides (left/right arrows)
  useEffect(() => {
    if (!selectedProject || isLightboxOpen || !hasScreens || projectScreens.length < 2) return;
    const total = projectScreens.length;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') {
        setCurrentSlide((s) => (s - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        setCurrentSlide((s) => (s + 1) % total);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject, isLightboxOpen, hasScreens, projectScreens.length]);

  // Keyboard navigation for Lightbox (ESC + arrows)
  useEffect(() => {
    if (!isLightboxOpen || !selectedProject || lightboxSources.length < 2) return;
    const total = lightboxSources.length;
    const onKey = (e) => {
      if (e.key === 'Escape') return closeLightbox();
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i - 1 + total) % total);
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i + 1) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isLightboxOpen, selectedProject, lightboxSources.length]);

  return (
    <section id="projects" className="py-20 bg-slate-900 text-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16" ref={projectsRef}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Our Portfolio
          </h2>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Explore our successful projects that demonstrate our expertise in delivering high-quality solutions across various industries and technologies.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.id 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg' 
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id}
              className="bg-gradient-to-br from-slate-800/70 to-slate-900/70 rounded-2xl shadow-lg border border-slate-700/50 overflow-hidden group hover:shadow-xl transition-all duration-500"
             style={{ 
  animationName: 'fadeInUp',
  animationDuration: '0.6s',
  animationTimingFunction: 'ease',
  animationFillMode: 'forwards',
  animationDelay: `${index * 100}ms`,
  opacity: 0
}}

            >
              {/* Project Image */}
              <div className="h-48 overflow-hidden relative">
                {/* Background Image Layer */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: project.image ? `url(${project.image})` : 'none' }}
                />
                {/* Overlays */}
                <div className="w-full h-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 absolute inset-0 pointer-events-none"></div>
                <div className="w-full h-full bg-slate-800/30 group-hover:scale-110 transition-transform duration-700 pointer-events-none"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-slate-900/80 text-xs text-slate-300 rounded-full backdrop-blur-sm pointer-events-none">
                    {project.category.toUpperCase()}
                  </span>
                </div>
              </div>
              
              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-300 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, i) => (
                    <span 
                      key={i}
                      className="px-2 py-1 bg-slate-700/50 text-xs text-slate-300 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-slate-700/50 text-xs text-slate-300 rounded-md">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
                
                {/* Result */}
                <div className="flex items-center text-sm text-green-400 mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{project.result}</span>
                </div>
                
                {/* Action Button */}
                <button 
                  onClick={() => openProjectDetail(project)}
                  className="w-full py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:-translate-y-1 shadow hover:shadow-lg"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-6">Ready to Start Your Project?</h3>
         <p className="text-slate-300 max-w-2xl mx-auto mb-8">
        Lets discuss how we can bring your ideas to life with our expertise and innovative solutions.

          </p>
          <Link href="/contact" className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:-translate-y-1 shadow hover:shadow-lg font-medium inline-block text-center">
            Get Free Consultation
          </Link>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-slate-900/95 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700/50 z-10">
              <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
              <button 
                onClick={closeProjectDetail}
                className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-700/50 transition-colors duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-6">
              {/* Project Header */}
              <div className="mb-8">
                <div className="h-64 rounded-xl mb-6 relative overflow-hidden">
                  {hasScreens ? (
                    <>
                      {/* Slides Track */}
                      <div
                        className="absolute inset-0 flex transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                      >
                        {projectScreens.map((src, i) => (
                          <div
                            key={i}
                            className="relative min-w-full h-full cursor-zoom-in"
                            onClick={() => openLightbox(i)}
                            onTouchStart={() => openLightbox(i)}
                            title="Click to view full image"
                          >
                            <Image
                              src={src}
                              alt={`project-slide-${i + 1}`}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 800px"
                              priority={i === 0}
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                      {/* Overlay (click-through) */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 pointer-events-none" />
                      {/* Arrows */}
                      <button
                        aria-label="Previous slide"
                        onClick={() => setCurrentSlide((s) => (s - 1 + projectScreens.length) % projectScreens.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-slate-900/50 hover:bg-slate-900/70 text-white border border-slate-700/60 backdrop-blur-sm transition"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L8.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd"/></svg>
                      </button>
                      <button
                        aria-label="Next slide"
                        onClick={() => setCurrentSlide((s) => (s + 1) % projectScreens.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-slate-900/50 hover:bg-slate-900/70 text-white border border-slate-700/60 backdrop-blur-sm transition"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 4.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L11.586 10 7.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
                      </button>
                    </>
                  ) : (
                    <>
                      <div
                        className="absolute inset-0 bg-cover bg-center cursor-zoom-in"
                        style={{ backgroundImage: fallbackImage ? `url(${fallbackImage})` : 'none' }}
                        onClick={() => fallbackImage && openLightbox(0)}
                        onTouchStart={() => fallbackImage && openLightbox(0)}
                        title="Click to view full image"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 pointer-events-none" />
                      {!fallbackImage && (
                        <div className="absolute inset-0 flex items-center justify-center text-5xl">🚀</div>
                      )}
                    </>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-slate-700/30 p-4 rounded-lg">
                    <h4 className="text-slate-400 text-sm mb-1">Client</h4>
                    <p className="font-medium">{selectedProject.client}</p>
                  </div>
                  <div className="bg-slate-700/30 p-4 rounded-lg">
                    <h4 className="text-slate-400 text-sm mb-1">Duration</h4>
                    <p className="font-medium">{selectedProject.duration}</p>
                  </div>
                  <div className="bg-slate-700/30 p-4 rounded-lg">
                    <h4 className="text-slate-400 text-sm mb-1">Category</h4>
                    <p className="font-medium capitalize">{selectedProject.category}</p>
                  </div>
                </div>
              </div>
              
              {/* Project Details */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold mb-4">Project Overview</h4>
                  <p className="text-slate-300 mb-6">
                    {selectedProject.fullDescription}
                  </p>
                  
                  <h4 className="text-xl font-semibold mb-4">Key Results</h4>
                  <div className="flex items-center text-lg text-green-400 mb-6 p-4 bg-slate-700/30 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{selectedProject.result}</span>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold mb-4">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.technologies.map((tech, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-slate-300 rounded-md border border-blue-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <h4 className="text-xl font-semibold mb-4">Key Features</h4>
                  <ul className="space-y-2">
                    {(selectedProject.features ?? selectedProject.more?.features ?? []).map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* More details toggle */}
                  {selectedProject.more && (
                    <div className="mt-8">
                      <button
                        onClick={() => setShowMore((v) => !v)}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition border border-slate-600/50"
                        aria-expanded={showMore}
                        aria-controls="more-details"
                      >
                        <span className="font-semibold">More details</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform ${showMore ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.586l3.71-3.356a.75.75 0 011.04 1.08l-4.23 3.826a.75.75 0 01-1.04 0L5.25 8.29a.75.75 0 01-.02-1.08z" clipRule="evenodd"/></svg>
                      </button>
                      {showMore && (
                        <div id="more-details" className="mt-4 space-y-5">
                          <div>
                            <h5 className="text-lg font-semibold mb-1">{selectedProject.more.title}</h5>
                            <p className="text-slate-300">{selectedProject.more.overview}</p>
                          </div>
                          <div>
                            <h6 className="font-semibold mb-2">Highlights</h6>
                            <ul className="space-y-2">
                              {selectedProject.more.features.map((f, idx) => (
                                <li key={idx} className="flex items-start">
                                  <span className="mt-0.5 mr-2">🔹</span>
                                  <span className="text-slate-300">{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h6 className="font-semibold mb-2">Tech Stack</h6>
                            <div className="flex flex-wrap gap-2">
                              {selectedProject.more.techStack.map((t, idx) => (
                                <span key={idx} className="px-2 py-1 bg-slate-700/60 border border-slate-600/60 rounded-md text-xs text-slate-200">{t}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-slate-700/50">
                <button 
                  onClick={() => {
                    if (selectedProject?.link) {
                      window.open(selectedProject.link, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 flex-1"
                >
                  Visit Live Project
                </button>
                {selectedProject?.github && (
                  <button 
                    onClick={() => window.open(selectedProject.github, '_blank', 'noopener,noreferrer')}
                    className="px-6 py-3 bg-slate-700 text-slate-200 rounded-lg hover:bg-slate-600 transition-all duration-300 flex-1"
                  >
                    View Source on GitHub
                  </button>
                )}
                <button 
                  onClick={closeProjectDetail}
                  className="px-6 py-3 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Overlay */}
      {selectedProject && isLightboxOpen && lightboxSources.length > 0 && (
        <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4">
          <div className="relative w-full max-w-6xl h-[80vh]">
            <Image
              src={lightboxSources[lightboxIndex]}
              alt={`full-image-${lightboxIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              aria-label="Close image"
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900/80 text-white border border-slate-700/60 backdrop-blur-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M6.225 4.811a1 1 0 011.414 0L12 9.172l4.361-4.361a1 1 0 111.414 1.414L13.414 10.586l4.361 4.361a1 1 0 01-1.414 1.414L12 12l-4.361 4.361a1 1 0 01-1.414-1.414l4.361-4.361-4.361-4.361a1 1 0 010-1.414z"/></svg>
            </button>
            {/* Arrows */}
            {lightboxSources.length > 1 && (
              <>
                <button
                  aria-label="Previous image"
                  onClick={() => setLightboxIndex((i) => (i - 1 + lightboxSources.length) % lightboxSources.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-[65] p-3 rounded-full bg-slate-900/60 hover:bg-slate-900/80 text-white border border-slate-700/60 backdrop-blur-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L8.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd"/></svg>
                </button>
                <button
                  aria-label="Next image"
                  onClick={() => setLightboxIndex((i) => (i + 1) % lightboxSources.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-[65] p-3 rounded-full bg-slate-900/60 hover:bg-slate-900/80 text-white border border-slate-700/60 backdrop-blur-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 4.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L11.586 10 7.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
                </button>
              </>
            )}
            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-slate-200 text-sm bg-slate-900/50 px-3 py-1 rounded-full border border-slate-700/60">
              {lightboxIndex + 1} / {lightboxSources.length}
            </div>
          </div>
        </div>
      )}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
