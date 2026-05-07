import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'cliente' | 'trabajador' | 'admin';

export interface User {
  id: string;
  nombre: string;
  email: string;
  rol: UserRole;
  telefono?: string;
  verificado?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, rol: UserRole) => void;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, rol: UserRole) => {
    // Simulación de login
    const mockUser: User = {
      id: '1',
      nombre: rol === 'admin' ? 'Admin Sistema' : rol === 'trabajador' ? 'Juan Pérez' : 'María García',
      email: email,
      rol: rol,
      telefono: '+593 99 999 9999',
      verificado: true
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
