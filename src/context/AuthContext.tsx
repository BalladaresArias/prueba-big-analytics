import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { api } from '../services/api';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (correo: string, contrasena: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    () => !!localStorage.getItem('token')
  );

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      // aca ignora el logout 
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('refresh_token');
      setIsAuthenticated(false);
    }
  }, []);

  // Aca va el Auto-refresh token
  useEffect(() => {
    if (!isAuthenticated) return;

    const REFRESH_INTERVAL = 14 * 60 * 1000; // 14 minutos
    const interval = setInterval(async () => {
      const refreshToken = localStorage.getItem('refresh_token');
      if (!refreshToken) {
        await logout();
        return;
      }
      try {
        const data = await api.refresh(refreshToken);
        localStorage.setItem('token', data.token);
        if (data.refresh_token) {
          localStorage.setItem('refresh_token', data.refresh_token);
        }
      } catch {
        await logout();
      }
    }, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [isAuthenticated, logout]);

  const login = async (correo: string, contrasena: string) => {
    const data = await api.login(correo, contrasena);
    localStorage.setItem('token', data.token);
    if (data.refresh_token) {
      localStorage.setItem('refresh_token', data.refresh_token);
    }
    setIsAuthenticated(true);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
