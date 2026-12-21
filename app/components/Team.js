"use client";
import { teamData } from "../lib/websiteContent";

import { useState } from 'react';
import Image from 'next/image';
import Link from "next/link";
import { FaLinkedin, FaTwitter, FaGithub, FaDribbble, FaBehance } from "react-icons/fa";


export function Team() {
  const [activeDepartment, setActiveDepartment] = useState('all');
  

  const departments = [
    { id: 'all', name: 'All Team' },
    { id: 'leadership', name: 'Leadership' },
    { id: 'development', name: 'Development' },
    { id: 'design', name: 'Design' },
    { id: 'marketing', name: 'Marketing' }
  ];

  const allTeamMembers = [
    ...teamData.leadership,
    ...teamData.development,
    ...teamData.design,
    ...teamData.marketing
  ];

  const filteredMembers = activeDepartment === 'all' 
    ? allTeamMembers 
    : teamData[activeDepartment];

  return (
    <section className="min-h-screen py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-blue-400">Talented</span> Team
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Meet the passionate professionals who make CryVon Tech a leading technology solutions provider.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/30 text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">20+</div>
            <div className="text-slate-300 text-sm">Team Members</div>
          </div>
          <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/30 text-center">
            <div className="text-3xl font-bold text-amber-400 mb-2">5+</div>
            <div className="text-slate-300 text-sm">Years Experience</div>
          </div>
          <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/30 text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">120+</div>
            <div className="text-slate-300 text-sm">Projects Delivered</div>
          </div>
          <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/30 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">15+</div>
            <div className="text-slate-300 text-sm">Technologies</div>
          </div>
        </div>

        {/* Department Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {departments.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setActiveDepartment(dept.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeDepartment === dept.id
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {dept.name}
            </button>
          ))}
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredMembers.map((member, index) => (
            <div 
              key={member.id}
              className="bg-slate-800/30 rounded-xl border border-slate-700/30 overflow-hidden group hover:border-blue-500/30 transition-all duration-500 hover:scale-[1.02]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
            {/* Image */}
            <div className="h-60 relative overflow-hidden">
              <Image
                src={member.image}
                alt={member.name}
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
            </div>

              
              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-1 group-hover:text-blue-300 transition-colors duration-300">
                  {member.profile ? <Link className="underline underline-offset-4" href={member.profile}>{member.name}</Link> : member.name}
                </h3>
                <p className="text-blue-400 text-sm mb-3">{member.role}</p>
                <p className="text-slate-300 text-sm mb-4 line-clamp-2">
                  {member.bio}
                </p>
                
                {/* Skills */}
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {member.skills.slice(0, 3).map((skill, i) => (
                    <span 
                      key={i}
                      className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded border border-slate-600/50"
                    >
                      {skill}
                    </span>
                  ))}
                  {member.skills.length > 3 && (
                    <span className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded border border-slate-600/50">
                      +{member.skills.length - 3}
                    </span>
                  )}
                </div>
                
                {/* Social Links */}

              <div className="flex justify-center space-x-3">
  <a
    href={member.social.linkedin !== "#" ? member.social.linkedin : "#"}
    target={member.social.linkedin !== "#" ? "_blank" : "_self"}
    rel="noopener noreferrer"
    className={`text-slate-400 hover:text-blue-400 transition-colors duration-300 ${member.social.linkedin === "#" ? "cursor-not-allowed opacity-50" : ""}`}
  >
    <FaLinkedin className="w-5 h-5" />
  </a>

  <a
    href={member.social.twitter !== "#" ? member.social.twitter : "#"}
    target={member.social.twitter !== "#" ? "_blank" : "_self"}
    rel="noopener noreferrer"
    className={`text-slate-400 hover:text-blue-400 transition-colors duration-300 ${member.social.twitter === "#" ? "cursor-not-allowed opacity-50" : ""}`}
  >
    <FaTwitter className="w-5 h-5" />
  </a>

  <a
    href={member.social.github !== "#" ? member.social.github : "#"}
    target={member.social.github !== "#" ? "_blank" : "_self"}
    rel="noopener noreferrer"
    className={`text-slate-400 hover:text-blue-400 transition-colors duration-300 ${member.social.github === "#" ? "cursor-not-allowed opacity-50" : ""}`}
  >
    <FaGithub className="w-5 h-5" />
  </a>
</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-slate-800/30 p-12 rounded-3xl border border-slate-700/30">
          <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8">
            We are always looking for talented individuals to join our growing team. Check out our open positions and become part of our success story.
          </p>
          <Link href="/careers">
  <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg font-medium">
    View Open Positions
  </button>
</Link>
        </div>
      </div>
    </section>
  );
}
