import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import { authApi } from "../services/authService";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("qrify_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("qrify_token") || "");

  useEffect(() => {
    if (user) localStorage.setItem("qrify_user", JSON.stringify(user));
    else localStorage.removeItem("qrify_user");
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem("qrify_token", token);
    else localStorage.removeItem("qrify_token");
  }, [token]);

  const login = async (payload) => {
    const res = await authApi.login(payload);
    setUser(res.user);
    setToken(res.token);
    toast.success("Logged in successfully");
    return res;
  };

  const register = async (payload) => {
    const res = await authApi.register(payload);
    setUser(res.user);
    setToken(res.token);
    toast.success("Account created");
    return res;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
    } finally {
      setUser(null);
      setToken("");
      toast.info("Logged out");
    }
  };

  const refreshMe = async () => {
    const res = await authApi.getMe();
    setUser(res.user);
    return res.user;
  };

  const updateProfile = async (payload) => {
    const res = await authApi.updateProfile(payload);
    // Refresh user from API after update so UI always reflects persisted values.
    const me = await authApi.getMe();
    setUser(me.user || res.user);
    toast.success(res.message || "Profile updated");
    return res;
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      login,
      register,
      logout,
      refreshMe,
      updateProfile,
    }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export { AuthProvider, useAuth };
