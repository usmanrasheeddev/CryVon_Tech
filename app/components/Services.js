"use client";

import { useState, useEffect } from 'react';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const servicesData = [
    {
      id: 1,
      title: "Web Development",
      category: "development",
      icon: "💻",
      description: "Complete web solutions from simple sites to complex applications",
      features: ["Frontend Development", "Backend Development", "E-commerce", "WordPress", "React/Next.js", "API Integration"],
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-gradient-to-br from-blue-500/10 to-cyan-500/10",
      link: "/services/web-development"
    },
    {
      id: 2,
      title: "Mobile Development",
      category: "development",
      icon: "📱",
      description: "Native and cross-platform mobile apps for iOS and Android",
      features: ["React Native", "Flutter", "iOS/Android", "App Store Deployment", "Push Notifications", "Offline Support"],
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-gradient-to-br from-green-500/10 to-emerald-500/10",
      link: "/services/mobile-development"
    },
    {
      id: 3,
      title: "Software Development",
      category: "development",
      icon: "⚙️",
      description: "Custom software solutions for your business needs",
      features: ["Desktop Applications", "Enterprise Software", "SaaS Products", "Custom Solutions", "System Architecture", "Performance Optimization"],
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-purple-500/10 to-pink-500/10",
      link: "/services/software-development"
    },
    {
      id: 4,
      title: "Cloud Services",
      category: "infrastructure",
      icon: "☁️",
      description: "Scalable cloud infrastructure and deployment solutions",
      features: ["AWS/Azure/GCP", "Serverless Architecture", "Cloud Migration", "Auto Scaling", "Load Balancing", "CDN Setup"],
      color: "from-orange-500 to-red-500",
      bgColor: "bg-gradient-to-br from-orange-500/10 to-red-500/10",
      link: "/services/cloud-services"
    },
    {
      id: 5,
      title: "AI/ML Solutions",
      category: "advanced",
      icon: "🤖",
      description: "Intelligent solutions powered by artificial intelligence",
      features: ["Machine Learning", "Natural Language Processing", "Computer Vision", "Predictive Analytics", "Chatbots", "AI Integration"],
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-gradient-to-br from-indigo-500/10 to-purple-500/10",
      link: "/services/ai-ml"
    },
    {
      id: 6,
      title: "Blockchain",
      category: "advanced",
      icon: "⛓️",
      description: "Decentralized applications and blockchain solutions",
      features: ["Smart Contracts", "DApp Development", "NFT Marketplaces", "Web3 Integration", "Token Development", "Blockchain Consulting"],
      color: "from-yellow-500 to-amber-500",
      bgColor: "bg-gradient-to-br from-yellow-500/10 to-amber-500/10",
      link: "/services/blockchain"
    },
    {
      id: 7,
      title: "Cybersecurity",
      category: "security",
      icon: "🔒",
      description: "Complete security solutions to protect your digital assets",
      features: ["Security Audits", "Penetration Testing", "Data Encryption", "Firewall Setup", "Security Monitoring", "Incident Response"],
      color: "from-red-500 to-rose-500",
      bgColor: "bg-gradient-to-br from-red-500/10 to-rose-500/10",
      link: "/services/cybersecurity"
    },
    {
      id: 8,
      title: "Digital Marketing",
      category: "marketing",
      icon: "📈",
      description: "Grow your online presence with strategic marketing",
      features: ["SEO Optimization", "Social Media Marketing", "PPC Campaigns", "Content Strategy", "Email Marketing", "Analytics"],
      color: "from-teal-500 to-cyan-500",
      bgColor: "bg-gradient-to-br from-teal-500/10 to-cyan-500/10",
      link: "/services/digital-marketing"
    },
    {
      id: 9,
      title: "IT Consulting",
      category: "business",
      icon: "💼",
      description: "Strategic technology consulting for business growth",
      features: ["Technology Strategy", "Digital Transformation", "System Architecture", "Process Optimization", "Team Training", "Ongoing Support"],
      color: "from-slate-600 to-gray-600",
      bgColor: "bg-gradient-to-br from-slate-600/10 to-gray-600/10",
      link: "/services/it-consulting"
    },
    {
      id: 10,
      title: "Maintenance & Support",
      category: "support",
      icon: "🔧",
      description: "Ongoing maintenance and support services",
      features: ["24/7 Monitoring", "Regular Updates", "Bug Fixing", "Performance Optimization", "Security Patches", "Technical Support"],
      color: "from-emerald-500 to-green-500",
      bgColor: "bg-gradient-to-br from-emerald-500/10 to-green-500/10",
      link: "/services/maintenance"
    },
    {
      id: 11,
      title: "Web Hosting & Domain",
      category: "infrastructure",
      icon: "🌐",
      description: "Reliable hosting and domain management services",
      features: ["Shared/VPS Hosting", "Domain Registration", "SSL Certificates", "Email Hosting", "CDN Setup", "Backup Solutions"],
      color: "from-violet-500 to-purple-500",
      bgColor: "bg-gradient-to-br from-violet-500/10 to-purple-500/10",
      link: "/services/hosting-domain"
    },
    {
      id: 12,
      title: "Frontend Development",
      category: "development",
      icon: "🎨",
      description: "Modern, responsive frontend development",
      features: ["React/Vue/Angular", "Responsive Design", "UI/UX Implementation", "Performance Optimization", "Cross-browser Testing", "Progressive Web Apps"],
      color: "from-pink-500 to-rose-500",
      bgColor: "bg-gradient-to-br from-pink-500/10 to-rose-500/10",
      link: "/services/frontend"
    },
    {
      id: 13,
      title: "Backend Development",
      category: "development",
      icon: "🔧",
      description: "Robust backend systems and API development",
      features: ["Node.js/Python/Java", "Database Design", "API Development", "Microservices", "Authentication Systems", "Server Optimization"],
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-gradient-to-br from-amber-500/10 to-orange-500/10",
      link: "/services/backend"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Services', count: servicesData.length },
    { id: 'development', name: 'Development', count: servicesData.filter(s => s.category === 'development').length },
    { id: 'infrastructure', name: 'Infrastructure', count: servicesData.filter(s => s.category === 'infrastructure').length },
    { id: 'advanced', name: 'Advanced Tech', count: servicesData.filter(s => s.category === 'advanced').length },
    { id: 'security', name: 'Security', count: servicesData.filter(s => s.category === 'security').length },
    { id: 'marketing', name: 'Marketing', count: servicesData.filter(s => s.category === 'marketing').length },
    { id: 'business', name: 'Business', count: servicesData.filter(s => s.category === 'business').length },
    { id: 'support', name: 'Support', count: servicesData.filter(s => s.category === 'support').length }
  ];

  const filteredServices = activeCategory === 'all' 
    ? servicesData 
    : servicesData.filter(service => service.category === activeCategory);

  const handleServiceClick = (link) => {
    // In a real app, this would navigate to the service page
    console.log('Navigating to:', link);
    // router.push(link);
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100 overflow-hidden">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Animated Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-blue-400 text-sm font-medium">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400">
            Complete Digital Solutions
          </h2>
          <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            End-to-end technology services to transform your business. From development to deployment, 
            we provide everything you need to succeed in the digital world.
          </p>
        </div>

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-xl border transition-all duration-500 transform hover:scale-105 active:scale-95 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent shadow-lg shadow-blue-500/25'
                  : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:border-blue-500/50 hover:bg-slate-700/50'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`
              }}
            >
              <span className="font-medium">{category.name}</span>
              <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                activeCategory === category.id ? 'bg-white/20' : 'bg-slate-700'
              }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Enhanced Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-16">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              onClick={() => handleServiceClick(service.link)}
              className={`group relative bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 cursor-pointer 
                transition-all duration-500 transform hover:scale-105 hover:-translate-y-2
                ${service.bgColor} hover:border-opacity-50 hover:shadow-2xl hover:shadow-blue-500/10`}
              style={{
                animationDelay: `${index * 100}ms`,
                animation: isVisible ? `slideInUp 0.6s ease-out ${index * 100}ms both` : 'none'
              }}
            >
              
              {/* Animated Border */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm group-hover:blur-md -z-10`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                
                {/* Icon & Title */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    {service.icon}
                  </div>
                  <div className="w-6 h-6 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                    <svg className="w-4 h-4 text-slate-400 group-hover:text-white transform group-hover:translate-x-0.5 transition-all duration-300" 
                         fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Title */}
                <h3 className={`text-xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r ${service.color} group-hover:scale-105 transition-transform duration-300`}>
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 mb-4 leading-relaxed text-sm">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.features.slice(0, 4).map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-700/50 border border-slate-600/50 rounded-lg text-xs text-slate-300 
                        group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-white transition-all duration-300"
                    >
                      {feature}
                    </span>
                  ))}
                  {service.features.length > 4 && (
                    <span className="px-3 py-1 bg-slate-700/50 border border-slate-600/50 rounded-lg text-xs text-slate-400">
                      +{service.features.length - 4}
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <button className="w-full mt-4 py-3 px-4 bg-slate-700/50 border border-slate-600/50 rounded-xl text-slate-300 
                  group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-white 
                  transition-all duration-300 font-medium flex items-center justify-center">
                  Explore Service
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { number: "500+", label: "Projects Delivered", color: "from-blue-400 to-cyan-400" },
            { number: "150+", label: "Happy Clients", color: "from-purple-400 to-pink-400" },
            { number: "50+", label: "Team Experts", color: "from-green-400 to-emerald-400" },
            { number: "8+", label: "Years Experience", color: "from-orange-400 to-red-400" }
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-slate-800/30 border border-slate-700/50 rounded-2xl backdrop-blur-sm 
                hover:border-blue-500/50 hover:bg-slate-800/50 transition-all duration-300 transform hover:scale-105 cursor-pointer group"
            >
              <div className={`text-3xl lg:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                {stat.number}
              </div>
              <div className="text-slate-300 text-sm font-medium uppercase tracking-wider group-hover:text-white transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 border border-slate-700/50 rounded-2xl p-8 lg:p-12 backdrop-blur-sm">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
            Ready to Start Your Project?
          </h3>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            Lets discuss how we can help you achieve your business goals with our comprehensive digital solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => handleServiceClick('/contact')}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold 
                transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
            >
              Get Started Today
            </button>
            <button 
              onClick={() => handleServiceClick('/portfolio')}
              className="px-8 py-4 bg-slate-700/50 border border-slate-600 text-slate-300 rounded-xl font-semibold 
                transform hover:scale-105 hover:bg-slate-600/50 hover:border-slate-500 transition-all duration-300"
            >
              View Our Work
            </button>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .backdrop-blur-sm {
          backdrop-filter: blur(8px);
        }
      `}</style>
    </section>
  );
}