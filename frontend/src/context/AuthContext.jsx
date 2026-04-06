import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null);

/** Prisma / JWT may use ADMIN, admin, etc. Never trust stale localStorage for role. */
export function normalizeRole(value) {
  if (value == null || value === '') return null;
  return String(value).trim().toLowerCase();
}

function roleFromDecoded(decoded) {
  return normalizeRole(decoded.role ?? decoded.user_role ?? decoded.userRole);
}

// Synchronous check — runs BEFORE first render, no loading flash
function getInitialUser() {
  const params = new URLSearchParams(window.location.search);
  const tokenFromUrl = params.get('token');
  if (tokenFromUrl) {
    localStorage.setItem('token', tokenFromUrl);
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      return null;
    }
    const role = roleFromDecoded(decoded);
    if (role) {
      localStorage.setItem('role', role);
      return { id: decoded.id, role, name: decoded.name || '' };
    }
  } catch {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }
  return null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getInitialUser);
  const [loading, setLoading] = useState(false); // No loading — user is set instantly

  // Background verify with backend
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    api.get('/auth/me')
      .then((res) => {
        if (res.data.success && res.data.user) {
          const role = normalizeRole(res.data.user.role);
          if (role) {
            localStorage.setItem('role', role);
            setUser({ id: res.data.user.id, role, name: res.data.user.name || '' });
          } else {
            localStorage.removeItem('token');
            localStorage.removeItem('role');
            setUser(null);
          }
        } else {
          localStorage.removeItem('token');
          localStorage.removeItem('role');
          setUser(null);
        }
      })
      .catch(() => {
        // Network error — keep using token data, don't kick user out
      });
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });

      if (response.data.success) {
        const token = response.data.token;
        const decoded = jwtDecode(token);
        const role =
          roleFromDecoded(decoded) ?? normalizeRole(response.data.user?.role);

        if (!role) {
          return { success: false, message: 'Invalid session: missing role.' };
        }

        localStorage.setItem('token', token);
        localStorage.setItem('role', role);
        setUser({
          id: decoded.id,
          role,
          name: response.data.user?.name || '',
        });

        return { success: true, role };
      }
      return {
        success: false,
        message: response.data?.message || 'Login failed.',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed. Please check credentials.'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return { success: response.data.success, message: response.data.message };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed.'
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
