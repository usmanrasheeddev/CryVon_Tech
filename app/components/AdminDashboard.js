
// ...existing code...
// Converted to React component, all display and styles preserved
import React, { useEffect, useState } from 'react';
import { useRef } from 'react';
  const chartRef = useRef(null);
  const [chartInstance, setChartInstance] = useState(null);
  const [timeRange, setTimeRange] = useState('7d');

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
    if (!chartRef.current) return;
    let Chart;
    import('chart.js/auto').then(mod => {
      Chart = mod.default;
      if (chartInstance) chartInstance.destroy();
      const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
      const labels = getLabels(days);
      const userData = groupByDay(userEntries, days);
      const visitData = groupByDay(pageVisits, days);
      const contactData = groupByDay(contactSubmissions, days);
      const newChart = new Chart(chartRef.current, {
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
      setChartInstance(newChart);
    });
    // eslint-disable-next-line
  }, [userEntries, pageVisits, contactSubmissions, timeRange]);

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
  // Scroll and highlight helpers
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('highlight');
      setTimeout(() => el.classList.remove('highlight'), 1200);
    }
  };
  const [userEntries, setUserEntries] = useState([]);
  const [pageVisits, setPageVisits] = useState([]);
  const [contactSubmissions, setContactSubmissions] = useState([]);

  // Fetch functions for each section
  const [refreshingUser, setRefreshingUser] = useState(false);
  const [refreshingVisit, setRefreshingVisit] = useState(false);
  const [refreshingContact, setRefreshingContact] = useState(false);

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
      `}</style>
      <div className="admin-container">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-header">
            <i className="fas fa-chart-line fa-2x"></i>
            <h2>AnalyticsPro</h2>
          </div>
          <div className="sidebar-menu">
            <div className="menu-item active">
              <i className="fas fa-home"></i>
              <span>Dashboard</span>
            </div>
            <div className="menu-item">
              <i className="fas fa-users"></i>
              <span>User Management</span>
            </div>
            <div className="menu-item">
              <i className="fas fa-chart-bar"></i>
              <span>Analytics</span>
            </div>
            <div className="menu-item">
              <i className="fas fa-envelope"></i>
              <span>Messages</span>
            </div>
            <div className="menu-item">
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
              <h1>Dashboard Overview</h1>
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
            </div>
            {/* Chart Section (static, for now) */}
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
          </div>
        </div>
      </div>
    </>
  );
}