"use client";

import { useState } from 'react';

export default function Services() {
  const [activeService, setActiveService] = useState(null);

  const servicesData = [
    {
      id: 1,
      title: "Web Development",
      category: "Development",
      description: "Build modern, responsive websites and web applications that drive business growth",
      features: [
        "Custom WordPress Development",
        "React.js & Next.js Applications",
        "E-commerce Solutions",
        "Progressive Web Apps (PWA)",
        "API Integration & Development",
        "Performance Optimization",
        "Cross-browser Compatibility",
        "Web Security Implementation"
      ],
      technologies: ["React", "Next.js", "Vue", "Angular", "WordPress", "Node.js"],
      background: "bg-gradient-to-br from-blue-600/20 to-purple-600/20"
    },
    {
      id: 2,
      title: "Mobile App Development",
      category: "Development",
      description: "Native and cross-platform mobile applications for iOS and Android",
      features: [
        "React Native Development",
        "Flutter Applications",
        "iOS & Android Native",
        "App Store Deployment",
        "Push Notifications",
        "Offline Functionality",
        "UI/UX Mobile Design",
        "App Maintenance & Updates"
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
      background: "bg-gradient-to-br from-green-600/20 to-blue-600/20"
    },
    {
      id: 3,
      title: "Backend Development",
      category: "Development",
      description: "Robust server-side solutions and API development for scalable applications",
      features: [
        "REST & GraphQL APIs",
        "Microservices Architecture",
        "Database Design & Optimization",
        "Server Configuration",
        "Authentication Systems",
        "Payment Integration",
        "Cloud Services Integration",
        "API Documentation"
      ],
      technologies: ["Node.js", "Python", "Java", "PHP", "Ruby", "Go"],
      background: "bg-gradient-to-br from-orange-600/20 to-red-600/20"
    },
    {
      id: 4,
      title: "Cloud & DevOps",
      category: "Infrastructure",
      description: "Complete cloud infrastructure and continuous deployment solutions",
      features: [
        "AWS/Azure/Google Cloud Setup",
        "CI/CD Pipeline Implementation",
        "Docker & Kubernetes",
        "Serverless Architecture",
        "Infrastructure as Code",
        "Monitoring & Logging",
        "Auto-scaling Solutions",
        "Disaster Recovery"
      ],
      technologies: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"],
      background: "bg-gradient-to-br from-cyan-600/20 to-blue-600/20"
    },
    {
      id: 5,
      title: "Web Hosting & Domains",
      category: "Infrastructure",
      description: "Reliable hosting solutions and domain management services",
      features: [
        "Shared & VPS Hosting",
        "Dedicated Servers",
        "Domain Registration & Transfer",
        "SSL Certificate Setup",
        "Email Hosting",
        "CDN Implementation",
        "Backup Solutions",
        "24/7 Server Monitoring"
      ],
      technologies: ["cPanel", "WHM", "CloudLinux", "LiteSpeed", "Cloudflare"],
      background: "bg-gradient-to-br from-purple-600/20 to-pink-600/20"
    },
    {
      id: 6,
      title: "Database Solutions",
      category: "Development",
      description: "Advanced database management and optimization services",
      features: [
        "Database Design & Architecture",
        "Query Optimization",
        "Data Migration Services",
        "Backup & Recovery",
        "NoSQL Solutions",
        "Real-time Databases",
        "Data Security",
        "Performance Tuning"
      ],
      technologies: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Firebase"],
      background: "bg-gradient-to-br from-yellow-600/20 to-orange-600/20"
    },
    {
      id: 7,
      title: "UI/UX Design",
      category: "Design",
      description: "User-centered design solutions that enhance user experience",
      features: [
        "User Research & Analysis",
        "Wireframing & Prototyping",
        "Interactive Mockups",
        "Design Systems",
        "User Testing",
        "Accessibility Compliance",
        "Mobile-First Design",
        "Brand Identity"
      ],
      technologies: ["Figma", "Adobe XD", "Sketch", "InVision", "Framer"],
      background: "bg-gradient-to-br from-pink-600/20 to-rose-600/20"
    },
    {
      id: 8,
      title: "Digital Marketing",
      category: "Marketing",
      description: "Comprehensive digital marketing strategies to grow your online presence",
      features: [
        "SEO Optimization",
        "Social Media Marketing",
        "PPC Advertising",
        "Content Strategy",
        "Email Marketing",
        "Analytics & Reporting",
        "Conversion Optimization",
        "Brand Management"
      ],
      technologies: ["Google Analytics", "Meta Ads", "Google Ads", "HubSpot"],
      background: "bg-gradient-to-br from-teal-600/20 to-green-600/20"
    },
    {
      id: 9,
      title: "E-commerce Solutions",
      category: "Development",
      description: "Complete online store development and management solutions",
      features: [
        "Shopping Cart Development",
        "Payment Gateway Integration",
        "Inventory Management",
        "Order Processing System",
        "Multi-vendor Platforms",
        "Mobile Commerce",
        "Security Compliance",
        "Performance Optimization"
      ],
      technologies: ["Shopify", "WooCommerce", "Magento", "BigCommerce"],
      background: "bg-gradient-to-br from-amber-600/20 to-orange-600/20"
    },
    {
      id: 10,
      title: "AI & Machine Learning",
      category: "Advanced",
      description: "Intelligent solutions powered by artificial intelligence and machine learning",
      features: [
        "Custom AI Solutions",
        "Machine Learning Models",
        "Natural Language Processing",
        "Computer Vision",
        "Predictive Analytics",
        "Chatbot Development",
        "Data Mining",
        "AI Integration"
      ],
      technologies: ["Python", "TensorFlow", "PyTorch", "OpenAI", "ML.NET"],
      background: "bg-gradient-to-br from-indigo-600/20 to-purple-600/20"
    },
    {
      id: 11,
      title: "Cybersecurity",
      category: "Security",
      description: "Comprehensive security solutions to protect your digital assets",
      features: [
        "Security Audits",
        "Vulnerability Assessment",
        "Penetration Testing",
        "Security Monitoring",
        "Incident Response",
        "Data Encryption",
        "Firewall Configuration",
        "Security Training"
      ],
      technologies: ["SSL/TLS", "OAuth", "JWT", "PenTesting Tools", "Security APIs"],
      background: "bg-gradient-to-br from-red-600/20 to-rose-600/20"
    },
    {
      id: 12,
      title: "IT Consulting",
      category: "Business",
      description: "Strategic technology consulting to drive your business forward",
      features: [
        "Technology Strategy",
        "Digital Transformation",
        "System Architecture",
        "Process Optimization",
        "Technology Stack Selection",
        "Project Management",
        "Team Training",
        "Ongoing Support"
      ],
      technologies: ["Agile", "Scrum", "ITIL", "PMI", "Enterprise Architecture"],
      background: "bg-gradient-to-br from-slate-600/20 to-gray-600/20"
    }
  ];

  const categories = [...new Set(servicesData.map(service => service.category))];

  return (
    <section id="services" className="py-20 bg-slate-900 text-slate-100 overflow-hidden">
      <div className="max-w-8xl mx-auto px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium">
              Our Services
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400">
            Comprehensive Digital Solutions
          </h2>
          <p className="text-slate-300 text-xl max-w-4xl mx-auto leading-relaxed">
            We provide end-to-end technology services tailored to drive your business growth. 
            From development to deployment, we have got you covered with cutting-edge solutions.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            className="px-6 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-300 hover:bg-slate-700 hover:border-blue-500/50 transition-all duration-300 font-medium"
            onClick={() => setActiveService(null)}
          >
            All Services
          </button>
          {categories.map(category => (
            <button
              key={category}
              className="px-6 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-300 hover:bg-slate-700 hover:border-purple-500/50 transition-all duration-300 font-medium"
              onClick={() => setActiveService(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Enhanced Services Grid again */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-20">
          {servicesData
            .filter(service => !activeService || service.category === activeService)
            .map((service, index) => (
              <div
                key={service.id}
                className="group relative h-full cursor-pointer"
                onMouseEnter={() => setActiveService(service.category)}
                onMouseLeave={() => setActiveService(null)}
              >
                {/* Main Card */}
                <div className={`relative h-full p-8 rounded-2xl border border-slate-700/50 backdrop-blur-sm 
                  transition-all duration-500 ease-out overflow-hidden
                  ${service.background}
                  group-hover:scale-105 group-hover:border-blue-500/30 group-hover:shadow-2xl group-hover:shadow-blue-500/10`}>

                  {/* Animated Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-slate-900/50 to-slate-900/80 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col">
                    
                    {/* Category Badge */}
                    <div className="inline-flex items-center px-3 py-1 bg-slate-800/80 border border-slate-700 rounded-full mb-6 self-start">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse" />
                      <span className="text-xs font-medium text-slate-300">{service.category}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:bg-clip-text group-hover:text-transparent 
                      group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-500">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-300 mb-6 leading-relaxed flex-grow">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-3 mb-6">
                      {service.features.slice(0, 4).map((feature, idx) => (
                        <div key={idx} className="flex items-start">
                          <div className="w-5 h-5 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mr-3 mt-0.5 
                            group-hover:bg-blue-500/30 group-hover:scale-110 transition-all duration-300">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                          </div>
                          <span className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                            {feature}
                          </span>
                        </div>
                      ))}
                      {service.features.length > 4 && (
                        <div className="text-slate-500 text-sm font-medium pl-8">
                          +{service.features.length - 4} more features
                        </div>
                      )}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.technologies.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-slate-800/50 border border-slate-700 rounded-lg text-xs text-slate-400 
                            group-hover:bg-blue-500/10 group-hover:border-blue-500/30 group-hover:text-blue-300 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {service.technologies.length > 3 && (
                        <span className="px-3 py-1 bg-slate-800/50 border border-slate-700 rounded-lg text-xs text-slate-500">
                          +{service.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* CTA Button */}
                    <div className="mt-auto pt-6 border-t border-slate-700/50 group-hover:border-blue-500/30 transition-colors duration-300">
                      <button className="w-full py-3 px-4 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-300 
                        group-hover:bg-blue-500/10 group-hover:border-blue-500/30 group-hover:text-blue-400 
                        transition-all duration-300 font-medium flex items-center justify-center">
                        Get Started
                        <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
                          fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Enhanced Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { number: "200+", label: "Projects Completed", color: "blue" },
            { number: "50+", label: "Happy Clients", color: "purple" },
            { number: "15+", label: "Team Experts", color: "green" },
            { number: "5+", label: "Years Experience", color: "orange" }
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-slate-800/30 border border-slate-700/50 rounded-2xl backdrop-blur-sm 
                hover:border-blue-500/30 hover:bg-slate-800/50 transition-all duration-300 group cursor-pointer"
            >
              <div className={`text-3xl lg:text-4xl font-bold mb-2 bg-clip-text text-transparent 
                bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-600 group-hover:scale-110 transition-transform duration-300`}>
                {stat.number}
              </div>
              <div className="text-slate-300 text-sm font-medium uppercase tracking-wider group-hover:text-white transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8 lg:p-12 backdrop-blur-sm">
          <h3 className="text-3xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Our Development Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery & Planning", desc: "Requirements analysis and project planning" },
              { step: "02", title: "Design & Prototyping", desc: "UI/UX design and interactive prototypes" },
              { step: "03", title: "Development & Testing", desc: "Agile development with continuous testing" },
              { step: "04", title: "Deployment & Support", desc: "Launch and ongoing maintenance" }
            ].map((process, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center 
                  text-white font-bold text-xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  {process.step}
                </div>
                <h4 className="text-lg font-semibold mb-2 text-white">{process.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{process.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}