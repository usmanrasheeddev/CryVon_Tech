"use client";

import React, { useEffect, useState, useRef } from 'react';
import { getBackendUrl } from "../lib/getBackendUrl";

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

const backendUrl = getBackendUrl();

// Inject Font Awesome CSS on the client to avoid hydration issues
function FontAwesomeLoader() {
  React.useEffect(() => {
    if (typeof document === 'undefined') return;
    // Avoid duplicate injection
    const existing = document.querySelector('link[data-fa-loader="true"]');
    if (existing) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css';
    link.crossOrigin = 'anonymous';
    link.referrerPolicy = 'no-referrer';
    link.setAttribute('data-fa-loader', 'true');
    document.head.appendChild(link);
  }, []);
  return null;
}

export default function AdminDashboard({ email }) {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);
  const [timeRange, setTimeRange] = useState('7d');
  const [userEntries, setUserEntries] = useState([]);
  const [pageVisits, setPageVisits] = useState([]);
  const [contactSubmissions, setContactSubmissions] = useState([]);
  const [refreshingUser, setRefreshingUser] = useState(false);
  const [refreshingVisit, setRefreshingVisit] = useState(false);
  const [refreshingContact, setRefreshingContact] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [messageQuery, setMessageQuery] = useState('');
  const [userQuery, setUserQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesRef = useRef(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmTarget, setConfirmTarget] = useState(null); // 'users' | 'visits' | 'contacts'
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'success'|'error', message }
  const [isFullAdmin, setIsFullAdmin] = useState(false);

  // Helper functions
  const TrashIcon = ({ size = 14 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    </svg>
  );
  // Parse backend timestamps, including PK-formatted strings like "DD-MM-YYYY, HH:mm:ss"
  function parseTimestamp(ts) {
    if (!ts) return null;
    if (typeof ts === 'string') {
      const m = ts.match(/^(\d{2})-(\d{2})-(\d{4})[, ] ?(\d{2}):(\d{2}):(\d{2})$/);
      if (m) {
        const [, dd, mm, yyyy, HH, MM, SS] = m;
        // Construct date in local timezone — sufficient for day bucketing
        return new Date(Number(yyyy), Number(mm) - 1, Number(dd), Number(HH), Number(MM), Number(SS));
      }
      if (ts.includes('T')) return new Date(ts);
      // Fallback best-effort
      const d = new Date(ts);
      return isNaN(d.getTime()) ? null : d;
    }
    if (ts instanceof Date) return ts;
    const d = new Date(ts);
    return isNaN(d.getTime()) ? null : d;
  }

  function groupByDay(data, days) {
    const result = Array(days).fill(0);
    const now = new Date();
    data.forEach(item => {
      const date = parseTimestamp(item.timestamp);
      if (!date || isNaN(date.getTime())) return;
      const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
      if (diff >= 0 && diff < days) {
        result[days - diff - 1]++;
      }
    });
    return result;
  }

  function getLabels(days) {
    const arr = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      arr.push(d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }));
    }
    return arr;
  }

  // Data fetching
  function authOptions() {
    let headers = {};
    try {
      const t = localStorage.getItem('admin_jwt');
      if (t) headers = { ...headers, Authorization: `Bearer ${t}` };
    } catch (_) {}
    return { credentials: 'include', headers };
  }

  const fetchUserEntries = () => {
    setRefreshingUser(true);
    fetch(`${backendUrl}/admin/user-entries`, authOptions())
      .then(res => res.json())
      .then(data => setUserEntries(data))
      .catch(() => setUserEntries([]))
      .finally(() => setTimeout(() => setRefreshingUser(false), 700));
  };

  const fetchPageVisits = () => {
    setRefreshingVisit(true);
    fetch(`${backendUrl}/admin/page-visits`, authOptions())
      .then(res => res.json())
      .then(data => setPageVisits(data))
      .catch(() => setPageVisits([]))
      .finally(() => setTimeout(() => setRefreshingVisit(false), 700));
  };

  const fetchContactSubmissions = () => {
    setRefreshingContact(true);
    fetch(`${backendUrl}/admin/contact-submissions`, authOptions())
      .then(res => res.json())
      .then(data => setContactSubmissions(data))
      .catch(() => setContactSubmissions([]))
      .finally(() => setTimeout(() => setRefreshingContact(false), 700));
  };

  // Delete handlers for each dataset
  const handleDelete = async (target) => {
    // target: 'users' | 'visits' | 'contacts'
    let url;
    if (target === 'users') url = `${backendUrl}/admin/reset-user-entries`;
    else if (target === 'visits') url = `${backendUrl}/admin/reset-page-visits`;
    else if (target === 'contacts') url = `${backendUrl}/admin/reset-contact-submissions`;
    else return;

    setDeleting(true);
    try {
      const res = await fetch(url, { method: 'POST', ...authOptions() });
      if (!res.ok) throw new Error('Server returned error');
      setToast({ type: 'success', message: 'Deleted successfully' });
      // refresh data locally
      if (target === 'users') fetchUserEntries();
      if (target === 'visits') fetchPageVisits();
      if (target === 'contacts') fetchContactSubmissions();
    } catch (err) {
      setToast({ type: 'error', message: 'Delete failed' });
    } finally {
      setDeleting(false);
      setConfirmOpen(false);
      setConfirmTarget(null);
      // auto-hide toast
      setTimeout(() => setToast(null), 3500);
    }
  };

  // Data reset function
  const resetAllData = () => {
    if (window.confirm('Are you sure you want to reset all analytics data?')) {
      fetch(`${backendUrl}/admin/reset-data`, { method: 'POST', ...authOptions() })
        .then(res => res.json())
        .then(() => {
          fetchUserEntries();
          fetchPageVisits();
          fetchContactSubmissions();
        });
    }
  };

  // Helper to format timestamp for display
  const formatTimestamp = (ts) => {
    if (!ts) return '';
    // If backend already sent PK-formatted string (DD-MM-YYYY, HH:mm:ss or with space), show as-is
    if (typeof ts === 'string' && /\d{2}-\d{2}-\d{4}[, ] ?\d{2}:\d{2}:\d{2}/.test(ts)) {
      return ts.trim();
    }
    let date;
    if (typeof ts === 'string' && ts.includes('T')) {
      date = new Date(ts);
    } else if (typeof ts === 'string') {
      const parts = ts.split(/[- :]/);
      if (parts.length >= 6) {
        date = new Date(`${parts[0]}-${parts[1]}-${parts[2]}T${parts[3]}:${parts[4]}:${parts[5]}`);
      } else {
        date = new Date(ts);
      }
    } else {
      date = new Date(ts);
    }
    if (isNaN(date.getTime())) return '';
    return date.toLocaleString('en-GB', {
      timeZone: 'Asia/Karachi',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).replace(/\//g, '-');
  };

  // Format duration as "Xm Ys" if >= 60s
  const formatDuration = (seconds) => {
    if (typeof seconds !== 'number' || isNaN(seconds)) return '';
    if (seconds < 60) return `${seconds}s`;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  useEffect(() => {
    fetchUserEntries();
    fetchPageVisits();
    fetchContactSubmissions();
    // Check if logged-in user is full admin to show delete controls
    (async () => {
      try {
        const res = await fetch(`${backendUrl}/auth/me`, authOptions());
        if (!res.ok) return;
        const data = await res.json();
        // backend may return role or isAdmin flag
        if (data && (data.role === 'admin' || data.isAdmin)) setIsFullAdmin(true);
      } catch (e) {
        // ignore
      }
    })();
  }, []);

  // Ensure session marker is cleared and backend logout attempted when the page is unloaded,
  // hidden, or the browser/tab is closed. This helps force logout when user refreshes, closes
  // the tab, or restarts the browser.
  useEffect(() => {
    const tryLogout = (sync = false) => {
      try {
        // best-effort server-side logout; use navigator.sendBeacon for unload if available
        const url = `${backendUrl}/auth/logout`;
        if (sync && navigator.sendBeacon) {
          try { navigator.sendBeacon(url); } catch (_) {}
        } else {
          fetch(url, { method: 'POST', ...authOptions() }).catch(() => {});
        }
      } catch (_) {}
      try { sessionStorage.removeItem('cv_admin_session'); } catch (_) {}
      try { localStorage.removeItem('admin_jwt'); } catch (_) {}
      try { localStorage.removeItem('admin2_jwt'); } catch (_) {}
    };

    const onPageHide = () => tryLogout(true);
    const onBeforeUnload = () => tryLogout(true);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') tryLogout(true);
    };

    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  // Chart initialization
  useEffect(() => {
    let chart;
    let Chart;
    if (!chartRef.current) return;
    
    import('chart.js/auto').then(mod => {
      Chart = mod.default;
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
      
      const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
      const labels = getLabels(days);
      const userData = groupByDay(userEntries, days);
      const visitData = groupByDay(pageVisits, days);
      const contactData = groupByDay(contactSubmissions, days);
      
      chart = new Chart(chartRef.current, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: 'User Entries',
              data: userData,
              borderColor: '#4361ee',
              backgroundColor: 'rgba(67, 97, 238, 0.1)',
              tension: 0.4,
              fill: true
            },
            {
              label: 'Page Visits',
              data: visitData,
              borderColor: '#f72585',
              backgroundColor: 'rgba(247, 37, 133, 0.1)',
              tension: 0.4,
              fill: true
            },
            {
              label: 'Contact Submissions',
              data: contactData,
              borderColor: '#4cc9f0',
              backgroundColor: 'rgba(76, 201, 240, 0.1)',
              tension: 0.4,
              fill: true
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { 
              position: 'top',
              labels: {
                boxWidth: 12,
                font: {
                  size: window.innerWidth < 768 ? 10 : 12
                }
              }
            },
            tooltip: { mode: 'index', intersect: false }
          },
          scales: {
            y: { 
              beginAtZero: true, 
              grid: { drawBorder: false },
              ticks: {
                font: {
                  size: window.innerWidth < 768 ? 10 : 12
                }
              }
            },
            x: { 
              grid: { display: false },
              ticks: {
                font: {
                  size: window.innerWidth < 768 ? 10 : 12
                }
              }
            }
          }
        }
      });
      chartInstanceRef.current = chart;
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [userEntries.length, pageVisits.length, contactSubmissions.length, timeRange, activeView]);

  // Dark mode persistence
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('cv_dark') : null;
    if (stored !== null) setDarkMode(stored === '1');
  }, []);

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') localStorage.setItem('cv_dark', darkMode ? '1' : '0');
    } catch (e) {}
  }, [darkMode]);

  // Filtered data
  const filteredMessages = contactSubmissions.filter(m => {
    const q = messageQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (m.name && m.name.toLowerCase().includes(q)) ||
      (m.email && m.email.toLowerCase().includes(q)) ||
      (m.message && m.message.toLowerCase().includes(q))
    );
  });

  const filteredUsers = userEntries.filter(u => {
    const q = userQuery.trim().toLowerCase();
    if (!q) return true;
    return (u.ip && u.ip.toLowerCase().includes(q));
  });

  // Stats
  const userCount = userEntries.length;
  const visitCount = pageVisits.length;
  const contactCount = contactSubmissions.length;

  const scrollToSection = (id) => {
    setActiveView('dashboard');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  // Close sidebar when clicking on menu item on mobile
  const handleMenuClick = (viewId) => {
    setActiveView(viewId);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
    if (viewId === 'messages') {
      setTimeout(() => messagesRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
    }
  };

  return (
    <>
  {/* Inject Font Awesome CSS in head on client to avoid hydration issues */}
  <FontAwesomeLoader />
      <style>{`
        * {

          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Segoe UI', system-ui, sans-serif;
        }
        
        .admin-container {
          display: flex;
          min-height: 100vh;
          background: #f8fafc;
          transition: all 0.3s ease;
        }
        
        .dark-mode {
          background: #0f172a !important;
          color: #e2e8f0;
        }
        
        /* Sidebar */
        .sidebar {
          width: 260px;
          background: #1e293b;
          color: white;
          position: fixed;
          height: 100vh;
          transition: all 0.3s ease;
          z-index: 1000;
          border-right: 1px solid #334155;
          transform: translateX(0);
        }
        
        .sidebar-header {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid #334155;
        }
        
        .sidebar-header h2 {
          font-size: 1.4rem;
          font-weight: 600;
          background: linear-gradient(135deg, #60a5fa, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .sidebar-menu {
          padding: 20px 0;
        }
        
        .menu-item {
          padding: 14px 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          border-left: 3px solid transparent;
          color: #cbd5e1;
        }
        
        .menu-item:hover {
          background: #334155;
          color: white;
        }
        
        .menu-item.active {
          background: #334155;
          border-left-color: #3b82f6;
          color: white;
        }
        
        .menu-item i {
          width: 20px;
          text-align: center;
        }
        
        /* Mobile Sidebar Overlay */
        .sidebar-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
          display: none;
        }
        
        .sidebar-overlay.active {
          display: block;
        }
        
        /* Main Content */
        .main-content {
          flex: 1;
          margin-left: 260px;
          transition: all 0.3s ease;
          width: calc(100% - 260px);
        }
        
        /* Header */
        .header {
          height: 70px;
          background: white;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        
        .dark-mode .header {
          background: #1e293b;
          border-bottom-color: #334155;
        }
        
        .header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 1.2rem;
          color: #64748b;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: all 0.2s ease;
        }
        
        .menu-toggle:hover {
          background: #f1f5f9;
          color: #374151;
        }
        
        .dark-mode .menu-toggle {
          color: #94a3b8;
        }
        
        .dark-mode .menu-toggle:hover {
          background: #334155;
          color: #e2e8f0;
        }
        
        .header-left h1 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1e293b;
        }
        
        .dark-mode .header-left h1 {
          color: #f1f5f9;
        }
        
        .header-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 16px;
          border-radius: 12px;
          background: #f8fafc;
        }
        
        .dark-mode .user-profile {
          background: #334155;
        }
        
        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 0.9rem;
        }
        
        .user-info {
          line-height: 1.4;
        }
        
        .user-name {
          font-weight: 600;
          font-size: 0.9rem;
          color: #2563eb; /* blue-600 */
        }

        .user-role {
          font-size: 0.8rem;
          color: #64748b;
        }

        /* Lighter blue in dark mode for better contrast */
        .dark-mode .user-name {
          color: #60a5fa; /* blue-400 */
        }

        .dark-mode .user-role {
          color: #94a3b8;
        }
        
        /* Content Area */
        .content {
          padding: 24px;
        }
        
        /* Dashboard Cards */
        .dashboard-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .card {
          background: white;
          border-radius: 16px;
          padding: 20px;
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
          cursor: pointer;
        }
        
        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        
        .dark-mode .card {
          background: #1e293b;
          border-color: #334155;
        }
        
        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        
        .card-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          color: white;
        }
        
        .card-icon.user {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
        }
        
        .card-icon.visit {
          background: linear-gradient(135deg, #ec4899, #be185d);
        }
        
        .card-icon.contact {
          background: linear-gradient(135deg, #06b6d4, #0891b2);
        }
        
        .card-content h3 {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 4px;
          color: #1e293b;
        }
        
        .dark-mode .card-content h3 {
          color: #f1f5f9;
        }
        
        .card-content p {
          color: #64748b;
          font-size: 0.9rem;
        }
        
        .dark-mode .card-content p {
          color: #94a3b8;
        }
        
        /* Data Sections */
        .data-sections {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .data-card {
          background: white;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
        }
        
        .dark-mode .data-card {
          background: #1e293b;
          border-color: #334155;
        }
        
        .data-card-header {
          padding: 20px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .dark-mode .data-card-header {
          border-bottom-color: #334155;
        }
        
        .data-card-header h3 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #1e293b;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .dark-mode .data-card-header h3 {
          color: #f1f5f9;
        }
        
        .data-card-content {
          padding: 0;
          max-height: 400px;
          overflow-y: auto;
        }
        
        .data-item {
          padding: 16px 20px;
          border-bottom: 1px solid #f1f5f9;
          transition: all 0.2s ease;
        }
        
        .dark-mode .data-item {
          border-bottom-color: #334155;
        }
        
        .data-item:hover {
          background: #f8fafc;
        }
        
        .dark-mode .data-item:hover {
          background: #334155;
        }
        
        .data-item:last-child {
          border-bottom: none;
        }
        
        .data-item-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 8px;
          gap: 12px;
          flex-wrap: wrap;
        }
        
        .data-item-title {
          font-weight: 600;
          color: #1e293b;
          flex: 1;
          word-break: break-all;
        }
        
        .dark-mode .data-item-title {
          color: #f1f5f9;
        }
        
        .data-item-time {
          font-size: 0.75rem;
          color: #64748b;
          white-space: nowrap;
        }
        
        .dark-mode .data-item-time {
          color: #94a3b8;
        }
        
        .data-item-details {
          font-size: 0.8rem;
          color: #64748b;
          line-height: 1.5;
          word-break: break-word;
        }
        
        .dark-mode .data-item-details {
          color: #94a3b8;
        }
        
        /* Chart */
        .chart-container {
          background: white;
          border-radius: 16px;
          padding: 20px;
          border: 1px solid #e2e8f0;
          height: 400px;
        }
        
        .dark-mode .chart-container {
          background: #1e293b;
          border-color: #334155;
        }
        
        .chart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .chart-header h3 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #1e293b;
        }
        
        .dark-mode .chart-header h3 {
          color: #f1f5f9;
        }
        
        .chart-wrapper {
          position: relative;
          height: 300px;
          width: 100%;
        }
        
        /* Buttons and Inputs */
        .btn-refresh {
          padding: 8px 12px;
          border: 1px solid #e2e8f0;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          color: #64748b;
          font-size: 0.8rem;
        }
        
        .btn-refresh:hover {
          background: #f8fafc;
          color: #374151;
        }
        
        .dark-mode .btn-refresh {
          background: #334155;
          border-color: #475569;
          color: #94a3b8;
        }
        
        .dark-mode .btn-refresh:hover {
          background: #475569;
          color: #e2e8f0;
        }
        
        input, select {
          padding: 8px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          color: #1e293b;
          font-size: 0.85rem;
          min-width: 120px;
        }
        
        .dark-mode input, .dark-mode select {
          background: #334155;
          border-color: #475569;
          color: #e2e8f0;
        }
        
        /* Search Container */
        .search-container {
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
        }
        
        /* Empty State */
        .empty-state {
          text-align: center;
          padding: 48px 20px;
          color: #64748b;
        }
        
        .dark-mode .empty-state {
          color: #94a3b8;
        }
        
        .empty-state i {
          font-size: 2.5rem;
          margin-bottom: 16px;
          opacity: 0.5;
        }
        
        /* Animations */
        .spin {
          animation: spin 0.8s linear infinite;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .fade-in {
          animation: fadeIn 0.5s ease forwards;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
        .delay-4 { animation-delay: 0.4s; }
        
        /* Responsive Design */
        @media (max-width: 1200px) {
          .data-sections {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 1024px) {
          .sidebar {
            transform: translateX(-100%);
          }
          
          .sidebar.mobile-open {
            transform: translateX(0);
          }
          
          .main-content {
            margin-left: 0;
            width: 100%;
          }
          
          .menu-toggle {
            display: block;
          }
          
          .sidebar-overlay.active {
            display: block;
          }
        }
        
        @media (max-width: 768px) {
          .content {
            padding: 16px;
          }
          
          .header {
            padding: 0 16px;
            height: 60px;
          }
          
          .dashboard-cards {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          
          .card {
            padding: 16px;
          }
          
          .card-icon {
            width: 45px;
            height: 45px;
            font-size: 1.1rem;
          }
          
          .card-content h3 {
            font-size: 1.5rem;
          }
          
          .data-card-header {
            padding: 16px;
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          
          .search-container {
            width: 100%;
          }
          
          .search-container input {
            flex: 1;
            min-width: auto;
          }
          
          .user-info {
            display: none;
          }
          
          .user-profile {
            padding: 6px 12px;
          }
          
          .chart-container {
            padding: 16px;
            height: 350px;
          }
          
          .chart-wrapper {
            height: 250px;
          }
          
          .data-item {
            padding: 12px 16px;
          }
          
          .header-left h1 {
            font-size: 1.3rem;
          }
        }
        
        @media (max-width: 480px) {
          .content {
            padding: 12px;
          }
          
          .header {
            padding: 0 12px;
          }
          
          .card {
            padding: 12px;
          }
          
          .data-card-header {
            padding: 12px;
          }
          
          .data-item {
            padding: 10px 12px;
          }
          
          .chart-container {
            padding: 12px;
            height: 300px;
          }
          
          .chart-wrapper {
            height: 200px;
          }
          
          input, select {
            font-size: 0.8rem;
            padding: 6px 10px;
          }
          
          .btn-refresh {
            padding: 6px 10px;
          }
        }
        
        @media (max-width: 360px) {
          .dashboard-cards {
            grid-template-columns: 1fr;
          }
          
          .card-content h3 {
            font-size: 1.3rem;
          }
          
          .card-icon {
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }
        }
      `}</style>

      <div className={`admin-container ${darkMode ? 'dark-mode' : ''}`}>
        {/* Mobile Overlay */}
        <div 
          className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
          onClick={() => setSidebarOpen(false)}
        />
        
        {/* Sidebar */}
        <div className={`sidebar ${sidebarOpen ? 'mobile-open' : ''}`}>
          <div className="sidebar-header">
            <i className="fas fa-chart-line fa-lg"></i>
            <h2>Analytics</h2>
          </div>
          
          <div className="sidebar-menu">
            {[
              { id: 'dashboard', icon: 'fas fa-home', label: 'Dashboard' },
              { id: 'users', icon: 'fas fa-users', label: 'Users' },
              { id: 'analytics', icon: 'fas fa-chart-bar', label: 'Analytics' },
              { id: 'messages', icon: 'fas fa-envelope', label: 'Messages' },
              { id: 'settings', icon: 'fas fa-cog', label: 'Settings' }
            ].map(item => (
              <div
                key={item.id}
                className={`menu-item ${activeView === item.id ? 'active' : ''}`}
                onClick={() => handleMenuClick(item.id)}
              >
                <i className={item.icon}></i>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Header */}
          <div className="header">
            <div className="header-left">
              <button 
                className="menu-toggle"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <i className="fas fa-bars"></i>
              </button>
              <h1>
                {activeView === 'dashboard' && 'Dashboard Overview'}
                {activeView === 'users' && 'User Management'}
                {activeView === 'analytics' && 'Analytics'}
                {activeView === 'messages' && 'Messages'}
                {activeView === 'settings' && 'Settings'}
              </h1>
            </div>
            
            <div className="header-right">
              <div className="user-profile">
                <div className="user-avatar">AD</div>
                <div className="user-info">
                  <div className="user-name">{email || 'Admin User'}</div>
                  <div className="user-role">Administrator</div>
                </div>
              </div>
              <form method="post" onSubmit={async (e) => {
                e.preventDefault();
                try {
                  // Ask backend to clear server-side cookie/session. Ignore errors and proceed to clear client state.
                  await fetch(`${backendUrl}/auth/logout`, { method: 'POST', ...authOptions() });
                } catch (err) {
                  // swallow network errors - we'll still clear local state
                }
                try { localStorage.removeItem('admin_jwt'); } catch (_) {}
                try { localStorage.removeItem('admin2_jwt'); } catch (_) {}
                try { sessionStorage.removeItem('cv_admin_session'); } catch (_) {}
                // Redirect to the admin login route and force a reload as a fallback
                try {
                  window.location.replace('/admin');
                } catch (_) {
                  window.location.reload();
                }
              }}>
                <button className="btn-refresh" type="submit" title="Logout">
                  <i className="fas fa-sign-out-alt"></i>
                </button>
              </form>
            </div>
          </div>

          {/* Content */}
          <div className="content">
            {/* Dashboard View */}
            {activeView === 'dashboard' && (
              <>
                <div className="dashboard-cards">
                  <div className="card fade-in" onClick={() => scrollToSection('user-entries')}>
                    <div className="card-header">
                      <div className="card-icon user">
                        <i className="fas fa-user"></i>
                      </div>
                    </div>
                    <div className="card-content">
                      <h3>{userCount}</h3>
                      <p>Total User Entries</p>
                    </div>
                  </div>
                  
                  <div className="card fade-in delay-1" onClick={() => scrollToSection('page-visits')}>
                    <div className="card-header">
                      <div className="card-icon visit">
                        <i className="fas fa-eye"></i>
                      </div>
                    </div>
                    <div className="card-content">
                      <h3>{visitCount}</h3>
                      <p>Total Page Visits</p>
                    </div>
                  </div>
                  
                  <div className="card fade-in delay-2" onClick={() => scrollToSection('contact-submissions')}>
                    <div className="card-header">
                      <div className="card-icon contact">
                        <i className="fas fa-envelope"></i>
                      </div>
                    </div>
                    <div className="card-content">
                      <h3>{contactCount}</h3>
                      <p>Contact Submissions</p>
                    </div>
                  </div>
                </div>

                <div className="data-sections">
                  <div className="data-card fade-in delay-3">
                    <div className="data-card-header">
                      <h3><i className="fas fa-users"></i> User Entries</h3>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <button className="btn-refresh" onClick={fetchUserEntries} disabled={refreshingUser}>
                          <i className={`fas fa-sync-alt${refreshingUser ? ' spin' : ''}`}></i>
                        </button>
                        {isFullAdmin && (
                          <button
                            className="btn-refresh"
                            title="Delete user entries"
                            onClick={() => { setConfirmTarget('users'); setConfirmOpen(true); }}
                            style={{ padding: '6px 8px' }}
                          >
                            <span style={{ color: '#ef4444', display: 'inline-flex', alignItems: 'center' }}><TrashIcon size={14} /></span>
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="data-card-content" id="user-entries">
                      {userEntries.length === 0 ? (
                        <div className="empty-state">
                          <i className="fas fa-users"></i>
                          <p>No user entries yet</p>
                        </div>
                      ) : (
                        userEntries.map((entry, idx) => (
                          <div className="data-item" key={idx}>
                            <div className="data-item-header">
                              <div className="data-item-title">{entry.ip}</div>
                              <div className="data-item-time">{formatTimestamp(entry.timestamp)}</div>
                            </div>
                            <div className="data-item-details">User activity recorded</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="data-card fade-in delay-3">
                    <div className="data-card-header">
                      <h3><i className="fas fa-globe"></i> Page Visits</h3>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <button className="btn-refresh" onClick={fetchPageVisits} disabled={refreshingVisit}>
                          <i className={`fas fa-sync-alt${refreshingVisit ? ' spin' : ''}`}></i>
                        </button>
                        {isFullAdmin && (
                          <button
                            className="btn-refresh"
                            title="Delete page visits"
                            onClick={() => { setConfirmTarget('visits'); setConfirmOpen(true); }}
                            style={{ padding: '6px 8px' }}
                          >
                            <span style={{ color: '#ef4444', display: 'inline-flex', alignItems: 'center' }}><TrashIcon size={14} /></span>
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="data-card-content" id="page-visits">
                      {pageVisits.length === 0 ? (
                        <div className="empty-state">
                          <i className="fas fa-eye"></i>
                          <p>No page visits yet</p>
                        </div>
                      ) : (
                        pageVisits.map((entry, idx) => {
                          const pageName = pageNameMap[entry.page] || entry.page;
                          return (
                            <div className="data-item" key={idx}>
                              <div className="data-item-header">
                                <div className="data-item-title">{pageName}</div>
                                <div className="data-item-time">{formatTimestamp(entry.timestamp)}</div>
                              </div>
                              <div className="data-item-details">
                                <strong>IP:</strong> {entry.ip} • <strong>Duration:</strong> {formatDuration(entry.duration)}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  <div className="data-card fade-in delay-4">
                    <div className="data-card-header">
                      <h3><i className="fas fa-envelope"></i> Contact Submissions</h3>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <button className="btn-refresh" onClick={fetchContactSubmissions} disabled={refreshingContact}>
                          <i className={`fas fa-sync-alt${refreshingContact ? ' spin' : ''}`}></i>
                        </button>
                        {isFullAdmin && (
                          <button
                            className="btn-refresh"
                            title="Delete contact submissions"
                            onClick={() => { setConfirmTarget('contacts'); setConfirmOpen(true); }}
                            style={{ padding: '6px 8px' }}
                          >
                            <span style={{ color: '#ef4444', display: 'inline-flex', alignItems: 'center' }}><TrashIcon size={14} /></span>
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="data-card-content" id="contact-submissions">
                      {contactSubmissions.length === 0 ? (
                        <div className="empty-state">
                          <i className="fas fa-envelope"></i>
                          <p>No contact submissions yet</p>
                        </div>
                      ) : (
                        contactSubmissions.map((entry, idx) => (
                          <div className="data-item" key={idx}>
                            <div className="data-item-header">
                              <div className="data-item-title">{entry.name}</div>
                              <div className="data-item-time">{formatTimestamp(entry.timestamp)}</div>
                            </div>
                            <div className="data-item-details">
                              <strong>Email:</strong> {entry.email}<br/>
                              <strong>Message:</strong> {entry.message}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                <div className="chart-container fade-in delay-4">
                  <div className="chart-header">
                    <h3>Activity Overview</h3>
                    <select value={timeRange} onChange={e => setTimeRange(e.target.value)}>
                      <option value="7d">Last 7 Days</option>
                      <option value="30d">Last 30 Days</option>
                      <option value="90d">Last 90 Days</option>
                    </select>
                  </div>
                  <div className="chart-wrapper">
                    <canvas ref={chartRef}></canvas>
                  </div>
                </div>
              </>
            )}

            {/* Other views remain the same but with responsive improvements */}
            {/* Users View */}
            {activeView === 'users' && (
              <div className="data-card">
                <div className="data-card-header">
                  <h3><i className="fas fa-users"></i> User Management</h3>
                  <div className="search-container">
                    <input 
                      placeholder="Search by IP..." 
                      value={userQuery} 
                      onChange={e => setUserQuery(e.target.value)}
                    />
                    <button className="btn-refresh" onClick={fetchUserEntries}>
                      <i className={`fas fa-sync-alt${refreshingUser ? ' spin' : ''}`}></i>
                    </button>
                  </div>
                </div>
                <div className="data-card-content">
                  {console.log('filteredUsers:', filteredUsers)}
                  {filteredUsers.length === 0 ? (
                    <div className="empty-state">
                      <i className="fas fa-users"></i>
                      <p>No users found</p>
                    </div>
                  ) : (
                    filteredUsers.map((u, i) => (
                      <div className="data-item" key={i}>
                        <div className="data-item-header">
                          <div className="data-item-title">{u.ip}</div>
                          <div className="data-item-time">{formatTimestamp(u.timestamp)}</div>
                        </div>
                        <div className="data-item-details">
                          <button 
                            className="btn-refresh"
                            onClick={() => navigator.clipboard?.writeText(u.ip)}
                            style={{ fontSize: '0.75rem', padding: '4px 8px' }}
                          >
                            Copy IP
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Analytics View */}
            {activeView === 'analytics' && (
              <div className="chart-container">
                <div className="chart-header">
                  <h3>Analytics Overview</h3>
                  <select value={timeRange} onChange={e => setTimeRange(e.target.value)}>
                    <option value="7d">Last 7 Days</option>
                    <option value="30d">Last 30 Days</option>
                    <option value="90d">Last 90 Days</option>
                  </select>
                </div>
                <div className="chart-wrapper">
                  <canvas ref={chartRef}></canvas>
                </div>
              </div>
            )}

            {/* Messages View */}
            {activeView === 'messages' && (
              <div className="data-card">
                <div className="data-card-header">
                  <h3><i className="fas fa-envelope"></i> Messages</h3>
                  <div className="search-container">
                    <input 
                      placeholder="Search messages..." 
                      value={messageQuery} 
                      onChange={e => setMessageQuery(e.target.value)}
                    />
                    <button className="btn-refresh" onClick={fetchContactSubmissions}>
                      <i className={`fas fa-sync-alt${refreshingContact ? ' spin' : ''}`}></i>
                    </button>
                  </div>
                </div>
                <div className="data-card-content" ref={messagesRef}>
                  {filteredMessages.length === 0 ? (
                    <div className="empty-state">
                      <i className="fas fa-envelope"></i>
                      <p>No messages found</p>
                    </div>
                  ) : (
                    filteredMessages.map((m, idx) => (
                      <details className="data-item" key={idx}>
                        <summary style={{ cursor: 'pointer', listStyle: 'none' }}>
                          <div className="data-item-header">
                            <div className="data-item-title">{m.name} • {m.email}</div>
                            <div className="data-item-time">{m.timestamp}</div>
                          </div>
                        </summary>
                        <div className="data-item-details" style={{ marginTop: '12px' }}>
                          <strong>Message:</strong> {m.message}<br/>
                          <strong>IP:</strong> {m.ip}
                        </div>
                      </details>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Settings View */}
            {activeView === 'settings' && (
              <div className="data-card">
                <div className="data-card-header">
                  <h3><i className="fas fa-cog"></i> Settings</h3>
                </div>
                <div className="data-card-content">
                  <div style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                      <div>
                        <h4 style={{ marginBottom: '4px', color: '#1e293b' }} className="dark-mode-text">Dark Mode</h4>
                        <p style={{ color: '#64748b', fontSize: '0.85rem' }} className="dark-mode-text">
                          Toggle dark mode appearance
                        </p>
                      </div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                        <div style={{ 
                          width: '44px', 
                          height: '24px', 
                          backgroundColor: darkMode ? '#3b82f6' : '#cbd5e1',
                          borderRadius: '12px',
                          position: 'relative',
                          transition: 'all 0.3s ease'
                        }}>
                          <div style={{
                            position: 'absolute',
                            top: '2px',
                            left: darkMode ? '22px' : '2px',
                            width: '20px',
                            height: '20px',
                            backgroundColor: 'white',
                            borderRadius: '50%',
                            transition: 'all 0.3s ease'
                          }}></div>
                        </div>
                        <input
                          type="checkbox"
                          checked={darkMode}
                          onChange={e => setDarkMode(e.target.checked)}
                          style={{ display: 'none' }}
                        />
                      </label>
                    </div>
                    {/* Reset All Data button removed and moved to admin2 page */}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Confirmation Modal */}
      {confirmOpen && (
        <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => { setConfirmOpen(false); setConfirmTarget(null); }} />
          <div style={{ background: darkMode ? '#0f172a' : 'white', color: darkMode ? '#e2e8f0' : '#111827', borderRadius: 8, padding: 16, minWidth: 280, maxWidth: '90%', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', zIndex: 2010 }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Confirm delete</div>
            <div style={{ fontSize: 13, marginBottom: 12 }}>
              {confirmTarget === 'users' && 'Are you sure you want to delete all user entries?'}
              {confirmTarget === 'visits' && 'Are you sure you want to delete all page visits?'}
              {confirmTarget === 'contacts' && 'Are you sure you want to delete all contact submissions?'}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button className="btn-refresh" style={{ padding: '6px 10px' }} onClick={() => { setConfirmOpen(false); setConfirmTarget(null); }} disabled={deleting}>Cancel</button>
              <button className="btn-refresh" style={{ padding: '6px 10px', background: '#ef4444', color: 'white', display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => handleDelete(confirmTarget)} disabled={deleting}>
                {deleting ? (<i className="fas fa-spinner spin"></i>) : 'OK'}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', right: 16, bottom: 16, zIndex: 2200 }}>
          <div style={{ background: toast.type === 'success' ? '#16a34a' : '#dc2626', color: 'white', padding: '8px 12px', borderRadius: 8, minWidth: 160, boxShadow: '0 6px 18px rgba(0,0,0,0.2)' }}>
            {toast.message}
          </div>
        </div>
      )}
    </>
  );
}