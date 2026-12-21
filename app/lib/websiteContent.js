// Shared public website content. The UI and assistant read the same records.

export const teamData = {
    leadership: [
      {
        id: 2,
        name: "Usman Rasheed",
        role: "Co-Founder",
        image: "/team/usman-rasheed.webp",
        profile: "/team/usman-rasheed",
        bio: "Co-founded CryVon Tech and works on web development and AI automation.",
        skills: ["Web Development", "AI Automation", "Data Analytics"],
        social: {
          linkedin: "https://www.linkedin.com/in/usmanrasheedcontact",
          twitter: "#",
          github: "https://github.com/usmanrasheeddev"
        }
      },
      {
        id: 3,
        name: "Faizan Ahmad",
        role: "Co-Founder",
        image: "/team/faizan1.jpg",
        bio: "Ensures smooth operations and employee satisfaction, focusing on creating a productive work environment.",
        skills: ["Operations", "Employee Relations", "Performance Management"],
        social: {
          linkedin: "#",
          twitter: "https://twitter.com/username",
          github: "#"
        }
      }
    ],
    development: [
      {
        id: 1,
        name: "Asim Mughal",
        role: "Co-Founder",
        image: "/team/asim.jpg",
        bio: "Senior React developer with 10+ years of experience building modern, performant web applications.",
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
        social: {
          linkedin: "https://www.linkedin.com/in/asim-mughal-b69247299/",
          twitter: "#",
          github: "#"
        }
      },
      {
        id: 9,
        name: "Zainab Hussain",
        role: "Senior UI Designer",
        image: "/zainab.jpg",
        bio: "Creates visually stunning interfaces that enhance user experience and align with brand identity.",
        skills: ["UI Design", "Design Systems", "Illustration", "Animation"],
        social: { linkedin: "#", behance: "#" }
      },
      {
        id: 5,
        name: "Muhammad Usman",
        role: "UI/UX Designer",
        image: "/team/musman.jpg",
        bio: "Creates intuitive user interfaces with a focus on accessibility, performance, and beautiful animations.",
        skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
        social: { linkedin: "#", dribbble: "#" }
      },
      {
        id: 4,
        name: "Ibrahim Yousaf",
        role: "Senior Frontend Developer",
        image: "/team/ib.jpg",
        bio: "Specialized in building complex React applications with modern state management and responsive designs.",
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
        social: { linkedin: "https://www.linkedin.com/in/ibrahim-yousaf-139200332/", github: "#" }
      },
      {
        id: 7,
        name: "Ayesha Malik",
        role: "Backend Developer",
        image: "/ayesha.jpg",
        bio: "Specializes in building robust and scalable server-side applications with modern technologies.",
        skills: ["Node.js", "Python", "PostgreSQL", "API Design"],
        social: { linkedin: "#", github: "#" }
      },
      {
        id: 8,
        name: "Omar Hassan",
        role: "Full Stack Developer",
        image: "/team/omar-hassan.jpg",
        bio: "Experienced in developing end-to-end web applications with focus on performance and user experience.",
        skills: ["MERN Stack", "AWS", "DevOps", "Testing"],
        social: { linkedin: "#", github: "#" }
      }
    ],
    design: [
      {
        id: 6,
        name: "Bilal Siddiqui",
        role: "Frontend Architect",
        image: "/team/bilal-siddiqui.jpg",
        bio: "Expert in building scalable frontend architectures and optimizing web performance for large applications.",
        skills: ["Vue.js", "Nuxt.js", "GraphQL", "Performance Optimization"],
        social: { linkedin: "#", github: "#" }
      },
      {
        id: 10,
        name: "Yusuf Abdullah",
        role: "Product Designer",
        image: "/team/yusuf-abdullah.jpg",
        bio: "Focuses on user-centered design principles to create products that solve real problems.",
        skills: ["Product Strategy", "User Research", "Wireframing", "Usability Testing"],
        social: { linkedin: "#", dribbble: "#" }
      }
    ],
    marketing: [
      {
        id: 11,
        name: "Sara Ibrahim",
        role: "Digital Marketing Manager",
        image: "/sara.jpg",
        bio: "Develops and executes comprehensive digital marketing strategies to drive growth and engagement.",
        skills: ["SEO", "Content Strategy", "Social Media", "Analytics"],
        social: { linkedin: "#", twitter: "#" }
      },
      {
        id: 12,
        name: "Hamza Farooq",
        role: "Content Strategist",
        image: "/team/hamza-farooq.jpg",
        bio: "Creates compelling content that resonates with target audiences and supports business objectives.",
        skills: ["Content Writing", "SEO", "Copywriting", "Strategy"],
        social: { linkedin: "#", medium: "#" }
      }
    ]
  };

export const servicesData = [
    {
      id: 1,
      title: "Web Development",
      description: "Complete web solutions including frontend, backend, and full-stack development",
      features: [
        "Custom Website Development",
        "E-commerce Solutions", 
        "WordPress Development",
        "React/Next.js Applications",
        "API Development & Integration",
        "Performance Optimization",
        "SEO Friendly Development",
        "Responsive Design"
      ],
      technologies: ["HTML/CSS/JS", "React", "Next.js", "Node.js", "PHP", "Python"],
      icon: "🌐",
      gradient: "from-blue-500/10 to-cyan-500/10"
    },
    {
      id: 2,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android platforms",
      features: [
        "React Native Development",
        "Flutter Applications",
        "iOS & Android Native",
        "App Store Deployment",
        "Push Notifications",
        "Offline Functionality",
        "UI/UX Mobile Design",
        "App Maintenance"
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
      icon: "📱",
      gradient: "from-green-500/10 to-emerald-500/10"
    },
    {
      id: 3,
      title: "Software Development",
      description: "Custom software solutions tailored to your business requirements",
      features: [
        "Desktop Applications",
        "Enterprise Software",
        "SaaS Products",
        "Custom Business Solutions",
        "System Architecture",
        "Performance Optimization",
        "Database Design",
        "Legacy System Modernization"
      ],
      technologies: ["Java", "C#", "Python", ".NET", "Electron"],
      icon: "💻",
      gradient: "from-purple-500/10 to-pink-500/10"
    },
    {
      id: 4,
      title: "Cloud Services",
      description: "Scalable cloud infrastructure and deployment solutions for modern applications",
      features: [
        "AWS/Azure/GCP Setup",
        "Serverless Architecture",
        "Cloud Migration Services",
        "Auto Scaling Solutions",
        "Load Balancing",
        "CDN Implementation",
        "Database Hosting",
        "Disaster Recovery"
      ],
      technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"],
      icon: "☁️",
      gradient: "from-orange-500/10 to-red-500/10"
    },
    {
      id: 5,
      title: "AI/ML Solutions",
      description: "Intelligent solutions powered by artificial intelligence and machine learning",
      features: [
        "Machine Learning Models",
        "Natural Language Processing",
        "Computer Vision Solutions",
        "Predictive Analytics",
        "AI Chatbots",
        "Data Mining & Analysis",
        "AI Integration Services",
        "Custom AI Solutions"
      ],
      technologies: ["Python", "TensorFlow", "PyTorch", "OpenAI", "Scikit-learn"],
      icon: "🤖",
      gradient: "from-indigo-500/10 to-purple-500/10"
    },
    {
      id: 6,
      title: "Blockchain Development",
      description: "Decentralized applications and blockchain solutions for modern businesses",
      features: [
        "Smart Contract Development",
        "DApp Development",
        "NFT Marketplaces",
        "Web3 Integration",
        "Token Development",
        "Blockchain Consulting",
        "Crypto Wallet Integration",
        "DeFi Solutions"
      ],
      technologies: ["Solidity", "Web3.js", "Ethereum", "IPFS", "Hardhat"],
      icon: "⛓️",
      gradient: "from-yellow-500/10 to-amber-500/10"
    },
    {
      id: 7,
      title: "Cybersecurity",
      description: "Comprehensive security solutions to protect your digital assets and data",
      features: [
        "Security Audits & Assessment",
        "Penetration Testing",
        "Data Encryption Services",
        "Firewall Configuration",
        "Security Monitoring",
        "Incident Response",
        "Vulnerability Management",
        "Security Training"
      ],
      technologies: ["SSL/TLS", "OAuth", "JWT", "Security Tools", "Encryption"],
      icon: "🔒",
      gradient: "from-red-500/10 to-rose-500/10"
    },
    {
      id: 8,
      title: "Digital Marketing",
      description: "Strategic marketing solutions to grow your online presence and reach",
      features: [
        "SEO Optimization",
        "Social Media Marketing",
        "PPC Advertising Campaigns",
        "Content Strategy & Creation",
        "Email Marketing",
        "Analytics & Reporting",
        "Conversion Rate Optimization",
        "Brand Management"
      ],
      technologies: ["Google Analytics", "Meta Ads", "Google Ads", "SEMrush", "HubSpot"],
      icon: "📈",
      gradient: "from-teal-500/10 to-cyan-500/10"
    },
    {
      id: 9,
      title: "IT Consulting",
      description: "Strategic technology consulting to drive your business growth and efficiency",
      features: [
        "Technology Strategy Planning",
        "Digital Transformation",
        "System Architecture Design",
        "Process Optimization",
        "Technology Stack Selection",
        "Project Management",
        "Team Training & Development",
        "Ongoing IT Support"
      ],
      technologies: ["Agile/Scrum", "ITIL", "PMI", "Enterprise Architecture"],
      icon: "💼",
      gradient: "from-slate-500/10 to-gray-500/10"
    },
    {
      id: 10,
      title: "Maintenance & Support",
      description: "Ongoing maintenance and support services to keep your systems running smoothly",
      features: [
        "24/7 System Monitoring",
        "Regular Updates & Patches",
        "Bug Fixing & Troubleshooting",
        "Performance Optimization",
        "Security Updates",
        "Technical Support",
        "Backup Management",
        "Disaster Recovery"
      ],
      technologies: ["Monitoring Tools", "Backup Systems", "Support Platforms"],
      icon: "🔧",
      gradient: "from-emerald-500/10 to-green-500/10"
    },
    {
      id: 11,
      title: "Web Hosting & Domain",
      description: "Reliable hosting solutions and comprehensive domain management services",
      features: [
        "Shared & VPS Hosting",
        "Domain Registration & Transfer",
        "SSL Certificate Setup",
        "Business Email Hosting",
        "CDN Implementation",
        "Backup Solutions",
        "Server Monitoring",
        "Migration Services"
      ],
      technologies: ["cPanel", "WHM", "CloudLinux", "LiteSpeed", "Cloudflare"],
      icon: "🚀",
      gradient: "from-violet-500/10 to-purple-500/10"
    },
    {
      id: 12,
      title: "Frontend Development",
      description: "Modern, responsive frontend development with focus on user experience",
      features: [
        "React/Vue/Angular Development",
        "Responsive Web Design",
        "UI/UX Implementation",
        "Performance Optimization",
        "Cross-browser Compatibility",
        "Progressive Web Apps",
        "Animation & Interactions",
        "Accessibility Compliance"
      ],
      technologies: ["React", "Vue", "Angular", "TypeScript", "Tailwind"],
      icon: "🎨",
      gradient: "from-pink-500/10 to-rose-500/10"
    },
    {
      id: 13,
      title: "Backend Development",
      description: "Robust backend systems and API development for scalable applications",
      features: [
        "Node.js/Python/Java Backend",
        "Database Design & Management",
        "REST & GraphQL APIs",
        "Microservices Architecture",
        "Authentication Systems",
        "Server Optimization",
        "API Documentation",
        "Third-party Integrations"
      ],
      technologies: ["Node.js", "Python", "Java", "PostgreSQL", "MongoDB"],
      icon: "⚙️",
      gradient: "from-amber-500/10 to-orange-500/10"
    }
  ];

export const techData = {
    frontend: {
      title: "Frontend Development",
      skills: [
        { name: "React", level: 95 },
        { name: "Next.js", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Vue.js", level: 75 },
        { name: "Angular", level: 70 }
      ],
      color: "from-blue-500 to-cyan-500"
    },
    backend: {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Express", level: 85 },
        { name: "Django", level: 80 },
        { name: "Flask", level: 75 },
        { name: "PHP", level: 70 },
        { name: "Ruby on Rails", level: 65 }
      ],
      color: "from-purple-500 to-pink-500"
    },
    database: {
      title: "Database & Storage",
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "PostgreSQL", level: 75 },
        { name: "Redis", level: 70 },
        { name: "Firebase", level: 75 },
        { name: "Elasticsearch", level: 65 }
      ],
      color: "from-amber-500 to-orange-500"
    },
    cloud: {
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS", level: 80 },
        { name: "Google Cloud", level: 75 },
        { name: "Docker", level: 85 },
        { name: "Kubernetes", level: 75 },
        { name: "CI/CD", level: 80 },
        { name: "Terraform", level: 70 }
      ],
      color: "from-green-500 to-teal-500"
    }
  };

export const projectsData = [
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

export const jobOpenings = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      category: "development",
      type: "Full-time",
      location: "Lahore, Pakistan",
      experience: "3-5 years",
      description: "We are looking for an experienced React developer to join our frontend team and help build innovative web applications.",
      requirements: [
        "Strong experience with React.js and Next.js",
        "Proficiency in JavaScript/TypeScript",
        "Experience with state management (Redux/Zustand)",
        "Knowledge of modern CSS frameworks (Tailwind CSS)"
      ],
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"]
    },
    {
      id: 2,
      title: "UI/UX Designer",
      category: "design",
      type: "Full-time",
      location: "Remote",
      experience: "2-4 years",
      description: "Join our design team to create beautiful, user-friendly interfaces for web and mobile applications.",
      requirements: [
        "Portfolio demonstrating UI/UX design skills",
        "Proficiency in Figma, Adobe XD, or Sketch",
        "Understanding of user-centered design principles",
        "Experience with design systems"
      ],
      skills: ["Figma", "UI Design", "UX Research", "Prototyping"]
    },
    {
      id: 3,
      title: "Backend Developer (Node.js)",
      category: "development",
      type: "Full-time",
      location: "Lahore, Pakistan",
      experience: "2-4 years",
      description: "Help us build scalable backend services and APIs for our client projects.",
      requirements: [
        "Experience with Node.js and Express.js",
        "Database knowledge (MongoDB, PostgreSQL)",
        "API design and development",
        "Understanding of authentication methods"
      ],
      skills: ["Node.js", "Express", "MongoDB", "REST APIs"]
    },
    {
      id: 4,
      title: "DevOps Engineer",
      category: "devops",
      type: "Full-time",
      location: "Remote",
      experience: "3-5 years",
      description: "Manage our infrastructure and deployment processes for various projects.",
      requirements: [
        "Experience with AWS/Azure/GCP",
        "Docker and Kubernetes knowledge",
        "CI/CD pipeline setup",
        "Infrastructure as Code (Terraform)"
      ],
      skills: ["AWS", "Docker", "Kubernetes", "CI/CD"]
    },
    {
      id: 5,
      title: "Digital Marketing Specialist",
      category: "marketing",
      type: "Full-time",
      location: "Lahore, Pakistan",
      experience: "2-3 years",
      description: "Develop and execute digital marketing strategies to help our clients grow.",
      requirements: [
        "Experience with SEO and SEM",
        "Social media marketing skills",
        "Content strategy development",
        "Analytics and reporting"
      ],
      skills: ["SEO", "Social Media", "Content Marketing", "Analytics"]
    }
  ];

export const benefits = [
    {
      icon: "💼",
      title: "Competitive Salary",
      description: "We offer industry-competitive compensation packages."
    },
    {
      icon: "🏠",
      title: "Flexible Work",
      description: "Remote work options and flexible hours for better work-life balance."
    },
    {
      icon: "📚",
      title: "Learning Budget",
      description: "Annual budget for courses, conferences, and skill development."
    },
    {
      icon: "🏥",
      title: "Health Insurance",
      description: "Comprehensive health coverage for you and your family."
    },
    {
      icon: "🎯",
      title: "Career Growth",
      description: "Clear career paths and opportunities for advancement."
    },
    {
      icon: "🍕",
      title: "Team Events",
      description: "Team building activities and company events."
    }
  ];

export const courses = [
  {
    id: 'full-stack-web-development',
    title: 'Full-Stack Web Development',
    subtitle: 'HTML • CSS • JavaScript • React • Node.js • MongoDB • PostgreSQL',
    category: 'Development',
    level: 'Beginner → Advanced',
    duration: '4 months',
    intensity: '15-20 hours/week',
    features: [
      'Modern React with Hooks & Context API',
      'Node.js, Express & RESTful APIs',
      'Database Design & Optimization',
      'Authentication & Authorization',
      'Deployment & DevOps Basics',
      'Real-time Features with Socket.io',
      'Performance Optimization',
      'Capstone Project & Portfolio Development'
    ],
    outcomes: [
      'Build production-ready web applications',
      'Master both frontend and backend technologies',
      'Deploy and maintain live applications',
      'Prepare for junior full-stack roles'
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'JWT', 'Docker'],
    popular: true
  },
  {
    id: 'python-data-science',
    title: 'Python & Data Science',
    subtitle: 'Python • Pandas • NumPy • Scikit-learn • SQL • Data Visualization',
    category: 'Data Science',
    level: 'Beginner → Intermediate',
    duration: '3 months',
    intensity: '12-15 hours/week',
    features: [
      'Python Programming Fundamentals',
      'Data Analysis with Pandas & NumPy',
      'Machine Learning Algorithms',
      'Data Visualization with Matplotlib & Seaborn',
      'SQL for Data Analysis',
      'Statistical Analysis & Hypothesis Testing',
      'Real-world Data Projects',
      'Model Deployment Basics'
    ],
    outcomes: [
      'Analyze and visualize complex datasets',
      'Build and evaluate ML models',
      'Create data-driven insights and reports',
      'Prepare for data analyst roles'
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'SQL', 'Matplotlib'],
    popular: false
  },
  {
    id: 'java-spring-development',
    title: 'Java & Spring Boot Development',
    subtitle: 'Java • Spring Boot • Microservices • Hibernate • REST APIs',
    category: 'Development',
    level: 'Intermediate → Advanced',
    duration: '4 months',
    intensity: '15-20 hours/week',
    features: [
      'Core Java & OOP Principles',
      'Spring Boot & Spring Framework',
      'REST API Development',
      'Database Integration with Hibernate',
      'Microservices Architecture',
      'Testing & Debugging',
      'Security & Authentication',
      'Enterprise Application Patterns'
    ],
    outcomes: [
      'Build enterprise-grade applications',
      'Master Spring ecosystem',
      'Design scalable microservices',
      'Prepare for Java developer roles'
    ],
    technologies: ['Java', 'Spring Boot', 'Hibernate', 'Maven', 'JUnit', 'Docker'],
    popular: true
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    subtitle: 'React Native • Expo • Firebase • Mobile UI/UX',
    category: 'Mobile Development',
    level: 'Beginner → Intermediate',
    duration: '3 months',
    intensity: '12-15 hours/week',
    features: [
      'Cross-platform Development',
      'Native Device APIs',
      'State Management',
      'Firebase Integration',
      'App Store Deployment',
      'Performance Optimization',
      'Offline Capabilities',
      'UI/UX for Mobile'
    ],
    outcomes: [
      'Build and publish mobile apps',
      'Work with device hardware APIs',
      'Create responsive mobile interfaces',
      'Deploy to Apple & Google stores'
    ],
    technologies: ['React Native', 'Expo', 'Firebase', 'Redux', 'Jest'],
    popular: false
  },
  {
    id: 'wordpress-development',
    title: 'WordPress Development',
    subtitle: 'WordPress • PHP • Theme Development • Plugin Development • WooCommerce',
    category: 'Development',
    level: 'Beginner → Advanced',
    duration: '2 months',
    intensity: '10-12 hours/week',
    features: [
      'WordPress Theme Development',
      'Custom Plugin Creation',
      'WooCommerce Integration',
      'PHP for WordPress',
      'Security Best Practices',
      'Performance Optimization',
      'API Integration',
      'Website Migration'
    ],
    outcomes: [
      'Build custom WordPress websites',
      'Create themes and plugins',
      'Set up e-commerce solutions',
      'Start freelance business'
    ],
    technologies: ['WordPress', 'PHP', 'MySQL', 'JavaScript', 'REST API'],
    popular: true
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design Professional',
    subtitle: 'Figma • User Research • Prototyping • Design Systems',
    category: 'Design',
    level: 'Beginner → Intermediate',
    duration: '3 months',
    intensity: '10-15 hours/week',
    features: [
      'User Research & Personas',
      'Wireframing & Prototyping',
      'Design Systems & Components',
      'Usability Testing',
      'Interactive Prototypes',
      'Mobile-First Design',
      'Portfolio Development',
      'Design Thinking Process'
    ],
    outcomes: [
      'Design user-centered interfaces',
      'Create professional prototypes',
      'Build comprehensive design systems',
      'Prepare for UX designer roles'
    ],
    technologies: ['Figma', 'Adobe XD', 'Prototyping', 'User Testing'],
    popular: false
  },
  {
    id: 'devops-cloud',
    title: 'DevOps & Cloud Engineering',
    subtitle: 'Docker • Kubernetes • AWS • CI/CD • Linux',
    category: 'DevOps',
    level: 'Intermediate → Advanced',
    duration: '4 months',
    intensity: '15-20 hours/week',
    features: [
      'Containerization with Docker',
      'Orchestration with Kubernetes',
      'AWS Cloud Services',
      'CI/CD Pipeline Setup',
      'Infrastructure as Code',
      'Monitoring & Logging',
      'Linux Administration',
      'Security Best Practices'
    ],
    outcomes: [
      'Deploy and manage cloud infrastructure',
      'Automate development workflows',
      'Master container technologies',
      'Prepare for DevOps engineer roles'
    ],
    technologies: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'Jenkins'],
    popular: true
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Strategy',
    subtitle: 'SEO • Social Media • Content Marketing • Analytics',
    category: 'Marketing',
    level: 'Beginner → Intermediate',
    duration: '2 months',
    intensity: '8-10 hours/week',
    features: [
      'Search Engine Optimization',
      'Social Media Marketing',
      'Content Strategy',
      'Google Analytics',
      'Email Marketing',
      'Conversion Optimization',
      'Marketing Automation',
      'Campaign Management'
    ],
    outcomes: [
      'Develop comprehensive marketing strategies',
      'Optimize for search engines',
      'Analyze marketing performance',
      'Grow online presence'
    ],
    technologies: ['Google Analytics', 'SEO Tools', 'Social Media', 'Email Marketing'],
    popular: false
  }
];

