"use client";
import React, { useEffect, useRef, useState } from 'react';
import { getBackendUrl } from "../lib/getBackendUrl";
import Admin2LoginPage from './login/page';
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
  const listRef = useRef(null);

  // Auth check (admin2)
  useEffect(() => {
    let mounted = true;
    (async () => {
      // If session marker missing, redirect to login to prevent cookie-only auth persisting
      try {
        const hasSession = (typeof sessionStorage !== 'undefined') && !!sessionStorage.getItem('cv_admin2_session');
        if (!hasSession) {
          setError('Unauthorized');
          setChecking(false);
          return;
        }
      } catch (_) {}
      try {
        const res = await fetch(`${backendUrl}/auth/admin2/me`, authOptions());
        if (!mounted) return;
        if (!res.ok) {
          setError('Unauthorized');
          return;
        }
        const data = await res.json();
        setEmail(data.role || 'admin2');
      } catch (e) {
        setError('Unauthorized');
      } finally {
        if (mounted) setChecking(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  // Initial load
  useEffect(() => {
    if (checking || error) return;
    fetch(`${backendUrl}/admin/activities`, authOptions())
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(() => setItems([]));
  }, [checking, error]);

  // No redirect: if unauthorized, render the Login component inline (mirrors /admin behaviour)

  // SSE stream
  useEffect(() => {
    if (checking || error) return;
    // Try cookie-based auth first; if the proxy strips cookies for EventSource, fall back to token query if available in localStorage
  const token = localStorage.getItem('admin2_jwt') || localStorage.getItem('admin_jwt') || undefined;
    const url = token ? `${backendUrl}/admin/activities/stream?token=${encodeURIComponent(token)}` : `${backendUrl}/admin/activities/stream`;
    const es = new EventSource(url, { withCredentials: true });
    es.onmessage = (ev) => {
      try {
        const obj = JSON.parse(ev.data);
        setItems(prev => [obj, ...prev].slice(0, 200));
        // auto-scroll to top just once if listRef present
        if (listRef.current) listRef.current.scrollTop = 0;
      } catch (_) {}
    };
    es.onerror = () => {
      // keep silent; browser will retry based on server-provided retry
    };
    return () => es.close();
  }, [checking, error]);

  if (checking) return null;

  // If unauthorized, show the Admin2 login inline (user will be redirected back to /admin2 after successful login)
  if (error) return <Admin2LoginPage />;

  // Group activities by action
  const groups = items.reduce((acc, it) => {
    const key = it.action || 'unknown';
    if (!acc[key]) acc[key] = [];
    acc[key].push(it);
    return acc;
  }, {});

  const actionKeys = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length);

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: '#e2e8f0', padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Admin Activities</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 14, opacity: 0.9 }}>{email}</span>
          <form method="post" onSubmit={(e) => { 
            e.preventDefault(); 
            fetch(`${backendUrl}/auth/admin2/logout`, { method: 'POST', ...authOptions() })
              .then(() => { 
                localStorage.removeItem('admin2_jwt'); 
                try { sessionStorage.removeItem('cv_admin2_session'); } catch(_) {}
                window.location.replace('/admin2'); 
                setTimeout(() => window.location.reload(), 100);
              }); 
          }}>
            <button style={{ padding: '6px 10px', background: '#ef4444', color: '#fff', borderRadius: 8, border: '1px solid #7f1d1d' }}>Logout</button>
          </form>
        </div>
      </div>

      {/* Grid of action cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        {/* Dedicated Reset Admin Page Data card */}
        <div style={{ background: '#0b1220', border: '1px solid #23303a', borderRadius: 12, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Reset Admin Page Data</div>
              <div style={{ fontSize: 12, opacity: 0.7 }}>Deletes all analytics entries (users, visits, contacts)</div>
            </div>
            <button style={{ padding: '6px 10px', background: '#ef4444', color: '#fff', borderRadius: 8, border: '1px solid #7f1d1d' }} onClick={async () => {
              if (!window.confirm('Are you sure? This will delete analytics data.')) return;
              try { await fetch(`${backendUrl}/admin/reset-data`, { method: 'POST', ...authOptions() }); } catch(_) {}
              try { const res = await fetch(`${backendUrl}/admin/activities`, authOptions()); const data = await res.json(); setItems(Array.isArray(data) ? data : []); } catch(_) { setItems([]); }
            }}>Reset</button>
          </div>
        </div>

        {actionKeys.map((action) => (
          <div key={action} style={{ background: '#06121a', border: '1px solid #17303a', borderRadius: 12, padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15 }}>{action}</div>
                <div style={{ fontSize: 12, opacity: 0.75 }}>{groups[action].length} event(s)</div>
              </div>
              <div style={{ fontSize: 12, opacity: 0.7 }}>{groups[action][0].timestamp}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {groups[action].slice(0, 8).map((it, idx) => (
                <div key={it._id || idx} style={{ background: '#071824', border: '1px solid #12232a', padding: 10, borderRadius: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <div style={{ fontWeight: 700 }}>{it.email}</div>
                    <div style={{ fontSize: 11, opacity: 0.7 }}>{it.timestamp}</div>
                  </div>
                  {it.details ? (<pre style={{ marginTop: 8, background: '#021016', padding: 8, borderRadius: 6, overflowX: 'auto', fontSize: 12 }}>{JSON.stringify(it.details, null, 2)}</pre>) : null}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
