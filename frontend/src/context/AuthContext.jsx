// frontend/src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminLogin as apiLogin, adminLogout as apiLogout, fetchAdminProfile } from '../services/api';

const AuthContext = createContext({
  user: null,
  token: null,
  isAuthenticated: false,
  loading: true,
  login: async () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('ab_admin_token'));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ab_admin_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyAuth = async () => {
      if (token) {
        try {
          const res = await fetchAdminProfile();
          if (res && res.data) {
            setUser(res.data);
            localStorage.setItem('ab_admin_user', JSON.stringify(res.data));
          }
        } catch (err) {
          console.warn('Auth token invalid or expired:', err.message);
          setToken(null);
          setUser(null);
          localStorage.removeItem('ab_admin_token');
          localStorage.removeItem('ab_admin_user');
        }
      }
      setLoading(false);
    };

    verifyAuth();
  }, [token]);

  const login = async (credentials) => {
    const res = await apiLogin(credentials);
    if (res.success && res.data) {
      setToken(res.data.token);
      setUser(res.data.user);
      localStorage.setItem('ab_admin_token', res.data.token);
      localStorage.setItem('ab_admin_user', JSON.stringify(res.data.user));
      return res;
    }
    throw new Error(res.message || 'Login failed');
  };

  const logout = async () => {
    try {
      await apiLogout();
    } catch (e) {
      // Ignore network error during logout
    } finally {
      setToken(null);
      setUser(null);
      localStorage.removeItem('ab_admin_token');
      localStorage.removeItem('ab_admin_user');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: !!token,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
