"use client";

import { useState } from 'react';

export default function Services() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const servicesData = [
    {
      id: 1,
      title: "Web Development",
      short: "Professional websites with modern technologies.",
      details: [
        "WordPress development & customization",
        "Static sites (HTML, CSS, JS)",
        "React.js & Next.js web apps",
        "Responsive & SEO friendly"
      ],
      icon: "🌐"
    },
    {
      id: 2,
      title: "Mobile App Development",
      short: "Cross-platform mobile apps that engage users.",
      details: [
        "React Native apps",
        "Flutter development",
        "Android/iOS native apps",
        "App store deployment support"
      ],
      icon: "📱"
    },
    {
      id: 3,
      title: "Backend Development",
      short: "Scalable and secure server-side solutions.",
      details: [
        "Node.js, Express.js APIs",
        "REST & GraphQL services",
        "Database integration (MongoDB, MySQL, PostgreSQL)",
        "Authentication & security setup"
      ],
      icon: "⚙️"
    },
    {
      id: 4,
      title: "Database & Analytics",
      short: "Smart data handling and insights for your business.",
      details: [
        "Database design & optimization",
        "Big data processing",
        "Data analytics dashboards",
        "Business intelligence reports"
      ],
      icon: "📊"
    },
    {
      id: 5,
      title: "AI & Automation",
      short: "Leverage AI to scale faster.",
      details: [
        "AI agents & chatbots",
        "Automation workflows",
        "Machine learning integration",
        "NLP solutions"
      ],
      icon: "🤖"
    },
    {
      id: 6,
      title: "UI/UX Design",
      short: "Beautiful, user-focused designs.",
      details: [
        "Wireframing & prototyping",
        "Web & mobile app design",
        "User journey mapping",
        "Design systems & style guides"
      ],
      icon: "🎨"
    },
    {
      id: 7,
      title: "Cloud & DevOps",
      short: "Reliable infrastructure for your applications.",
      details: [
        "AWS / Azure / Google Cloud setup",
        "CI/CD pipelines",
        "Docker & Kubernetes deployment",
        "Serverless solutions"
      ],
      icon: "☁️"
    },
    {
      id: 8,
      title: "Digital Marketing",
      short: "Grow your business with online strategies.",
      details: [
        "SEO optimization",
        "Social media marketing",
        "Paid ad campaigns",
        "Content strategy"
      ],
      icon: "📈"
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-900 text-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Our Professional Services
          </h2>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
            We provide end-to-end digital solutions tailored for startups,
            enterprises, and growing businesses. Our team delivers scalable,
            secure, and high-performing technology solutions that help you stay
            ahead in the competitive market.
          </p>
        </div>

        {/* Enhanced Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, index) => (
            <div 
              key={service.id}
              className={`relative p-6 bg-gradient-to-br from-slate-800/70 to-slate-900/70 rounded-xl shadow-lg border border-slate-700/50 
                transition-all duration-500 ease-out overflow-hidden group
                ${hoveredCard === service.id ? 'scale-105 -translate-y-2 shadow-2xl shadow-blue-500/20 border-blue-500/30' : 'hover:-translate-y-1'}`}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {/* Enhanced Hover Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
              
              {/* Animated Border Gradient */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm group-hover:blur-md animate-pulse-slow"></div>
              
              {/* Content Container */}
              <div className="relative z-10 h-full flex flex-col">
                {/* Icon with Enhanced Animation */}
                <div className="text-4xl mb-4 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 inline-block">
                  {service.icon}
                </div>
                
                {/* Title with Gradient Text on Hover */}
                <h3 className="text-xl font-semibold mb-3 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-500">
                  {service.title}
                </h3>
                
                {/* Short Description */}
                <p className="text-slate-400 text-sm mb-4 leading-relaxed flex-grow">
                  {service.short}
                </p>
                
                {/* Enhanced Details List */}
                <ul className="space-y-2">
                  {service.details.map((detail, i) => (
                    <li 
                      key={i}
                      className="text-slate-400 text-xs flex items-start transition-all duration-300 group-hover:text-slate-200 group-hover:translate-x-2"
                      style={{ 
                        transitionDelay: hoveredCard === service.id ? `${i * 80}ms` : '0ms'
                      }}
                    >
                      <span className="text-blue-400 mr-2 transform group-hover:scale-125 transition-transform duration-300">▹</span>
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Subtle CTA Indicator */}
                <div className="mt-4 pt-4 border-t border-slate-700/50 group-hover:border-blue-500/30 transition-colors duration-300">
                  <span className="text-xs text-slate-500 group-hover:text-blue-400 transition-colors duration-300 flex items-center">
                    Learn more
                    <span className="ml-1 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Stats Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 py-12 px-8 bg-slate-800/30 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
          {[
            { number: "20+", label: "Projects Delivered", color: "blue" },
            { number: "10+", label: "Team Members", color: "purple" },
            { number: "5+", label: "Years Experience", color: "green" }
          ].map((stat, index) => (
            <div 
              key={index}
              className="text-center group cursor-pointer"
            >
              <div className={`text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-600 group-hover:scale-110 transition-transform duration-300`}>
                {stat.number}
              </div>
              <div className="text-slate-300 uppercase text-sm tracking-wider group-hover:text-white transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Why Choose Us Section */}
        <div className="mt-20 space-y-16">
          <div className="relative group">
            <div className="absolute -left-6 top-0 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-500"></div>
            <h3 className="text-3xl font-bold mb-6 pl-4 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-500">
              Why Choose Us?
            </h3>
            <p className="text-slate-300 leading-relaxed pl-4 border-l border-slate-700 group-hover:border-blue-500/50 transition-colors duration-300">
              Our mission is not only to deliver technology but also to create
              long-term partnerships with our clients. We focus on scalability,
              security, and performance while maintaining cost-effectiveness. We
              pride ourselves on clear communication, transparent processes, and
              delivering measurable results.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {[
                "Fast delivery with agile methodology",
                "Affordable pricing packages",
                "Expert developers & designers",
                "Cutting-edge technology stack",
                "Transparent communication & reporting",
                "24/7 support & maintenance"
              ].map((point, index) => (
                <div 
                  key={index}
                  className="flex items-start p-4 bg-slate-800/30 rounded-lg border border-slate-700/30 hover:border-blue-500/50 hover:bg-slate-800/50 transition-all duration-300 group hover:translate-x-2"
                >
                  <span className="text-blue-400 mr-3 text-lg transform group-hover:scale-125 transition-transform duration-300">✓</span>
                  <span className="text-slate-300 group-hover:text-white transition-colors duration-300">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Industries Section */}
          <div className="relative group">
            <div className="absolute -left-6 top-0 h-full w-1 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full group-hover:from-pink-500 group-hover:to-orange-500 transition-all duration-500"></div>
            <h3 className="text-3xl font-bold mb-6 pl-4 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-500">
              Industries We Serve
            </h3>
            <p className="text-slate-300 leading-relaxed mb-6 pl-4 border-l border-slate-700 group-hover:border-purple-500/50 transition-colors duration-300">
              We have successfully delivered projects across multiple industries
              including:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pl-4">
              {[
                "Healthcare & Telemedicine",
                "E-commerce & Retail",
                "Education & E-learning",
                "FinTech & Banking",
                "Travel & Hospitality",
                "Media & Entertainment"
              ].map((industry, index) => (
                <div 
                  key={index}
                  className="p-3 bg-slate-800/30 rounded-lg border border-slate-700/30 hover:border-purple-500/50 hover:bg-slate-800/50 transition-all duration-300 hover:translate-x-1 group"
                >
                  <span className="text-slate-300 group-hover:text-white transition-colors duration-300 text-sm">
                    {industry}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for smooth animations */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
}