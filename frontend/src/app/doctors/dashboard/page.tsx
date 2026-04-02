"use client"

import { useState }  from "react"
import { motion }    from "framer-motion"
import {
  Calendar, Clock, CheckCircle, XCircle,
  Users, DollarSign, ArrowRight, Check, X
} from "lucide-react"
import Link          from "next/link"
import Navbar        from "@/components/ui/Navbar"
import { useAuthStore }    from "@/store/authStore"
import { useMyDoctorProfile } from "@/hook/useDoctors"
import { useDoctorAppointments, useUpdateAppointmentStatus } from "@/hook/useAppointments"
import { STATUS_CONFIG, formatDate, formatTime, cn } from "@/lib/utils"
import { Appointment } from "@/types"

export default function DoctorDashboard() {
  const user = useAuthStore(s => s.user)
  const [filter, setFilter] = useState("ALL")

  const { data: profile } = useMyDoctorProfile()
  const { data: appointments, isLoading } = useDoctorAppointments(
    filter !== "ALL" ? filter : undefined
  )
  const updateMutation = useUpdateAppointmentStatus()

  const appts: Appointment[] = appointments || []

  const stats = {
    total:     appts.length,
    pending:   appts.filter(a => a.status === "PENDING").length,
    confirmed: appts.filter(a => a.status === "CONFIRMED").length,
    revenue:   appts.filter(a => ["CONFIRMED","COMPLETED"].includes(a.status))
                    .reduce((sum, a) => sum + a.fees, 0),
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-5 py-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-2xl font-bold">Doctor Dashboard</h1>
            <p className="text-slate-400 text-sm mt-0.5">Dr. {user?.name}</p>
          </div>
          <div className="flex gap-2">
            <Link href="/doctor/profile" className="btn-secondary text-sm">Edit Profile</Link>
            <Link href="/doctor/schedule" className="btn-primary text-sm">Manage Schedule</Link>
          </div>
        </motion.div>

        {/* Profile Warning */}
        {profile && !profile.isApproved && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-6 flex items-center gap-3">
            <Clock className="w-5 h-5 text-yellow-500 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-yellow-800">Profile Pending Approval</p>
              <p className="text-xs text-yellow-600">Your profile is under review. Complete your profile to get approved faster.</p>
            </div>
            <Link href="/doctor/profile" className="ml-auto text-xs text-yellow-700 font-semibold underline shrink-0">
              Complete Profile
            </Link>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total",     value: stats.total,               icon: Calendar,    color: "text-blue-500",   bg: "bg-blue-50"   },
            { label: "Pending",   value: stats.pending,             icon: Clock,       color: "text-yellow-500", bg: "bg-yellow-50" },
            { label: "Confirmed", value: stats.confirmed,           icon: CheckCircle, color: "text-green-500",  bg: "bg-green-50"  },
            { label: "Revenue",   value: `$${stats.revenue}`,       icon: DollarSign,  color: "text-primary-500",bg: "bg-primary-50"},
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card p-4"
            >
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Appointments */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="font-bold text-lg">Appointments</h2>
            <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
              {["ALL","PENDING","CONFIRMED","COMPLETED","CANCELLED"].map(s => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                    filter === s
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  {s === "ALL" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="p-5 space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse flex gap-4 p-4 border border-slate-100 rounded-xl">
                  <div className="w-12 h-12 bg-slate-200 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-slate-200 rounded w-1/3" />
                    <div className="h-3 bg-slate-200 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : appts.length === 0 ? (
            <div className="text-center py-16">
              <Users className="w-14 h-14 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">No appointments yet</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {appts.map((apt, i) => {
                const sc = STATUS_CONFIG[apt.status]
                return (
                  <motion.div
                    key={apt.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 p-5 hover:bg-slate-50 transition-colors"
                  >
                    <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                      <span className="font-bold text-slate-600">
                        {apt.patient?.name?.[0]?.toUpperCase() || "P"}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{apt.patient?.name}</p>
                      <p className="text-xs text-slate-400">{apt.patient?.email}</p>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(apt.date)}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {formatTime(apt.startTime)} — {formatTime(apt.endTime)}
                        </div>
                      </div>
                      {apt.reason && (
                        <p className="text-xs text-slate-400 mt-1 truncate">
                          Reason: {apt.reason}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className={cn("badge border text-xs", sc.bg, sc.color, sc.border)}>
                        {sc.label}
                      </span>

                      {apt.status === "PENDING" && (
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => updateMutation.mutate({ id: apt.id, status: "CONFIRMED" })}
                            className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                            title="Confirm"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => updateMutation.mutate({ id: apt.id, status: "CANCELLED" })}
                            className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors"
                            title="Cancel"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                      {apt.status === "CONFIRMED" && (
                        <button
                          onClick={() => updateMutation.mutate({ id: apt.id, status: "COMPLETED" })}
                          className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1.5 rounded-lg hover:bg-blue-100 transition-colors font-medium"
                        >
                          Complete
                        </button>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}