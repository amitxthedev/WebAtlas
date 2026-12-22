import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const API = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '');

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('webatlas_admin_token') || sessionStorage.getItem('webatlas_admin_token') || '');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!token);
  const [authOpen, setAuthOpen] = useState(false);
  const openAuth = () => setAuthOpen(true);
  const closeAuth = () => setAuthOpen(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      if (!token) { setUser(null); setLoading(false); return; }
      setLoading(true);
      try {
        const res = await fetch(`${API}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Session expired');
        const data = await res.json();
        if (!ignore) setUser(data.user);
      } catch {
        if (!ignore) { setUser(null); setToken(''); localStorage.removeItem('webatlas_admin_token'); sessionStorage.removeItem('webatlas_admin_token'); }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [token]);

  const loginWithGoogle = async (payload, remember = true) => {
    const res = await fetch(`${API}/api/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Google login failed');
    const t = data.token;
    setToken(t);
    setUser(data.user);
    const store = remember ? localStorage : sessionStorage;
    const other = remember ? sessionStorage : localStorage;
    other.removeItem('webatlas_admin_token');
    store.setItem('webatlas_admin_token', t);
    return data.user;
  };

  const logout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('webatlas_admin_token');
    sessionStorage.removeItem('webatlas_admin_token');
  };

  const value = useMemo(() => ({ token, user, loading, loginWithGoogle, logout, isAdmin: !!user && user.role === 'admin', API, authOpen, openAuth, closeAuth }), [token, user, loading, authOpen]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
