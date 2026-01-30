import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Admin, getCurrentAdmin, setCurrentAdmin, loginAdmin, registerAdmin } from '@/lib/mockData';

interface AuthContextType {
  admin: Admin | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentAdmin = getCurrentAdmin();
    setAdmin(currentAdmin);
    setIsLoading(false);
  }, []);

  const login = (email: string, password: string): boolean => {
    const foundAdmin = loginAdmin(email, password);
    if (foundAdmin) {
      setAdmin(foundAdmin);
      setCurrentAdmin(foundAdmin);
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string): boolean => {
    const newAdmin = registerAdmin(name, email, password);
    if (newAdmin) {
      setAdmin(newAdmin);
      setCurrentAdmin(newAdmin);
      return true;
    }
    return false;
  };

  const logout = () => {
    setAdmin(null);
    setCurrentAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, isAuthenticated: !!admin, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
