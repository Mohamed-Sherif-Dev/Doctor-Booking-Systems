import { create }  from "zustand"
import { persist } from "zustand/middleware"
import { User }    from "@/types"

type AuthStore = {
  user:         User | null
  accessToken:  string | null
  refreshToken: string | null
  isLoading:    boolean
  setAuth:      (user: User, accessToken: string, refreshToken: string) => void
  setUser:      (user: User) => void
  clearAuth:    () => void
  setLoading:   (loading: boolean) => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user:         null,
      accessToken:  null,
      refreshToken: null,
      isLoading:    false,

      setAuth: (user, accessToken, refreshToken) => {
        localStorage.setItem("accessToken",  accessToken)
        localStorage.setItem("refreshToken", refreshToken)
        set({ user, accessToken, refreshToken })
      },

      setUser: (user) => set({ user }),

      clearAuth: () => {
        localStorage.removeItem("accessToken")
        localStorage.removeItem("refreshToken")
        set({ user: null, accessToken: null, refreshToken: null })
      },

      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name:    "auth-store",
      partialize: (state) => ({
        user:         state.user,
        accessToken:  state.accessToken,
        refreshToken: state.refreshToken,
      }),
    }
  )
)