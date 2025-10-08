"use client";
import React, { useEffect, useRef, useState } from 'react';
import { getBackendUrl } from "../lib/getBackendUrl";
import Admin2LoginPage from './login/page';

const backendUrl = getBackendUrl();

// Enhanced auth options with better error handling
function authOptions() {
  let headers = {};
  try {
    const t = localStorage.getItem('admin2_jwt') || localStorage.getItem('admin_jwt');
    if (t) headers = { ...headers, Authorization: `Bearer ${t}` };
  } catch (_) {}
  return { credentials: 'include', headers };
}

// Animation variants for framer-motion like effects
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function AdminActivitiesPage() {
  const [items, setItems] = useState([]);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAction, setSelectedAction] = useState('all');
  const listRef = useRef(null);

  // Auth check (admin2)
  useEffect(() => {
    let mounted = true;
    (async () => {
      // Detect a full page reload (not SPA navigation). If it's a reload, force logout so refresh logs out the admin2 user.
      const navEntries = (typeof performance !== 'undefined' && performance.getEntriesByType)
        ? performance.getEntriesByType('navigation')
        : null;
      const navType = navEntries && navEntries[0] && navEntries[0].type
        ? navEntries[0].type
        : (typeof performance !== 'undefined' && performance.navigation && performance.navigation.type === 1 ? 'reload' : 'navigate');

      if (navType === 'reload') {
        try { await fetch(`${backendUrl}/auth/admin2/logout`, { method: 'POST', credentials: 'include' }); } catch (_) {}
        try { localStorage.removeItem('admin2_jwt'); } catch (_) {}
        try { localStorage.removeItem('admin_jwt'); } catch (_) {}
        try { sessionStorage.removeItem('cv_admin2_session'); } catch (_) {}
        if (mounted) {
          setError('Unauthorized');
          setChecking(false);
        }
        return;
      }
      try {
        const hasSession = (typeof sessionStorage !== 'undefined') && !!sessionStorage.getItem('cv_admin2_session');
        if (!hasSession) {
          setError('Unauthorized');
          setChecking(false);
          return;
        }
      } catch (_) {}
      
      try {
        setIsLoading(true);
        const res = await fetch(`${backendUrl}/auth/admin2/me`, authOptions());
        if (!mounted) return;
        if (!res.ok) {
          setError('Unauthorized');
          return;
        }
        const data = await res.json();
        setEmail(data.email || data.role || 'admin2');
      } catch (e) {
        setError('Unauthorized');
      } finally {
        if (mounted) {
          setChecking(false);
          setIsLoading(false);
        }
      }
    })();
    return () => { mounted = false; };
  }, []);

  // Initial load with loading state
  useEffect(() => {
    if (checking || error) return;
    
    const loadActivities = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`${backendUrl}/admin/activities`, authOptions());
        const data = await res.json();
        setItems(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to load activities:', error);
        setItems([]);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadActivities();
  }, [checking, error]);

  // SSE stream with reconnection logic
  useEffect(() => {
    if (checking || error) return;
    
    let es;
    let reconnectTimeout;
    
    const connectSSE = () => {
      const token = localStorage.getItem('admin2_jwt') || localStorage.getItem('admin_jwt') || undefined;
      const url = token ? `${backendUrl}/admin/activities/stream?token=${encodeURIComponent(token)}` : `${backendUrl}/admin/activities/stream`;
      
      es = new EventSource(url, { withCredentials: true });
      
      es.onopen = () => {
        console.log('SSE connection established');
      };
      
      es.onmessage = (ev) => {
        try {
          const obj = JSON.parse(ev.data);
          setItems(prev => {
            const newItems = [obj, ...prev].slice(0, 200);
            return newItems;
          });
          
          // Smooth scroll to top with animation
          if (listRef.current) {
            listRef.current.scrollTo({
              top: 0,
              behavior: 'smooth'
            });
          }
          
          // Add visual notification for new activity
          showNewActivityNotification(obj);
        } catch (_) {}
      };
      
      es.onerror = (err) => {
        console.error('SSE error:', err);
        es.close();
        
        // Reconnect after 3 seconds
        reconnectTimeout = setTimeout(connectSSE, 3000);
      };
    };
    
    connectSSE();
    
    return () => {
      if (es) es.close();
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
    };
  }, [checking, error]);

  // Show notification for new activity
  const showNewActivityNotification = (activity) => {
    // Create toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #1e293b;
      color: white;
      padding: 12px 16px;
      border-radius: 8px;
      border-left: 4px solid #3b82f6;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      z-index: 1000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      max-width: 300px;
    `;
    toast.innerHTML = `
      <div style="font-weight: 600; margin-bottom: 4px;">New Activity</div>
      <div style="font-size: 12px; opacity: 0.8;">${activity.action} by ${activity.email}</div>
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
      toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 4000);
  };

  // Filter activities based on search and selection
  const filteredItems = items.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.action?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      JSON.stringify(item.details).toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAction = selectedAction === 'all' || item.action === selectedAction;
    
    return matchesSearch && matchesAction;
  });

  // Group activities by action
  const groups = filteredItems.reduce((acc, it) => {
    const key = it.action || 'unknown';
    if (!acc[key]) acc[key] = [];
    acc[key].push(it);
    return acc;
  }, {});

  const actionKeys = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length);

  // Get unique actions for filter dropdown
  const uniqueActions = [...new Set(items.map(item => item.action))].filter(Boolean);

  if (checking) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        color: '#e2e8f0'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid rgba(59, 130, 246, 0.3)',
            borderTop: '3px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }}></div>
          <div>Loading Admin Dashboard...</div>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) return <Admin2LoginPage />;

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
      color: '#e2e8f0', 
      padding: 24,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header with enhanced styling */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        marginBottom: 24,
        paddingBottom: 16,
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div>
          <h1 style={{ 
            fontSize: 28, 
            fontWeight: 800, 
            background: 'linear-gradient(90deg, #60a5fa, #3b82f6)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            margin: 0,
            marginBottom: 4
          }}>
            Admin Activities
          </h1>
          <p style={{ fontSize: 14, opacity: 0.7, margin: 0 }}>
            Real-time monitoring dashboard
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{
            background: 'rgba(30, 41, 59, 0.5)',
            padding: '8px 12px',
            borderRadius: 8,
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: 14
          }}>
            <span style={{ opacity: 0.7 }}>Logged in as: </span>
            <span style={{ fontWeight: 600 }}>{email}</span>
          </div>
          
          <form method="post" onSubmit={(e) => { 
            e.preventDefault(); 
            if (!window.confirm('Are you sure you want to logout?')) return;
            
            fetch(`${backendUrl}/auth/admin2/logout`, { method: 'POST', ...authOptions() })
              .then(() => { 
                localStorage.removeItem('admin2_jwt'); 
                try { sessionStorage.removeItem('cv_admin2_session'); } catch(_) {}
                window.location.replace('/admin2'); 
                setTimeout(() => window.location.reload(), 100);
              }); 
          }}>
            <button style={{ 
              padding: '8px 16px', 
              background: 'linear-gradient(135deg, #ef4444, #dc2626)', 
              color: '#fff', 
              borderRadius: 8, 
              border: 'none',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
            }}
            >Logout</button>
          </form>
        </div>
      </div>

      {/* Filters and Search */}
      <div style={{
        display: 'flex',
        gap: 16,
        marginBottom: 24,
        flexWrap: 'wrap'
      }}>
        <div style={{ position: 'relative', flex: '1 1 300px' }}>
          <input
            type="text"
            placeholder="Search activities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px 12px 40px',
              background: 'rgba(15, 23, 42, 0.7)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8,
              color: 'white',
              fontSize: 14,
              transition: 'all 0.2s ease'
            }}
            onFocus={(e) => {
              e.target.style.background = 'rgba(15, 23, 42, 0.9)';
              e.target.style.borderColor = '#3b82f6';
            }}
            onBlur={(e) => {
              e.target.style.background = 'rgba(15, 23, 42, 0.7)';
              e.target.style.borderColor = 'rgba(255,255,255,0.1)';
            }}
          />
          <span style={{
            position: 'absolute',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            opacity: 0.5
          }}>🔍</span>
        </div>
        
        <select
          value={selectedAction}
          onChange={(e) => setSelectedAction(e.target.value)}
          style={{
            padding: '12px 16px',
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 8,
            color: 'white',
            fontSize: 14,
            minWidth: '150px',
            cursor: 'pointer'
          }}
        >
          <option value="all">All Actions</option>
          {uniqueActions.map(action => (
            <option key={action} value={action}>{action}</option>
          ))}
        </select>
        
        <div style={{
          padding: '12px 16px',
          background: 'rgba(15, 23, 42, 0.7)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 8,
          fontSize: 14,
          opacity: 0.8
        }}>
          Total: {filteredItems.length} activities
        </div>
      </div>

      {/* Reset Data Card */}
      <div style={{ 
        background: 'linear-gradient(135deg, #0b1220 0%, #1a2434 100%)', 
        border: '1px solid rgba(239, 68, 68, 0.3)',
        borderRadius: 12, 
        padding: 20,
        marginBottom: 24,
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        transition: 'all 0.3s ease',
        transform: 'translateY(0)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
      }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ flex: '1 1 300px' }}>
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>🚨 Reset Admin Page Data</div>
            <div style={{ fontSize: 13, opacity: 0.7, lineHeight: 1.4 }}>
              Permanently deletes all analytics entries including users, visits, and contact submissions. This action cannot be undone.
            </div>
          </div>
          <button style={{ 
            padding: '10px 20px', 
            background: 'linear-gradient(135deg, #ef4444, #dc2626)', 
            color: '#fff', 
            borderRadius: 8, 
            border: 'none',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)',
            whiteSpace: 'nowrap'
          }} 
          onClick={async () => {
            if (!window.confirm('⚠️ CRITICAL ACTION\n\nAre you absolutely sure? This will permanently delete all analytics data and cannot be undone.')) return;
            
            try { 
              setIsLoading(true);
              await fetch(`${backendUrl}/admin/reset-data`, { method: 'POST', ...authOptions() }); 
            } catch(_) {}
            
            try { 
              const res = await fetch(`${backendUrl}/admin/activities`, authOptions()); 
              const data = await res.json(); 
              setItems(Array.isArray(data) ? data : []); 
            } catch(_) { 
              setItems([]); 
            } finally {
              setIsLoading(false);
            }
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 2px 8px rgba(239, 68, 68, 0.3)';
          }}
          >Reset All Data</button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px',
          background: 'rgba(15, 23, 42, 0.5)',
          borderRadius: 12,
          marginBottom: 24
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '32px',
              height: '32px',
              border: '3px solid rgba(59, 130, 246, 0.3)',
              borderTop: '3px solid #3b82f6',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 12px'
            }}></div>
            <div style={{ fontSize: 14, opacity: 0.7 }}>Loading activities...</div>
          </div>
        </div>
      )}

      {/* Grid of action cards */}
      <div ref={listRef} style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
        gap: 20,
        opacity: isLoading ? 0.7 : 1,
        transition: 'opacity 0.3s ease'
      }}>
        {actionKeys.map((action, index) => (
          <div 
            key={action} 
            style={{ 
              background: 'linear-gradient(135deg, #06121a 0%, #0f1a2a 100%)', 
              border: '1px solid rgba(59, 130, 246, 0.2)',
              borderRadius: 12, 
              padding: 20,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              transition: 'all 0.3s ease',
              transform: 'translateY(0)',
              animation: `cardAppear 0.5s ease ${index * 0.1}s both`
            }}
            onMouseEnter={() => setHoveredCard(action)}
            onMouseLeave={() => setHoveredCard(null)}
            className="activity-card"
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'flex-start', 
              marginBottom: 16,
              paddingBottom: 12,
              borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ 
                  fontWeight: 800, 
                  fontSize: 16, 
                  background: 'linear-gradient(90deg, #60a5fa, #3b82f6)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  marginBottom: 4
                }}>
                  {action}
                </div>
                <div style={{ 
                  fontSize: 12, 
                  opacity: 0.75,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  <span>📊</span>
                  <span>{groups[action].length} event(s)</span>
                </div>
              </div>
              <div style={{ 
                fontSize: 11, 
                opacity: 0.7, 
                background: 'rgba(30, 41, 59, 0.5)',
                padding: '4px 8px',
                borderRadius: 6,
                whiteSpace: 'nowrap'
              }}>
                {groups[action][0]?.timestamp || 'Recent'}
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: '400px', overflowY: 'auto' }}>
              {groups[action].slice(0, 8).map((it, idx) => (
                <div 
                  key={it._id || idx} 
                  style={{ 
                    background: 'rgba(7, 24, 36, 0.7)', 
                    border: '1px solid rgba(59, 130, 246, 0.1)',
                    padding: 12, 
                    borderRadius: 8,
                    transition: 'all 0.2s ease',
                    transform: 'scale(1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.02)';
                    e.currentTarget.style.background = 'rgba(7, 24, 36, 0.9)';
                    e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.background = 'rgba(7, 24, 36, 0.7)';
                    e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.1)';
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                    <div style={{ 
                      fontWeight: 700, 
                      fontSize: 13,
                      background: 'linear-gradient(90deg, #e2e8f0, #cbd5e1)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent'
                    }}>{it.email || 'Unknown'}</div>
                    <div style={{ 
                      fontSize: 10, 
                      opacity: 0.7, 
                      background: 'rgba(30, 41, 59, 0.5)',
                      padding: '2px 6px',
                      borderRadius: 4
                    }}>{it.timestamp}</div>
                  </div>
                  
                  {it.details ? (
                    <pre style={{ 
                      margin: 0, 
                      background: 'rgba(2, 16, 22, 0.8)', 
                      padding: 8, 
                      borderRadius: 6, 
                      overflowX: 'auto', 
                      fontSize: 11,
                      border: '1px solid rgba(255,255,255,0.05)',
                      maxHeight: '120px',
                      overflowY: 'auto'
                    }}>{JSON.stringify(it.details, null, 2)}</pre>
                  ) : (
                    <div style={{ 
                      fontSize: 11, 
                      opacity: 0.5, 
                      fontStyle: 'italic',
                      textAlign: 'center',
                      padding: '8px 0'
                    }}>No additional details</div>
                  )}
                </div>
              ))}
            </div>
            
            {groups[action].length > 8 && (
              <div style={{ 
                marginTop: 12, 
                paddingTop: 12,
                borderTop: '1px solid rgba(255,255,255,0.1)',
                textAlign: 'center',
                fontSize: 12,
                opacity: 0.7
              }}>
                +{groups[action].length - 8} more activities
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {actionKeys.length === 0 && !isLoading && (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          background: 'rgba(15, 23, 42, 0.3)',
          borderRadius: 12,
          border: '1px dashed rgba(255,255,255,0.1)'
        }}>
          <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.5 }}>📊</div>
          <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>No activities found</div>
          <div style={{ fontSize: 14, opacity: 0.7 }}>
            {searchTerm || selectedAction !== 'all' 
              ? 'Try adjusting your search or filter criteria' 
              : 'Activities will appear here as they occur'}
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes cardAppear {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Custom scrollbar styling */
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
          border-radius: 3px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.5);
          border-radius: 3px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(59, 130, 246, 0.7);
        }
        
        /* Selection styling */
        ::selection {
          background: rgba(59, 130, 246, 0.3);
        }
      `}</style>
    </div>
  );
}