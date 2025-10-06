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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-amber-400 p-8">
      <h1 className="text-4xl font-bold text-white mb-8 text-center">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-slate-900">User Entries</h2>
          <ul className="max-h-64 overflow-y-auto text-sm">
            {userEntries.map((entry, i) => (
              <li key={i} className="mb-2 border-b pb-2">
                <span className="font-semibold">IP:</span> {entry.ip} <br />
                <span className="font-semibold">Time:</span> {entry.timestamp}
              </li>
            ))}
          </ul>
        </section>
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-slate-900">Page Visits</h2>
          <ul className="max-h-64 overflow-y-auto text-sm">
            {pageVisits.map((entry, i) => (
              <li key={i} className="mb-2 border-b pb-2">
                <span className="font-semibold">IP:</span> {entry.ip} <br />
                <span className="font-semibold">Page:</span> {entry.page} <br />
                <span className="font-semibold">Duration:</span> {entry.duration}s <br />
                <span className="font-semibold">Time:</span> {entry.timestamp}
              </li>
            ))}
          </ul>
        </section>
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-slate-900">Contact Submissions</h2>
          <ul className="max-h-64 overflow-y-auto text-sm">
            {contactSubmissions.map((entry, i) => (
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
  );
}
