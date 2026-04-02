import { useMutation, useQuery } from "@tanstack/react-query"
import { useRouter }             from "next/navigation"
import toast                     from "react-hot-toast"
import api                       from "@/lib/axios"
import { useAuthStore }          from "@/store/authStore"
import { AuthResponse }          from "@/types"

export function useLogin() {
  const router   = useRouter()
  const setAuth  = useAuthStore(s => s.setAuth)

  return useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      const res = await api.post<{ data: AuthResponse }>("/auth/login", data)
      return res.data.data
    },
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken, data.refreshToken)
      toast.success(`Welcome back, ${data.user.name}!`)

      if      (data.user.role === "PATIENT") router.push("/dashboard")
      else if (data.user.role === "DOCTOR")  router.push("/doctor/dashboard")
      else                                   router.push("/admin/dashboard")
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || "Login failed")
    }
  })
}

export function useRegister() {
  const router  = useRouter()
  const setAuth = useAuthStore(s => s.setAuth)

  return useMutation({
    mutationFn: async (data: {
      name: string; email: string; password: string
      role: "PATIENT" | "DOCTOR"; phone?: string
    }) => {
      const res = await api.post<{ data: AuthResponse }>("/auth/register", data)
      return res.data.data
    },
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken, data.refreshToken)
      toast.success("Registration successful!")

      if (data.user.role === "PATIENT") router.push("/dashboard")
      else                              router.push("/doctor/setup")
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || "Registration failed")
    }
  })
}

export function useLogout() {
  const router    = useRouter()
  const clearAuth = useAuthStore(s => s.clearAuth)

  return () => {
    api.post("/auth/logout").catch(() => {})
    clearAuth()
    router.push("/login")
    toast.success("Logged out")
  }
}

export function useMe() {
  const user = useAuthStore(s => s.user)
  return useQuery({
    queryKey: ["me"],
    queryFn:  async () => {
      const res = await api.get("/auth/me")
      return res.data.data
    },
    enabled: !!user,
  })
}