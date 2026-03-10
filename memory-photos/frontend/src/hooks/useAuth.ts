import { useState, useEffect } from 'react';
import type { User } from '../types';

const STORAGE_USER = 'user';
const STORAGE_TOKEN = 'token';

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_USER);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const handleChange = () => {
      try {
        const raw = localStorage.getItem(STORAGE_USER);
        setUser(raw ? JSON.parse(raw) : null);
      } catch {
        setUser(null);
      }
    };
    window.addEventListener('auth-change', handleChange);
    return () => window.removeEventListener('auth-change', handleChange);
  }, []);

  const login = (user: User, token: string) => {
    localStorage.setItem(STORAGE_USER, JSON.stringify(user));
    localStorage.setItem(STORAGE_TOKEN, token);
    setUser(user);
    window.dispatchEvent(new Event('auth-change'));
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_USER);
    localStorage.removeItem(STORAGE_TOKEN);
    setUser(null);
    window.dispatchEvent(new Event('auth-change'));
  };

  return { user, login, logout, isAuthenticated: !!user };
}
