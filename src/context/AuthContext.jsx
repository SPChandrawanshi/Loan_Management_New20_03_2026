import React, { createContext, useContext, useState } from 'react';
import { DEMO_CREDENTIALS } from '../theme';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (identifier, password) => {
    const found = DEMO_CREDENTIALS.find(
      (c) => (c.email === identifier || c.phone === identifier) && c.password === password
    );
    if (found) {
      setUser(found);
      return { success: true, role: found.role };
    }
    return { success: false };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
