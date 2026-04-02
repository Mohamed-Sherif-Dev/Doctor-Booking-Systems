import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import toast  from "react-hot-toast"
import api    from "@/lib/axios"
import { Doctor } from "@/types"

export function useDoctors(query: {
  page?: number; limit?: number; specialization?: string
  search?: string; minFee?: number; maxFee?: number; available?: boolean
} = {}) {
  return useQuery({
    queryKey: ["doctors", query],
    queryFn:  async () => {
      const params = new URLSearchParams()
      if (query.page)           params.set("page",           String(query.page))
      if (query.limit)          params.set("limit",          String(query.limit))
      if (query.specialization) params.set("specialization", query.specialization)
      if (query.search)         params.set("search",         query.search)
      if (query.minFee)         params.set("minFee",         String(query.minFee))
      if (query.maxFee)         params.set("maxFee",         String(query.maxFee))
      if (query.available)      params.set("available",      "true")

      const res = await api.get(`/doctors?${params}`)
      return res.data.data
    },
  })
}

export function useDoctor(id: string) {
  return useQuery({
    queryKey: ["doctor", id],
    queryFn:  async () => {
      const res = await api.get(`/doctors/${id}`)
      return res.data.data as Doctor
    },
    enabled: !!id,
  })
}

export function useMyDoctorProfile() {
  return useQuery({
    queryKey: ["doctor-profile"],
    queryFn:  async () => {
      const res = await api.get("/doctors/me/profile")
      return res.data.data as Doctor
    },
  })
}

export function useUpdateDoctorProfile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: Partial<Doctor>) => {
      const res = await api.put("/doctors/me/profile", data)
      return res.data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctor-profile"] })
      toast.success("Profile updated!")
    },
    onError: (err: any) => toast.error(err.response?.data?.message || "Failed"),
  })
}

export function useSetTimeSlots() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (slots: any[]) => {
      const res = await api.put("/doctors/me/slots", { slots })
      return res.data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctor-profile"] })
      toast.success("Time slots updated!")
    },
    onError: (err: any) => toast.error(err.response?.data?.message || "Failed"),
  })
}