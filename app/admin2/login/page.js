"use client";
import React, { useState } from 'react';
import { getBackendUrl } from "../../lib/getBackendUrl";

const backendUrl = getBackendUrl();

export default function Admin2LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/auth/admin2/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ password })
      });
      if (!res.ok) {
        const txt = await res.text();
        let msg = `Login failed (status ${res.status})`;
        try { const j = txt ? JSON.parse(txt) : null; msg = (j && (j.error||j.message)) || msg; } catch(_) {}
        throw new Error(msg);
      }
      try {
        const j = await res.json();
        if (j && j.token) localStorage.setItem('admin2_jwt', j.token);
        try { if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('cv_admin2_session', '1'); } catch(_) {}
      } catch(_) {}
      window.location.href = "/admin2";
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#0f172a', color:'#e2e8f0' }}>
      <form onSubmit={onSubmit} style={{ background:'#111827', border:'1px solid #374151', padding:24, borderRadius:12, width:320 }}>
        <h1 style={{ fontSize:20, fontWeight:700, marginBottom:12 }}>Admin2 Login</h1>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter password" required style={{ width:'100%', padding:10, borderRadius:8, border:'1px solid #374151', background:'#0b1220', color:'#e2e8f0', marginBottom:12 }} />
        {error && <div style={{ color:'#f87171', marginBottom:12 }}>{error}</div>}
        <button type="submit" disabled={loading} style={{ width:'100%', padding:10, borderRadius:8, background:'#f59e0b', color:'#111827', fontWeight:600 }}>{loading? 'Logging in...' : 'Login'}</button>
      </form>
    </div>
  );
}
