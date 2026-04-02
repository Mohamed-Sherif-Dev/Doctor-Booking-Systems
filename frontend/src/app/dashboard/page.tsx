"use client"

import { useState }  from "react"
import { motion }    from "framer-motion"
import { useRouter } from "next/navigation"
import {
  Calendar, Clock, CheckCircle, XCircle,
  Search, Stethoscope, TrendingUp, ArrowRight
} from "lucide-react"
import Link          from "next/link"
import Navbar        from "@/components/ui/Navbar"
import { useAuthStore }         from "@/store/authStore"
import { useMyAppointments, useCancelAppointment } from "@/hook/useAppointments"
import { STATUS_CONFIG, formatDate, formatTime, cn } from "@/lib/utils"
import { Appointment } from "@/types"

export default function PatientDashboard() {
  const user      = useAuthStore(s => s.user)
  const router    = useRouter()
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState("ALL")

  const { data, isLoading } = useMyAppointments(page)
  const cancelMutation      = useCancelAppointment()

  const appointments: Appointment[] = data?.appointments || []
  const pages = data?.pages || 1

  const filtered = filter === "ALL"
    ? appointments
    : appointments.filter(a => a.status === filter)

  const stats = {
    total:      appointments.length,
    upcoming:   appointments.filter(a => ["PENDING","CONFIRMED"].includes(a.status)).length,
    completed:  appointments.filter(a => a.status === "COMPLETED").length,
    cancelled:  appointments.filter(a => a.status === "CANCELLED").length,
  }

  if (!user) { router.push("/login"); return null }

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
            <h1 className="text-2xl font-bold">My Dashboard</h1>
            <p className="text-slate-400 text-sm mt-0.5">Welcome back, {user.name}!</p>
          </div>
          <Link href="/doctors" className="btn-primary flex items-center gap-2 text-sm">
            <Search className="w-4 h-4" />
            Find Doctors
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total",     value: stats.total,     icon: Calendar,     color: "text-blue-500",    bg: "bg-blue-50"    },
            { label: "Upcoming",  value: stats.upcoming,  icon: Clock,        color: "text-yellow-500",  bg: "bg-yellow-50"  },
            { label: "Completed", value: stats.completed, icon: CheckCircle,  color: "text-green-500",   bg: "bg-green-50"   },
            { label: "Cancelled", value: stats.cancelled, icon: XCircle,      color: "text-red-500",     bg: "bg-red-50"     },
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
            <h2 className="font-bold text-lg">My Appointments</h2>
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
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse flex gap-4 p-4 border border-slate-100 rounded-xl">
                  <div className="w-12 h-12 bg-slate-200 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-slate-200 rounded w-1/3" />
                    <div className="h-3 bg-slate-200 rounded w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <Stethoscope className="w-14 h-14 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 mb-2">No appointments found</p>
              <Link href="/doctors" className="btn-primary inline-flex items-center gap-2 text-sm">
                Book Your First Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filtered.map((apt, i) => {
                const sc = STATUS_CONFIG[apt.status]
                return (
                  <motion.div
                    key={apt.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 p-5 hover:bg-slate-50 transition-colors"
                  >
                    {/* Doctor Avatar */}
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                      <span className="text-primary-700 font-bold">
                        {apt.doctor?.user?.name?.[0]?.toUpperCase() || "D"}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">
                        Dr. {apt.doctor?.user?.name || "Doctor"}
                      </p>
                      <p className="text-xs text-slate-400">{apt.doctor?.specialization}</p>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(apt.date)}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {formatTime(apt.startTime)}
                        </div>
                        <span className="font-semibold text-primary-600">${apt.fees}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className={cn("badge border text-xs", sc.bg, sc.color, sc.border)}>
                        {sc.label}
                      </span>
                      {["PENDING","CONFIRMED"].includes(apt.status) && (
                        <button
                          onClick={() => cancelMutation.mutate(apt.id)}
                          disabled={cancelMutation.isPending}
                          className="text-xs text-red-500 hover:text-red-700 transition-colors px-2 py-1 hover:bg-red-50 rounded-lg"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="flex items-center justify-center gap-2 p-4 border-t border-slate-100">
              <button onClick={() => setPage(Math.max(1, page-1))} disabled={page===1}
                className="btn-secondary text-sm disabled:opacity-40">Prev</button>
              <span className="text-sm text-slate-500">Page {page} of {pages}</span>
              <button onClick={() => setPage(Math.min(pages, page+1))} disabled={page===pages}
                className="btn-secondary text-sm disabled:opacity-40">Next</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}