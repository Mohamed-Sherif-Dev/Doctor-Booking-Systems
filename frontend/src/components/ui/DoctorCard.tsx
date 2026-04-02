"use client"

import { motion }   from "framer-motion"
import Link         from "next/link"
import { Star, MapPin, Clock, DollarSign, CheckCircle } from "lucide-react"
import { Doctor }   from "@/types"
import { cn }       from "@/lib/utils"

export default function DoctorCard({ doctor, index = 0 }: { doctor: Doctor; index?: number }) {
  const availableSlots = doctor.timeSlots?.filter(s => !s.isBooked).length || 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -3 }}
    >
      <Link href={`/doctors/${doctor.id}`}>
        <div className="card p-5 hover:border-primary-300 hover:shadow-md transition-all group cursor-pointer">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <div className="relative shrink-0">
              {doctor.image || doctor.user?.avatar ? (
                <img
                  src={doctor.image || doctor.user.avatar}
                  alt={doctor.user?.name}
                  className="w-16 h-16 rounded-2xl object-cover"
                />
              ) : (
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-600">
                    {doctor.user?.name?.[0]?.toUpperCase()}
                  </span>
                </div>
              )}
              {doctor.isAvailable && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="font-bold text-base group-hover:text-primary-600 transition-colors truncate">
                  Dr. {doctor.user?.name}
                </h3>
                {doctor.isApproved && (
                  <CheckCircle className="w-4 h-4 text-primary-500 shrink-0" />
                )}
              </div>
              <p className="text-primary-600 text-sm font-medium">{doctor.specialization}</p>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-sm font-semibold">{doctor.rating.toFixed(1)}</span>
                <span className="text-xs text-slate-400">({doctor.reviewCount} reviews)</span>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-1.5 mb-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{doctor.address}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{doctor.experience} years experience</span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4 text-primary-500" />
              <span className="font-bold text-primary-600">${doctor.fees}</span>
              <span className="text-xs text-slate-400">/ visit</span>
            </div>
            <div className={cn(
              "text-xs font-semibold px-2.5 py-1 rounded-lg",
              availableSlots > 0
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-600"
            )}>
              {availableSlots > 0 ? `${availableSlots} slots available` : "No slots"}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}