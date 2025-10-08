"use client";
import React, { useEffect, useRef, useState } from 'react';
import { getBackendUrl } from '../lib/getBackendUrl';
import Admin2LoginPage from '../admin2/login/page';

const backendUrl = getBackendUrl();

function authOptions() {
  let headers = {};
  try {
    const t = localStorage.getItem('admin2_jwt') || localStorage.getItem('admin_jwt');
    if (t) headers = { ...headers, Authorization: `Bearer ${t}` };
  } catch (_) {}
  return { credentials: 'include', headers };
}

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

  useEffect(() => {
    let mounted = true;
    (async () => {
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

  useEffect(() => {
    if (checking || error) return;
    let es;
    let reconnectTimeout;

    const connectSSE = () => {
      const token = localStorage.getItem('admin2_jwt') || localStorage.getItem('admin_jwt') || undefined;
      const url = token ? `${backendUrl}/admin/activities/stream?token=${encodeURIComponent(token)}` : `${backendUrl}/admin/activities/stream`;
      es = new EventSource(url, { withCredentials: true });
      es.onopen = () => {};
      es.onmessage = (ev) => {
        try {
          const obj = JSON.parse(ev.data);
          setItems(prev => {
            const newItems = [obj, ...prev].slice(0, 200);
            return newItems;
          });
          if (listRef.current) {
            listRef.current.scrollTo({ top: 0, behavior: 'smooth' });
          }
        } catch (_) {}
      };
      es.onerror = () => {
        if (es) es.close();
        reconnectTimeout = setTimeout(connectSSE, 3000);
      };
    };

    connectSSE();
    return () => {
      if (es) es.close();
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
    };
  }, [checking, error]);

  const filteredItems = items.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.action?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      JSON.stringify(item.details).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAction = selectedAction === 'all' || item.action === selectedAction;
    return matchesSearch && matchesAction;
  });

  const groups = filteredItems.reduce((acc, it) => {
    const key = it.action || 'unknown';
    if (!acc[key]) acc[key] = [];
    acc[key].push(it);
    return acc;
  }, {});

  const actionKeys = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length);
  const uniqueActions = [...new Set(items.map(item => item.action))].filter(Boolean);

  if (checking) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div>Loading Admin Dashboard...</div>
      </div>
    );
  }

  if (error) return <Admin2LoginPage />;

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h1 style={{ margin: 0 }}>Admin Activities</h1>
          <div style={{ fontSize: 12, opacity: 0.7 }}>Real-time monitoring</div>
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ background: 'rgba(0,0,0,0.05)', padding: '8px 12px', borderRadius: 8 }}>
            <span style={{ opacity: 0.7 }}>Logged in as: </span>
            <span style={{ fontWeight: 600 }}>{email}</span>
          </div>

          <form method="post" onSubmit={(e) => { e.preventDefault(); if (!confirm('Logout?')) return; fetch(`${backendUrl}/auth/admin2/logout`, { method: 'POST', ...authOptions() }).then(()=>{ localStorage.removeItem('admin2_jwt'); try{sessionStorage.removeItem('cv_admin2_session')}catch{}; window.location.replace('/admin2'); setTimeout(()=>window.location.reload(),100); }); }}>
            <button style={{ padding: '8px 12px' }}>Logout</button>
          </form>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
        <input placeholder="Search activities..." value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} style={{ padding: 8, borderRadius: 6 }} />
        <select value={selectedAction} onChange={(e)=>setSelectedAction(e.target.value)} style={{ padding: 8, borderRadius: 6 }}>
          <option value="all">All Actions</option>
          {uniqueActions.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        <div style={{ padding: '8px 12px', background: 'rgba(0,0,0,0.03)', borderRadius: 6 }}>Total: {filteredItems.length}</div>
      </div>

      <div ref={listRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px,1fr))', gap: 12 }}>
        {actionKeys.map(action => (
          <div key={action} style={{ padding: 12, borderRadius: 8, background: 'rgba(0,0,0,0.03)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div><strong>{action}</strong></div>
              <div style={{ fontSize: 12, opacity: 0.7 }}>{groups[action].length} events</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {groups[action].slice(0,8).map((it, idx) => (
                <div key={it._id||idx} style={{ padding: 8, borderRadius: 6, background: 'white' }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{it.email||'Unknown'}</div>
                  <div style={{ fontSize: 11, opacity: 0.7 }}>{it.timestamp}</div>
                  {it.details && <pre style={{ fontSize: 11, marginTop: 8 }}>{JSON.stringify(it.details,null,2)}</pre>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
