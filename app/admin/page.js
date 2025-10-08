"use client";
import React, { useEffect, useState } from "react";
import AdminLogin from "../components/AdminLogin";
import AdminDashboard from "../components/AdminDashboard";
import { getBackendUrl } from "../lib/getBackendUrl";

const backendUrl = getBackendUrl();

function authOptions() {
  let headers = {};
  try {
    const t = localStorage.getItem('admin_jwt');
    if (t) headers = { ...headers, Authorization: `Bearer ${t}` };
  } catch (_) {}
  return { credentials: 'include', headers };
}

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let mounted = true;

    // Detect a full page reload (not SPA navigation). If it's a reload, force logout so refresh logs out the admin.
    const navEntries = (typeof performance !== 'undefined' && performance.getEntriesByType)
      ? performance.getEntriesByType('navigation')
      : null;
    const navType = navEntries && navEntries[0] && navEntries[0].type
      ? navEntries[0].type
      : (typeof performance !== 'undefined' && performance.navigation && performance.navigation.type === 1 ? 'reload' : 'navigate');

    (async () => {
      if (navType === 'reload') {
        try {
          // Attempt server-side logout to clear cookie
          await fetch(`${backendUrl}/auth/logout`, { method: 'POST', credentials: 'include' });
        } catch (_) {}
        try { localStorage.removeItem('admin_jwt'); } catch (_) {}
        try { localStorage.removeItem('admin2_jwt'); } catch (_) {}
        try { sessionStorage.removeItem('cv_admin_session'); } catch (_) {}
        if (mounted) setChecking(false);
        return;
      }

      // If there is no session marker (user closed page without logging out), force login
      try {
        const hasSession = (typeof sessionStorage !== 'undefined') && !!sessionStorage.getItem('cv_admin_session');
        if (!hasSession) {
          // Clear any tokens/cookies implicitly and show login
          try { await fetch(`${backendUrl}/auth/logout`, { method: 'POST', credentials: 'include' }); } catch (_) {}
          try { localStorage.removeItem('admin_jwt'); } catch (_) {}
          try { localStorage.removeItem('admin2_jwt'); } catch (_) {}
          if (mounted) setChecking(false);
          return;
        }
      } catch (_) {}

      try {
        const res = await fetch(`${backendUrl}/auth/me`, authOptions());
        if (!mounted) return;
        if (res.ok) {
          const data = await res.json();
          setEmail(data.email);
          setLoggedIn(true);
        }
      } catch (_) {
        // ignore network errors; will show login
      } finally {
        if (mounted) setChecking(false);
      }
    })();

    return () => { mounted = false; };
  }, []);

  const handleLogin = (em) => {
    setEmail(em);
    setLoggedIn(true);
  };

  if (checking) return null;
  return loggedIn ? <AdminDashboard email={email} /> : <AdminLogin onLogin={handleLogin} />;
}
