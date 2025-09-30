"use client";

import { useState } from 'react';

export default function Services() {
  const [activeService, setActiveService] = useState(1);

  const servicesData = [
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
      icon: "🌐"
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
      icon: "📱"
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
      icon: "💻"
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
      icon: "☁️"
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
      icon: "🤖"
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
      icon: "⛓️"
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
      icon: "🔒"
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
      icon: "📈"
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
      icon: "💼"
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
      icon: "🔧"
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
      icon: "🚀"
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
      icon: "🎨"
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
      icon: "⚙️"
    }
  ];

  const activeServiceData = servicesData.find(service => service.id === activeService);

  return (
    <section id="services" className="py-20 bg-slate-50 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
            Our Comprehensive Services
          </h2>
          <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
            We offer end-to-end digital solutions to transform your business. 
            From concept to deployment, we provide everything you need to succeed in the digital world.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Services List - Left Side */}
          <div className="lg:w-2/5">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-xl font-semibold mb-6 text-slate-900">All Services</h3>
              <div className="space-y-3">
                {servicesData.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setActiveService(service.id)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                      activeService === service.id
                        ? 'bg-blue-50 border border-blue-200 shadow-sm'
                        : 'bg-slate-50 border border-slate-100 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl">{service.icon}</span>
                      <div className="flex-1">
                        <h4 className={`font-medium ${
                          activeService === service.id ? 'text-blue-700' : 'text-slate-700'
                        }`}>
                          {service.title}
                        </h4>
                        <p className="text-sm text-slate-500 mt-1 line-clamp-1">
                          {service.description}
                        </p>
                      </div>
                      {activeService === service.id && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-6 text-center border border-slate-200 shadow-sm">
                <div className="text-2xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-sm text-slate-600">Projects Delivered</div>
              </div>
              <div className="bg-white rounded-xl p-6 text-center border border-slate-200 shadow-sm">
                <div className="text-2xl font-bold text-purple-600 mb-2">150+</div>
                <div className="text-sm text-slate-600">Happy Clients</div>
              </div>
            </div>
          </div>

          {/* Service Details - Right Side */}
          <div className="lg:w-3/5">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 h-full">
              {activeServiceData && (
                <>
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-4xl">{activeServiceData.icon}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{activeServiceData.title}</h3>
                      <p className="text-slate-600 mt-2">{activeServiceData.description}</p>
                    </div>
                  </div>

                  {/* Features Grid */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold mb-4 text-slate-900">What We Offer</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {activeServiceData.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                          <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          </div>
                          <span className="text-slate-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold mb-4 text-slate-900">Technologies We Use</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeServiceData.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-200">
                    <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors duration-300">
                      Start Project
                    </button>
                    <button className="px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-colors duration-300">
                      Learn More
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Let's discuss your project and find the perfect solution for your business needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors duration-300">
                Get Free Consultation
              </button>
              <button className="px-8 py-3 bg-transparent border border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors duration-300">
                View Our Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}