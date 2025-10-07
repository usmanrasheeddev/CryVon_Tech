"use client";
import React, { useEffect, useState } from "react";
import AdminLogin from "../components/AdminLogin";
import AdminDashboard from "../components/AdminDashboard";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://beautiful-hope-production-5cfa.up.railway.app';

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch(`${backendUrl}/auth/me`, { credentials: 'include' })
      .then(async (res) => {
        if (!mounted) return;
        if (res.ok) {
          const data = await res.json();
          setEmail(data.email);
          setLoggedIn(true);
        }
      })
      .finally(() => mounted && setChecking(false));
    return () => { mounted = false; };
  }, []);

  const handleLogin = (em) => {
    setEmail(em);
    setLoggedIn(true);
  };

  if (checking) return null;
  return loggedIn ? <AdminDashboard email={email} /> : <AdminLogin onLogin={handleLogin} />;
}
