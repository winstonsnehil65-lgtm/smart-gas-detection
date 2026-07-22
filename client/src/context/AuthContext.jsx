import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('gasguard_user');
    return saved ? JSON.parse(saved) : {
      id: "u1",
      name: "Alex Vance",
      email: "admin@gasguard.io",
      role: "Admin",
      department: "Safety Operations",
      phone: "+1-800-555-0199"
    };
  });

  const [token, setToken] = useState(() => localStorage.getItem('gasguard_token') || 'demo_jwt_token_2026');

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('gasguard_user', JSON.stringify(userData));
    localStorage.setItem('gasguard_token', authToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('gasguard_user');
    localStorage.removeItem('gasguard_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAdmin: user?.role === 'Admin', isTech: user?.role === 'Technician' || user?.role === 'Admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
