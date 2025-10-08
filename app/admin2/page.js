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

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: '#e2e8f0', padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Admin Activities</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 14, opacity: 0.9 }}>{email}</span>
          <button
            title="Reset admin page data"
            style={{ padding: '6px 10px', background: '#ef4444', color: '#fff', borderRadius: 8, border: '1px solid #7f1d1d' }}
            onClick={async () => {
              if (!window.confirm('Are you sure you want to reset admin page data? This cannot be undone.')) return;
              try {
                await fetch(`${backendUrl}/admin/reset-data`, { method: 'POST', ...authOptions() });
              } catch (_) {}
              // Refresh the activities list after reset
              try { const res = await fetch(`${backendUrl}/admin/activities`, authOptions()); const data = await res.json(); setItems(Array.isArray(data) ? data : []); } catch (_) { setItems([]); }
            }}
          >Reset admin page data</button>

          <form method="post" onSubmit={(e) => { 
            e.preventDefault(); 
            fetch(`${backendUrl}/auth/admin2/logout`, { method: 'POST', ...authOptions() })
              .then(() => { 
                  localStorage.removeItem('admin2_jwt'); 
                  try { sessionStorage.removeItem('cv_admin2_session'); } catch(_) {}
                  window.location.replace('/admin2/login'); 
                  setTimeout(() => window.location.reload(), 100); // force reload for full state clear
              }); 
          }}>
            <button style={{ padding: '6px 10px', background: '#ef4444', color: '#fff', borderRadius: 8, border: '1px solid #7f1d1d' }}>Logout</button>
          </form>
        </div>
      </div>
      <div ref={listRef} style={{ background: '#111827', border: '1px solid #374151', borderRadius: 12, maxHeight: 600, overflowY: 'auto' }}>
        {items.length === 0 ? (
          <div style={{ padding: 24, opacity: 0.8 }}>No activities yet</div>
        ) : (
          items.map((it, idx) => (
            <div key={it._id || idx} style={{ padding: 16, borderBottom: '1px solid #1f2937' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ fontWeight: 600 }}>{it.action}</div>
                <div style={{ fontSize: 12, opacity: 0.8 }}>{it.timestamp}</div>
              </div>
              <div style={{ marginTop: 6, fontSize: 13, opacity: 0.9 }}>
                <strong>User:</strong> {it.email}
              </div>
              {it.details ? (
                <pre style={{ marginTop: 8, background: '#0b1220', padding: 12, borderRadius: 8, overflowX: 'auto', border: '1px solid #1f2937' }}>
{JSON.stringify(it.details, null, 2)}
                </pre>
              ) : null}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
