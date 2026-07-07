import { createContext, useContext, useState } from 'react';

// 1. Create the context
const AuthContext = createContext(null);

// 2. Provider — wraps the whole app, holds user state
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Persist login across page refreshes using localStorage
    const saved = localStorage.getItem('py_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('py_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('py_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Custom hook — easy access from any component
export function useAuth() {
  return useContext(AuthContext);
}
