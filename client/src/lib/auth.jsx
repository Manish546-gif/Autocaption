import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { apiFetch, api } from "./api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // The server has no session to fetch and never runs effects, so the auth
  // state must start as "not loading" during SSR. Otherwise every prerendered
  // public page would ship a spinner instead of its real content.
  const [loading, setLoading] = useState(() => (typeof window === "undefined" ? false : true));
  const [workspace, setWorkspace] = useState(null);
  const [profile, setProfile] = useState(null);
  const [balanceSeconds, setBalanceSeconds] = useState(0);
  const [reservedSeconds, setReservedSeconds] = useState(0);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  const fetchMe = useCallback(async () => {
    try {
      const data = await apiFetch("/api/auth/me");
      if (data.user) {
        setUser(data.user);
        setWorkspace(data.workspace);
        setProfile(data.profile);
        setBalanceSeconds(data.balanceSeconds || 0);
        setReservedSeconds(data.reservedSeconds || 0);
        setUnreadNotifications(data.unreadNotifications || 0);
      } else {
        setUser(null);
        setWorkspace(null);
        setProfile(null);
        setBalanceSeconds(0);
        setReservedSeconds(0);
        setUnreadNotifications(0);
      }
    } catch {
      setUser(null);
      setWorkspace(null);
      setProfile(null);
      setBalanceSeconds(0);
      setReservedSeconds(0);
      setUnreadNotifications(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  const login = async (email, password) => {
    const data = await api.post("/api/auth/login", { email, password });
    setUser(data.user);
    setWorkspace(data.workspace);
    setProfile(data.profile);
    setBalanceSeconds(data.balanceSeconds || 0);
    setReservedSeconds(data.reservedSeconds || 0);
    return data;
  };

  const signup = async (name, email, password, referralCode) => {
    const data = await api.post("/api/auth/register", { name, email, password, acceptedTerms: true, referralCode });
    setUser(data.user);
    setWorkspace(data.workspace);
    setProfile(data.profile);
    setBalanceSeconds(data.balanceSeconds || 0);
    setReservedSeconds(data.reservedSeconds || 0);
    return data;
  };

  const googleLogin = async (credential) => {
    const data = await api.post("/api/auth/google", { credential });
    setUser(data.user);
    setWorkspace(data.workspace);
    setProfile(data.profile);
    setBalanceSeconds(data.balanceSeconds || 0);
    setReservedSeconds(data.reservedSeconds || 0);
    return data;
  };

  const logout = async () => {
    await api.post("/api/auth/logout");
    setUser(null);
    setWorkspace(null);
    setProfile(null);
    setBalanceSeconds(0);
    setReservedSeconds(0);
  };

  const refreshBalance = useCallback(async () => {
    try {
      const data = await apiFetch("/api/tokens");
      setBalanceSeconds(data.balanceSeconds || 0);
      setReservedSeconds(data.reservedSeconds || 0);
    } catch {
      // ignore
    }
  }, []);

  const refreshUnread = useCallback(async () => {
    try {
      const data = await apiFetch("/api/notifications?limit=1");
      setUnreadNotifications(data.unread || 0);
    } catch {
      // ignore
    }
  }, []);

  const value = {
    user,
    workspace,
    profile,
    balanceSeconds,
    reservedSeconds,
    availableSeconds: Math.max(0, balanceSeconds - reservedSeconds),
    unreadNotifications,
    loading,
    login,
    signup,
    googleLogin,
    logout,
    refreshBalance,
    refreshUnread,
    setUser,
    setWorkspace,
    setProfile,
    setBalanceSeconds,
    setReservedSeconds,
    setUnreadNotifications,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
