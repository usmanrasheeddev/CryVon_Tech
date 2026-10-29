"use client";
import { servicesData } from "../lib/websiteContent";

import { useState } from 'react';

export default function Services() {
  const [activeService, setActiveService] = useState(1);


  const activeServiceData = servicesData.find(service => service.id === activeService);

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-blue-400 text-sm font-medium">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400">
            Comprehensive Digital Solutions
          </h2>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
            We offer end-to-end technology services to transform your business. 
            From concept to deployment, we provide everything you need to succeed in the digital world.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Services List - Left Side */}
          <div className="lg:w-2/5">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
              <h3 className="text-xl font-semibold mb-6 text-white">All Services</h3>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {servicesData.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setActiveService(service.id)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 border ${
                      activeService === service.id
                        ? 'bg-blue-500/20 border-blue-500/30 shadow-lg shadow-blue-500/10'
                        : 'bg-slate-700/30 border-slate-600/50 hover:bg-slate-700/50 hover:border-slate-500/50'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl">{service.icon}</span>
                      <div className="flex-1">
                        <h4 className={`font-medium ${
                          activeService === service.id ? 'text-blue-300' : 'text-slate-200'
                        }`}>
                          {service.title}
                        </h4>
                        <p className="text-sm text-slate-400 mt-1 line-clamp-1">
                          {service.description}
                        </p>
                      </div>
                      {activeService === service.id && (
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 text-center border border-slate-700/50">
                <div className="text-2xl font-bold text-blue-400 mb-2">120+</div>
                <div className="text-sm text-slate-400">Projects Delivered</div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 text-center border border-slate-700/50">
                <div className="text-2xl font-bold text-purple-400 mb-2">Built for you</div>
                <div className="text-sm text-slate-400">Solutions for your business</div>
              </div>
            </div>
          </div>

          {/* Service Details - Right Side */}
          <div className="lg:w-3/5">
            <div className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 h-full ${activeServiceData?.gradient}`}>
              {activeServiceData && (
                <>
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-4xl">{activeServiceData.icon}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{activeServiceData.title}</h3>
                      <p className="text-slate-300 mt-2">{activeServiceData.description}</p>
                    </div>
                  </div>

                  {/* Features Grid */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold mb-4 text-white">What We Offer</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {activeServiceData.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/50">
                          <div className="w-5 h-5 bg-blue-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          </div>
                          <span className="text-slate-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold mb-4 text-white">Technologies We Use</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeServiceData.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 bg-slate-700/50 text-slate-300 rounded-lg text-sm font-medium border border-slate-600/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-700/50">
                   <button
  onClick={() => window.location.href = "/contact"}
  className="px-6 py-3 bg-yellow-600 text-white rounded-xl font-medium hover:bg-yellow-700 transition-all duration-300 transform hover:scale-105"
>
  Start Project
</button>

          <button
               onClick={() => window.location.href = "/careers"}
               className="px-6 py-3 bg-slate-700/50 border border-slate-600 text-slate-300 rounded-xl font-medium hover:bg-slate-600/50 hover:border-slate-500 transition-all duration-300"
         >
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
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">Ready to Get Started?</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Lets discuss your project and find the perfect solution for your business needs.
            </p>


            <div className="flex flex-wrap justify-center gap-4">
             <button
  onClick={() => window.location.href = "/contact"}
  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
>
  Get Free Consultation
</button>



             <button
  onClick={() => window.location.href = "/team"}
  className="px-8 py-3 bg-slate-700/50 border border-slate-600 text-slate-300 rounded-xl font-semibold hover:bg-slate-600/50 hover:border-slate-500 transition-all duration-300"
>
  View Our Portfolio
</button>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
