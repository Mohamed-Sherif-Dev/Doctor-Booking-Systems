import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import api   from "@/lib/axios"

export function useMyAppointments(page = 1) {
  return useQuery({
    queryKey: ["my-appointments", page],
    queryFn:  async () => {
      const res = await api.get(`/appointments/my?page=${page}&limit=10`)
      return res.data.data
    },
  })
}

export function useDoctorAppointments(status?: string) {
  return useQuery({
    queryKey: ["doctor-appointments", status],
    queryFn:  async () => {
      const params = status ? `?status=${status}` : ""
      const res = await api.get(`/appointments/doctor${params}`)
      return res.data.data
    },
  })
}

export function useBookAppointment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: {
      doctorId: string; slotId: string; date: string; reason?: string
    }) => {
      const res = await api.post("/appointments", data)
      return res.data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-appointments"] })
      queryClient.invalidateQueries({ queryKey: ["doctor"] })
      toast.success("Appointment booked!")
    },
    onError: (err: any) => toast.error(err.response?.data?.message || "Booking failed"),
  })
}

export function useCancelAppointment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.patch(`/appointments/${id}/cancel`)
      return res.data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-appointments"] })
      queryClient.invalidateQueries({ queryKey: ["doctor-appointments"] })
      toast.success("Appointment cancelled")
    },
    onError: (err: any) => toast.error(err.response?.data?.message || "Failed"),
  })
}

export function useUpdateAppointmentStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, status, notes }: { id: string; status: string; notes?: string }) => {
      const res = await api.patch(`/appointments/${id}/status`, { status, notes })
      return res.data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctor-appointments"] })
      toast.success("Status updated!")
    },
    onError: (err: any) => toast.error(err.response?.data?.message || "Failed"),
  })
}