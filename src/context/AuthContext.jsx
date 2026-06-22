/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = typeof window !== 'undefined' ? localStorage.getItem('lab_user') : null;
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (email, password, selectedRole) => {
    try {
      const response = await authService.login(email, password, selectedRole);
      const userData = response.data;
      setUser(userData);
      localStorage.setItem('lab_user', JSON.stringify(userData));
      return true;
    } catch (error) {
      console.error('Login failed', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lab_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
