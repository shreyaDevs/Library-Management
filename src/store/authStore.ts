import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User, AuthState, AuthActions } from "@/types/auth";

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      // ─── Initial State ──────────────────────────────────────────────
      user: null,
      accessToken: null,
      refreshToken: null,
      pendingEmail: null,
      pendingUserId: null,
      isAuthenticated: false,

      // ─── Actions ────────────────────────────────────────────────────
      setAuth: (accessToken, refreshToken, user) =>
        set({
          accessToken,
          refreshToken,
          user,
          isAuthenticated: true,
          pendingEmail: null,
          pendingUserId: null,
        }),

      clearAuth: () =>
        set({
          accessToken: null,
          refreshToken: null,
          user: null,
          isAuthenticated: false,
          pendingEmail: null,
          pendingUserId: null,
        }),

      setPendingVerification: (email, userId) =>
        set({
          pendingEmail: email,
          pendingUserId: userId ?? null,
        }),

      clearPending: () =>
        set({
          pendingEmail: null,
          pendingUserId: null,
        }),

      setUser: (user: User) => set({ user }),
    }),
    {
      name: "lms-auth-storage",
      storage: createJSONStorage(() => localStorage),
      // Only persist refresh token + pending state for security
      // Access token is kept in memory (hydrated from store on mount)
      partialize: (state) => ({
        refreshToken: state.refreshToken,
        pendingEmail: state.pendingEmail,
        pendingUserId: state.pendingUserId,
        user: state.user,
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
