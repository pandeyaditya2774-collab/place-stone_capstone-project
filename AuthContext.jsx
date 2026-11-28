import { createContext, useContext, useEffect, useState } from 'react';
import { api, setToken } from '../api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null), [loading, setLoading] = useState(true);
  useEffect(() => { (async () => { try { const r = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5001/api'}/auth/refresh`, { method:'POST', credentials:'include' }); if (r.ok) { const d=await r.json(); setToken(d.accessToken); const me=await api('/auth/me',{},false); setUser(me.user); } } catch {} finally { setLoading(false); } })(); }, []);
  const login = async (email,password) => { const d=await api('/auth/login',{method:'POST',body:JSON.stringify({email,password})},false); setToken(d.accessToken); setUser(d.user); };
  const register = async form => { const d=await api('/auth/register',{method:'POST',body:JSON.stringify(form)},false); setToken(d.accessToken); setUser(d.user); };
  const logout = async () => { try { await api('/auth/logout',{method:'POST'},false); } finally { setToken(null); setUser(null); } };
  return <AuthContext.Provider value={{user,loading,login,register,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
