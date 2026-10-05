import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { MOCK_USER } from '../constants';

interface AuthContextType {
  user: User | null;

  // 🔥 SAME signature  (important)
  login: (role: UserRole, name?: string, email?: string, id?: string) => void;

  // ✅ NEW helper (backend login )
  loginWithUser: (user: User) => void;

  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // 🔁 Load user from localStorage on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  /**
   * ⚠️ OLD LOGIN (kept as-is, but safer)
   * Used only if backend login is NOT used
   */
  const login = (role: UserRole, name?: string, email?: string, id?: string) => {
    const userData: User =
      role === 'Admin'
        ? { ...MOCK_USER, name: name || 'Senior Admin', role: 'Admin' }
        : {
            // ⚠️ fallback ONLY
            id: id ?? null,
            name: name || 'Volunteer Agent',
            email: email || 'volunteer@resqhub.org',
            role: 'Volunteer'
          };

    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  /**
   * ✅ CORRECT LOGIN (USE THIS AFTER BACKEND AUTH)
   * 🔥 REAL DB ID → fixes profile/update issues
   */
  const loginWithUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        loginWithUser,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
