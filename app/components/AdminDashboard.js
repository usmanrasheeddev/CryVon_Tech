import React, { useEffect, useState, useRef } from 'react';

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

const backendUrl = 'https://beautiful-hope-production-5cfa.up.railway.app';

export default function AdminDashboard() {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);
  const [timeRange, setTimeRange] = useState('7d');
  const [userEntries, setUserEntries] = useState([]);
  const [pageVisits, setPageVisits] = useState([]);
  const [contactSubmissions, setContactSubmissions] = useState([]);
  const [refreshingUser, setRefreshingUser] = useState(false);
  const [refreshingVisit, setRefreshingVisit] = useState(false);
  const [refreshingContact, setRefreshingContact] = useState(false);
  // UI state
  const [activeView, setActiveView] = useState('dashboard'); // dashboard | users | analytics | messages | settings
  const [darkMode, setDarkMode] = useState(false);
  const [messageQuery, setMessageQuery] = useState('');
  const [userQuery, setUserQuery] = useState('');
  const messagesRef = useRef(null);

  // Helper to group data by day for chart
  function groupByDay(data, days) {
    const result = Array(days).fill(0);
    const now = new Date();
    data.forEach(item => {
      const date = new Date(item.timestamp);
      const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
      if (diff < days) {
        result[days - diff - 1]++;
      }
    });
    return result;
  }
  // Chart labels for last N days
  function getLabels(days) {
    const arr = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      arr.push(d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }));
    }
    return arr;
  }
  // Chart.js loader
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
          plugins: {
            legend: { position: 'top' },
            tooltip: { mode: 'index', intersect: false }
          },
          scales: {
            y: { beginAtZero: true, grid: { drawBorder: false } },
            x: { grid: { display: false } }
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
      if (chart) {
        chart.destroy();
      }
    };
    // eslint-disable-next-line
  }, [userEntries.length, pageVisits.length, contactSubmissions.length, timeRange, activeView]);
  // ...existing code...

  const fetchUserEntries = () => {
    setRefreshingUser(true);
    fetch(`${backendUrl}/admin/user-entries`)
      .then(res => res.json())
      .then(data => setUserEntries(data))
      .catch(() => setUserEntries([]))
      .finally(() => setTimeout(() => setRefreshingUser(false), 700));
  };
  const fetchPageVisits = () => {
    setRefreshingVisit(true);
    fetch(`${backendUrl}/admin/page-visits`)
      .then(res => res.json())
      .then(data => setPageVisits(data))
      .catch(() => setPageVisits([]))
      .finally(() => setTimeout(() => setRefreshingVisit(false), 700));
  };
  const fetchContactSubmissions = () => {
    setRefreshingContact(true);
    fetch(`${backendUrl}/admin/contact-submissions`)
      .then(res => res.json())
      .then(data => setContactSubmissions(data))
      .catch(() => setContactSubmissions([]))
      .finally(() => setTimeout(() => setRefreshingContact(false), 700));
  };
  useEffect(() => {
    fetchUserEntries();
    fetchPageVisits();
    fetchContactSubmissions();
  }, []);

  // Animate count (simple, instant)
  const userCount = userEntries.length;
  const visitCount = pageVisits.length;
  const contactCount = contactSubmissions.length;

  // Persist dark mode
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('cv_dark') : null;
    if (stored !== null) setDarkMode(stored === '1');
  }, []);
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') localStorage.setItem('cv_dark', darkMode ? '1' : '0');
    } catch (e) {}
  }, [darkMode]);

  // Helpers for filtered lists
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

  // Scroll helper used by cards
  const scrollToSection = (id) => {
    setActiveView('dashboard');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  // ...existing code...
  // All styles and layout preserved, just replace sample data with live data below
  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <style>{`
        .highlight {
          box-shadow: 0 0 0 4px #4895ef33;
          transition: box-shadow 0.3s;
        }
        .spin {
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        :root { --primary: #4361ee; --secondary: #3f37c9; --success: #4cc9f0; --info: #4895ef; --warning: #f72585; --danger: #e63946; --light: #f8f9fa; --dark: #212529; --sidebar-width: 260px; --header-height: 70px; --transition: all 0.3s ease; }
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        body { background-color: #f5f7fb; color: #333; overflow-x: hidden; }
        .admin-container { display: flex; min-height: 100vh; }
        .sidebar { width: var(--sidebar-width); background: linear-gradient(180deg, var(--primary), var(--secondary)); color: white; position: fixed; height: 100vh; transition: var(--transition); z-index: 1000; box-shadow: 0 0 15px rgba(0, 0, 0, 0.1); }
        .sidebar-header { padding: 20px; display: flex; align-items: center; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
        .sidebar-header h2 { font-size: 1.5rem; font-weight: 700; margin-left: 10px; }
        .sidebar-menu { padding: 20px 0; }
        .menu-item { padding: 12px 20px; display: flex; align-items: center; transition: var(--transition); cursor: pointer; border-left: 4px solid transparent; }
        .menu-item:hover, .menu-item.active { background-color: rgba(255, 255, 255, 0.1); border-left: 4px solid white; }
        .menu-item i { margin-right: 12px; font-size: 1.1rem; width: 24px; text-align: center; }
        .main-content { flex: 1; margin-left: var(--sidebar-width); transition: var(--transition); }
        .header { height: var(--header-height); background: white; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05); display: flex; align-items: center; justify-content: space-between; padding: 0 30px; position: sticky; top: 0; z-index: 100; }
        .header-left h1 { font-size: 1.8rem; font-weight: 700; color: var(--dark); }
        .header-right { display: flex; align-items: center; }
        .user-profile { display: flex; align-items: center; cursor: pointer; }
        .user-avatar { width: 40px; height: 40px; border-radius: 50%; background: var(--primary); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; margin-right: 10px; }
        .content { padding: 30px; }
        .dashboard-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 25px; margin-bottom: 30px; }
        .card { background: white; border-radius: 12px; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05); padding: 25px; transition: var(--transition); border-left: 4px solid var(--primary); }
        .card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1); }
        .card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px; }
        .card-icon { width: 60px; height: 60px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; color: white; }
        .card-icon.user { background: linear-gradient(135deg, #4361ee, #3a0ca3); }
        .card-icon.visit { background: linear-gradient(135deg, #f72585, #b5179e); }
        .card-icon.contact { background: linear-gradient(135deg, #4cc9f0, #4895ef); }
        .card-content h3 { font-size: 1.8rem; font-weight: 700; margin-bottom: 5px; }
        .card-content p { color: #6c757d; font-size: 0.9rem; }
        .data-sections { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 25px; }
        .data-card { background: white; border-radius: 12px; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05); overflow: hidden; }
        .data-card-header { padding: 20px; border-bottom: 1px solid #eee; display: flex; align-items: center; justify-content: space-between; }
        .data-card-header h3 { font-size: 1.3rem; font-weight: 600; color: var(--dark); }
        .data-card-content { padding: 20px; max-height: 400px; overflow-y: auto; }
        .data-item { padding: 15px; border-bottom: 1px solid #f0f0f0; transition: var(--transition); }
        .data-item:hover { background-color: #f8f9fa; }
        .data-item:last-child { border-bottom: none; }
        .data-item-header { display: flex; justify-content: space-between; margin-bottom: 8px; }
        .data-item-title { font-weight: 600; color: var(--dark); }
        .data-item-time { font-size: 0.8rem; color: #6c757d; }
        .data-item-details { font-size: 0.9rem; color: #6c757d; line-height: 1.5; }
        .empty-state { text-align: center; padding: 30px; color: #6c757d; }
        .empty-state i { font-size: 3rem; margin-bottom: 15px; opacity: 0.5; }
        .chart-container { background: white; border-radius: 12px; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05); padding: 25px; margin-top: 30px; }
        .chart-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
        .chart-header h3 { font-size: 1.3rem; font-weight: 600; color: var(--dark); }
        @media (max-width: 992px) { .sidebar { width: 70px; overflow: hidden; } .sidebar-header h2, .menu-item span { display: none; } .main-content { margin-left: 70px; } .menu-item { justify-content: center; padding: 15px; } .menu-item i { margin-right: 0; } }
        @media (max-width: 768px) { .dashboard-cards { grid-template-columns: 1fr; } .data-sections { grid-template-columns: 1fr; } .header { padding: 0 15px; } .content { padding: 15px; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.5s ease forwards; }
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
        .delay-4 { animation-delay: 0.4s; }
      .dark-mode, .dark-mode .main-content, .dark-mode .sidebar, .dark-mode .header, .dark-mode .card, .dark-mode .data-card, .dark-mode .chart-container {
        background: #181a1b !important;
        color: #e0e0e0 !important;
      }
      .dark-mode .sidebar {
        background: linear-gradient(180deg, #232526, #414345);
      }
      .dark-mode .card, .dark-mode .data-card, .dark-mode .chart-container {
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        border-left: 4px solid #4895ef;
      }
      .dark-mode .data-item, .dark-mode .data-card-content {
        background: #232526 !important;
        color: #e0e0e0 !important;
      }
      .dark-mode .menu-item.active {
        background-color: #232526 !important;
        border-left: 4px solid #4895ef !important;
      }
      .dark-mode .header {
        background: #232526 !important;
        color: #e0e0e0 !important;
      }
      .dark-mode .btn-refresh {
        background: #232526 !important;
        color: #e0e0e0 !important;
      }
      .dark-mode input, .dark-mode select, .dark-mode button {
        background: #232526 !important;
        color: #e0e0e0 !important;
        border: 1px solid #444 !important;
      }
      .dark-mode .empty-state {
        color: #aaa !important;
      }
      `}</style>
  <div className={`admin-container ${darkMode ? 'dark-mode' : ''}`}>
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-header">
            <i className="fas fa-chart-line fa-2x"></i>
            <h2>AnalyticsPro</h2>
          </div>
          <div className="sidebar-menu">
            <div className={`menu-item ${activeView === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveView('dashboard')}>
              <i className="fas fa-home"></i>
              <span>Dashboard</span>
            </div>
            <div className={`menu-item ${activeView === 'users' ? 'active' : ''}`} onClick={() => setActiveView('users')}>
              <i className="fas fa-users"></i>
              <span>User Management</span>
            </div>
            <div className={`menu-item ${activeView === 'analytics' ? 'active' : ''}`} onClick={() => setActiveView('analytics')}>
              <i className="fas fa-chart-bar"></i>
              <span>Analytics</span>
            </div>
            <div className={`menu-item ${activeView === 'messages' ? 'active' : ''}`} onClick={() => { setActiveView('messages'); setTimeout(()=> messagesRef.current && messagesRef.current.scrollIntoView({behavior:'smooth'}), 80); }}>
              <i className="fas fa-envelope"></i>
              <span>Messages</span>
            </div>
            <div className={`menu-item ${activeView === 'settings' ? 'active' : ''}`} onClick={() => setActiveView('settings')}>
              <i className="fas fa-cog"></i>
              <span>Settings</span>
            </div>
            <div className="menu-item">
              <i className="fas fa-question-circle"></i>
              <span>Help & Support</span>
            </div>
          </div>
        </div>
        {/* Main Content */}
        <div className="main-content">
          {/* Header */}
          <div className="header">
            <div className="header-left">
              <h1>{activeView === 'dashboard' ? 'Dashboard Overview' : activeView === 'users' ? 'User Management' : activeView === 'analytics' ? 'Analytics' : activeView === 'messages' ? 'Messages' : activeView === 'settings' ? 'Settings' : 'Dashboard'}</h1>
            </div>
            <div className="header-right">
              <div className="user-profile">
                <div className="user-avatar">AD</div>
                <div className="user-info">
                  <div className="user-name">Admin User</div>
                  <div className="user-role">Administrator</div>
                </div>
              </div>
            </div>
          </div>
          {/* Content */}
          <div className="content">
            {/* Conditional Views */}
            {activeView === 'dashboard' && (
              <>
                {/* Dashboard Cards */}
                <div className="dashboard-cards">
              <div className="card fade-in" style={{ cursor: 'pointer' }} onClick={() => scrollToSection('user-entries')}>
                <div className="card-header">
                  <div className="card-icon user">
                    <i className="fas fa-user"></i>
                  </div>
                  <div className="card-trend positive">
                    <i className="fas fa-arrow-up"></i> 12%
                  </div>
                </div>
                <div className="card-content">
                  <h3 id="user-count">{userCount}</h3>
                  <p>Total User Entries</p>
                </div>
              </div>
              <div className="card fade-in delay-1" style={{ cursor: 'pointer' }} onClick={() => scrollToSection('page-visits')}>
                <div className="card-header">
                  <div className="card-icon visit">
                    <i className="fas fa-eye"></i>
                  </div>
                  <div className="card-trend positive">
                    <i className="fas fa-arrow-up"></i> 8%
                  </div>
                </div>
                <div className="card-content">
                  <h3 id="visit-count">{visitCount}</h3>
                  <p>Total Page Visits</p>
                </div>
              </div>
              <div className="card fade-in delay-2" style={{ cursor: 'pointer' }} onClick={() => scrollToSection('contact-submissions')}>
                <div className="card-header">
                  <div className="card-icon contact">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="card-trend negative">
                    <i className="fas fa-arrow-down"></i> 3%
                  </div>
                </div>
                <div className="card-content">
                  <h3 id="contact-count">{contactCount}</h3>
                  <p>Contact Submissions</p>
                </div>
              </div>
            </div>
        {/* Data Sections */}
        <div className="data-sections">
              {/* User Entries */}
              <div className="data-card fade-in delay-3">
                <div className="data-card-header">
                  <h3><i className="fas fa-users"></i> User Entries</h3>
                  <div className="data-actions">
                    <button className="btn-refresh" onClick={fetchUserEntries} disabled={refreshingUser}>
                      <i className={`fas fa-sync-alt${refreshingUser ? ' spin' : ''}`}></i>
                    </button>
                  </div>
                </div>
                <div className="data-card-content" id="user-entries">
                  {userEntries.length === 0 ? (
                    <div className="empty-state">
                      <i className="fas fa-users"></i>
                      <p>No user entries yet.</p>
                    </div>
                  ) : (
                    userEntries.map((entry, idx) => (
                      <div className="data-item" key={idx}>
                        <div className="data-item-header">
                          <div className="data-item-title">{entry.ip}</div>
                          <div className="data-item-time">{entry.timestamp}</div>
                        </div>
                        <div className="data-item-details">User activity recorded</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
              {/* Page Visits */}
              <div className="data-card fade-in delay-3">
                <div className="data-card-header">
                  <h3><i className="fas fa-globe"></i> Page Visits</h3>
                  <div className="data-actions">
                    <button className="btn-refresh" onClick={fetchPageVisits} disabled={refreshingVisit}>
                      <i className={`fas fa-sync-alt${refreshingVisit ? ' spin' : ''}`}></i>
                    </button>
                  </div>
                </div>
                <div className="data-card-content" id="page-visits">
                  {pageVisits.length === 0 ? (
                    <div className="empty-state">
                      <i className="fas fa-eye"></i>
                      <p>No page visits yet.</p>
                    </div>
                  ) : (
                    pageVisits.map((entry, idx) => {
                      const pageName = pageNameMap[entry.page] || entry.page;
                      return (
                        <div className="data-item" key={idx}>
                          <div className="data-item-header">
                            <div className="data-item-title">{pageName}</div>
                            <div className="data-item-time">{entry.timestamp}</div>
                          </div>
                          <div className="data-item-details">
                            <strong>IP:</strong> {entry.ip} <br />
                            <strong>Duration:</strong> {entry.duration}s
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
              {/* Contact Submissions */}
              <div className="data-card fade-in delay-4">
                <div className="data-card-header">
                  <h3><i className="fas fa-envelope"></i> Contact Submissions</h3>
                  <div className="data-actions">
                    <button className="btn-refresh" onClick={fetchContactSubmissions} disabled={refreshingContact}>
                      <i className={`fas fa-sync-alt${refreshingContact ? ' spin' : ''}`}></i>
                    </button>
                  </div>
                </div>
                <div className="data-card-content" id="contact-submissions">
                  {contactSubmissions.length === 0 ? (
                    <div className="empty-state">
                      <i className="fas fa-envelope"></i>
                      <p>No contact submissions yet.</p>
                    </div>
                  ) : (
                    contactSubmissions.map((entry, idx) => (
                      <div className="data-item" key={idx}>
                        <div className="data-item-header">
                          <div className="data-item-title">{entry.name}</div>
                          <div className="data-item-time">{entry.timestamp}</div>
                        </div>
                        <div className="data-item-details">
                          <strong>Email:</strong> {entry.email} <br />
                          <strong>Message:</strong> {entry.message} <br />
                          <strong>IP:</strong> {entry.ip}
                        </div>
                      </div>
                    ))
                  )}
                </div>
                </div>
              </div> {/* end .data-sections */}
              </>
            )}

            {activeView === 'users' && (
              <div className="data-sections">
                <div className="data-card">
                  <div className="data-card-header">
                    <h3><i className="fas fa-users"></i> Users</h3>
                    <div>
                      <input placeholder="Search by IP..." value={userQuery} onChange={e => setUserQuery(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #eee' }} />
                      <button onClick={fetchUserEntries} style={{ marginLeft: 10 }} className="btn-refresh"><i className={`fas fa-sync-alt${refreshingUser ? ' spin' : ''}`}></i></button>
                    </div>
                  </div>
                  <div className="data-card-content">
                    {filteredUsers.length === 0 ? (
                      <div className="empty-state"><i className="fas fa-users"></i><p>No users found.</p></div>
                    ) : (
                      filteredUsers.map((u, i) => (
                        <div className="data-item" key={i}>
                          <div className="data-item-header">
                            <div className="data-item-title">{u.ip}</div>
                            <div className="data-item-time">{u.timestamp}</div>
                          </div>
                          <div className="data-item-details">
                            <button onClick={() => navigator.clipboard && navigator.clipboard.writeText(u.ip)}>Copy IP</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeView === 'analytics' && (
              <div className="chart-container fade-in delay-4">
                <div className="chart-header">
                  <h3>Activity Overview</h3>
                  <div className="chart-actions">
                    <select id="time-range" value={timeRange} onChange={e => setTimeRange(e.target.value)}>
                      <option value="7d">Last 7 Days</option>
                      <option value="30d">Last 30 Days</option>
                      <option value="90d">Last 90 Days</option>
                    </select>
                  </div>
                </div>
                <canvas ref={chartRef} height="100"></canvas>
              </div>
            )}

            {activeView === 'messages' && (
              <div>
                <div className="data-card fade-in">
                  <div className="data-card-header">
                    <h3><i className="fas fa-envelope"></i> Messages</h3>
                    <div>
                      <input placeholder="Search messages..." value={messageQuery} onChange={e => setMessageQuery(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #eee' }} />
                      <button onClick={fetchContactSubmissions} style={{ marginLeft: 10 }} className="btn-refresh"><i className={`fas fa-sync-alt${refreshingContact ? ' spin' : ''}`}></i></button>
                    </div>
                  </div>
                  <div className="data-card-content" ref={messagesRef}>
                    {filteredMessages.length === 0 ? (
                      <div className="empty-state"><i className="fas fa-envelope"></i><p>No messages.</p></div>
                    ) : (
                      filteredMessages.map((m, idx) => (
                        <details className="data-item" key={idx}>
                          <summary>
                            <div className="data-item-header">
                              <div className="data-item-title">{m.name} &middot; {m.email}</div>
                              <div className="data-item-time">{m.timestamp}</div>
                            </div>
                          </summary>
                          <div className="data-item-details">
                            <strong>Message:</strong> {m.message} <br />
                            <strong>IP:</strong> {m.ip}
                          </div>
                        </details>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeView === 'settings' && (
              <div className="data-sections">
                <div className="data-card">
                  <div className="data-card-header">
                    <h3><i className="fas fa-cog"></i> Settings</h3>
                  </div>
                  <div className="data-card-content">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <h4>Dark Mode</h4>
                        <p>Toggle dark mode for the admin panel (saved in browser)</p>
                      </div>
                      <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                          <span style={{ fontWeight: 500 }}>Dark Mode</span>
                          <input
                            type="checkbox"
                            checked={darkMode}
                            onChange={e => {
                              setDarkMode(e.target.checked);
                              document.body.classList.toggle('dark-mode', e.target.checked);
                            }}
                            style={{ width: 24, height: 24 }}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {/* Chart Section (dashboard overview) */}
            {activeView === 'dashboard' && (
              <div className="chart-container fade-in delay-4">
                <div className="chart-header">
                  <h3>Activity Overview</h3>
                  <div className="chart-actions">
                    <select id="time-range" value={timeRange} onChange={e => setTimeRange(e.target.value)}>
                      <option value="7d">Last 7 Days</option>
                      <option value="30d">Last 30 Days</option>
                      <option value="90d">Last 90 Days</option>
                    </select>
                  </div>
                </div>
                <canvas ref={chartRef} height="100"></canvas>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}