"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { Users, Stethoscope, Calendar, DollarSign, Check, X, Shield } from "lucide-react"
import Navbar from "@/components/ui/Navbar"
import api    from "@/lib/axios"
import toast  from "react-hot-toast"
import { cn } from "@/lib/utils"

export default function AdminDashboard() {
  const queryClient = useQueryClient()

  const { data: stats }   = useQuery({
    queryKey: ["admin-stats"],
    queryFn:  async () => { const r = await api.get("/admin/stats"); return r.data.data }
  })

  const { data: doctorsData } = useQuery({
    queryKey: ["admin-doctors"],
    queryFn:  async () => { const r = await api.get("/admin/doctors?limit=20"); return r.data.data }
  })

  const { data: usersData } = useQuery({
    queryKey: ["admin-users"],
    queryFn:  async () => { const r = await api.get("/admin/users?limit=20"); return r.data.data }
  })

  const approveMutation = useMutation({
    mutationFn: async ({ id, isApproved }: { id: string; isApproved: boolean }) => {
      await api.patch(`/admin/doctors/${id}/approve`, { isApproved })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-doctors"] })
      toast.success("Doctor status updated")
    }
  })

  const doctors = doctorsData?.doctors || []
  const users   = usersData?.users     || []
  const pending = doctors.filter((d: any) => !d.isApproved)

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-5 py-8">

        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-slate-400 text-sm">System overview & management</p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Users",    value: stats?.totalUsers  || 0,   icon: Users,       color: "text-blue-500",   bg: "bg-blue-50"   },
            { label: "Total Doctors",  value: doctors.length,            icon: Stethoscope, color: "text-purple-500", bg: "bg-purple-50" },
            { label: "Appointments",   value: stats?.total       || 0,   icon: Calendar,    color: "text-green-500",  bg: "bg-green-50"  },
            { label: "Revenue",        value: `$${stats?.totalRevenue || 0}`, icon: DollarSign, color: "text-primary-500", bg: "bg-primary-50" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card p-4"
            >
              <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-slate-400">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Pending Doctors */}
          <div className="card overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-bold">Pending Approvals</h2>
              <span className="badge bg-yellow-50 text-yellow-700 border border-yellow-200">
                {pending.length} pending
              </span>
            </div>
            {pending.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-sm">
                No pending approvals
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {pending.map((doctor: any) => (
                  <div key={doctor.id} className="flex items-center gap-3 p-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                      <span className="font-bold text-primary-700 text-sm">
                        {doctor.user?.name?.[0]?.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold">{doctor.user?.name}</p>
                      <p className="text-xs text-slate-400">{doctor.specialization || "Not set"}</p>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        onClick={() => approveMutation.mutate({ id: doctor.id, isApproved: true })}
                        className="p-2 bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition-colors"
                        title="Approve"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => approveMutation.mutate({ id: doctor.id, isApproved: false })}
                        className="p-2 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors"
                        title="Reject"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Users */}
          <div className="card overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h2 className="font-bold">Recent Users</h2>
            </div>
            <div className="divide-y divide-slate-100">
              {users.slice(0, 8).map((user: any) => (
                <div key={user.id} className="flex items-center gap-3 p-4">
                  <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center shrink-0">
                    <span className="font-bold text-slate-600 text-xs">
                      {user.name[0].toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{user.name}</p>
                    <p className="text-xs text-slate-400 truncate">{user.email}</p>
                  </div>
                  <span className={cn(
                    "badge text-xs border",
                    user.role === "DOCTOR"  ? "bg-purple-50 text-purple-700 border-purple-200" :
                    user.role === "ADMIN"   ? "bg-red-50 text-red-700 border-red-200" :
                                             "bg-blue-50 text-blue-700 border-blue-200"
                  )}>
                    {user.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}