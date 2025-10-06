import React, { useState, useEffect } from "react";

function fetchData(endpoint) {
  return fetch(endpoint)
    .then(res => res.json())
    .catch(() => []);
}

export default function AdminDashboard() {
  const [userEntries, setUserEntries] = useState([]);
  const [pageVisits, setPageVisits] = useState([]);
  const [contactSubmissions, setContactSubmissions] = useState([]);

  useEffect(() => {
    const API_BASE_URL = 'https://beautiful-hope-production-5cfa.up.railway.app';
    fetchData(`${API_BASE_URL}/admin/user-entries`).then(setUserEntries);
    fetchData(`${API_BASE_URL}/admin/page-visits`).then(setPageVisits);
    fetchData(`${API_BASE_URL}/admin/contact-submissions`).then(setContactSubmissions);
  }, []);

  // Map page paths to readable names
  const pageNameMap = {
    "/": "Home",
    "/contact": "Contact",
    "/online-coaching": "Online Coaching",
    "/projects": "Projects",
    "/services": "Services",
    "/team": "Team",
    "/tech": "Technology",
    "/technologies": "Technology",
    "/careers": "Careers",
    "/admin": "Admin",
    "/career": "Careers",
    "/technology": "Technology"
  };
  const summary = [
    {
      title: "User Entries",
      count: userEntries.length,
      icon: "👤",
      color: "bg-blue-100 text-blue-700"
    },
    {
      title: "Page Visits",
      count: pageVisits.length,
      icon: "📄",
      color: "bg-amber-100 text-amber-700"
    },
    {
      title: "Contact Submissions",
      count: contactSubmissions.length,
      icon: "✉️",
      color: "bg-green-100 text-green-700"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-amber-400 p-0 md:p-8">
      <div className="py-10 px-4 md:px-8">
        <h1 className="text-5xl font-extrabold text-white mb-10 text-center drop-shadow-lg tracking-tight">Admin Dashboard</h1>
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {summary.map((card, idx) => (
            <div key={idx} className={`rounded-2xl shadow-xl p-8 flex flex-col items-center ${card.color} transition-all duration-300 hover:scale-105`}>
              <span className="text-5xl mb-4">{card.icon}</span>
              <span className="text-3xl font-bold mb-2">{card.count}</span>
              <span className="text-lg font-semibold">{card.title}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* User Entries */}
          <section className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-slate-900 border-b pb-2">User Entries</h2>
            <ul className="max-h-72 overflow-y-auto text-sm">
              {userEntries.length === 0 ? (
                <li className="text-slate-400">No user entries yet.</li>
              ) : userEntries.map((entry, i) => (
                <li key={i} className="mb-2 border-b pb-2">
                  <span className="font-semibold">IP:</span> {entry.ip} <br />
                  <span className="font-semibold">Time:</span> {entry.timestamp}
                </li>
              ))}
            </ul>
          </section>
          {/* Page Visits */}
          <section className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-slate-900 border-b pb-2">Page Visits</h2>
            <ul className="max-h-72 overflow-y-auto text-sm">
              {pageVisits.length === 0 ? (
                <li className="text-slate-400">No page visits yet.</li>
              ) : pageVisits.map((entry, i) => (
                <li key={i} className="mb-2 border-b pb-2">
                  <span className="font-semibold">IP:</span> {entry.ip} <br />
                  <span className="font-semibold">Page:</span> {pageNameMap[entry.page] || entry.page} <br />
                  <span className="font-semibold">Duration:</span> {entry.duration}s <br />
                  <span className="font-semibold">Time:</span> {entry.timestamp}
                </li>
              ))}
            </ul>
          </section>
          {/* Contact Submissions */}
          <section className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-slate-900 border-b pb-2">Contact Submissions</h2>
            <ul className="max-h-72 overflow-y-auto text-sm">
              {contactSubmissions.length === 0 ? (
                <li className="text-slate-400">No contact submissions yet.</li>
              ) : contactSubmissions.map((entry, i) => (
                <li key={i} className="mb-2 border-b pb-2">
                  <span className="font-semibold">Name:</span> {entry.name} <br />
                  <span className="font-semibold">Email:</span> {entry.email} <br />
                  <span className="font-semibold">Message:</span> {entry.message} <br />
                  <span className="font-semibold">IP:</span> {entry.ip} <br />
                  <span className="font-semibold">Time:</span> {entry.timestamp}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
