import { create } from 'zustand';
import type { User } from '@/types';
import { TOKEN_KEY } from '@/api/client';

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (token: string, user: User) => void;
  setUser: (user: User | null) => void;
  clear: () => void;
  isAuthenticated: () => boolean;
}

const initialToken = typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null;

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: initialToken,
  setAuth: (token, user) => {
    localStorage.setItem(TOKEN_KEY, token);
    set({ token, user });
  },
  setUser: (user) => set({ user }),
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    set({ token: null, user: null });
  },
  isAuthenticated: () => Boolean(get().token),
}));
