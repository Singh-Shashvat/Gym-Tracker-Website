import { create } from "zustand";
import type { GetCurrentUserOutput } from "@aws-amplify/auth";

interface AuthState {
  user: GetCurrentUserOutput | null;
  isLoggedIn: boolean;

  setUser: (user: GetCurrentUserOutput | null) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,

  setUser: (user) =>
    set({
      user,
      isLoggedIn: !!user,
    }),

  clearAuth: () =>
    set({
      user: null,
      isLoggedIn: false,
    }),
}));
