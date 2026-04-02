"use client"

import { useState, use }    from "react"
import { motion }           from "framer-motion"
import {
  Star, MapPin, Clock, DollarSign, CheckCircle,
  Calendar, ArrowLeft, GraduationCap, Award,
  User, AlertCircle
} from "lucide-react"
import Link                 from "next/link"
import Navbar               from "@/components/ui/Navbar"
import { useDoctor }        from "@/hook/useDoctors"
import { useAuthStore }     from "@/store/authStore"
import { useBookAppointment } from "@/hook/useAppointments"
import { formatTime, DAYS, cn } from "@/lib/utils"
import { TimeSlot }         from "@/types"

const DAYS_ORDER = ["MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY","SUNDAY"]

export default function DoctorDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id }  = use(params)
  const user    = useAuthStore(s => s.user)
  const { data: doctor, isLoading } = useDoctor(id)
  const bookMutation = useBookAppointment()

  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null)
  const [selectedDate, setSelectedDate] = useState("")
  const [reason,       setReason]       = useState("")
  const [showBooking,  setShowBooking]  = useState(false)

  const groupedSlots = doctor?.timeSlots?.reduce((acc: Record<string, TimeSlot[]>, slot) => {
    if (!acc[slot.day]) acc[slot.day] = []
    acc[slot.day].push(slot)
    return acc
  }, {}) || {}

  const sortedDays = Object.keys(groupedSlots).sort(
    (a, b) => DAYS_ORDER.indexOf(a) - DAYS_ORDER.indexOf(b)
  )

  async function handleBook() {
    if (!selectedSlot || !selectedDate) return
    await bookMutation.mutateAsync({
      doctorId: id,
      slotId:   selectedSlot.id,
      date:     selectedDate,
      reason:   reason || undefined,
    })
    setShowBooking(false)
    setSelectedSlot(null)
    setSelectedDate("")
    setReason("")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-5xl mx-auto px-5 py-8 space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card p-6 animate-pulse">
              <div className="h-6 bg-slate-200 rounded w-1/3 mb-3" />
              <div className="h-4 bg-slate-200 rounded w-2/3" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!doctor) return null

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-5 py-8">
        <Link href="/doctors"
          className="flex items-center gap-2 text-slate-400 hover:text-primary-600 transition-colors text-sm mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Doctors
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Main */}
          <div className="lg:col-span-2 space-y-5">

            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6"
            >
              <div className="flex items-start gap-5">
                {doctor.image || doctor.user?.avatar ? (
                  <img
                    src={doctor.image || doctor.user.avatar}
                    alt={doctor.user?.name}
                    className="w-24 h-24 rounded-2xl object-cover shrink-0"
                  />
                ) : (
                  <div className="w-24 h-24 bg-primary-100 rounded-2xl flex items-center justify-center shrink-0">
                    <span className="text-3xl font-bold text-primary-600">
                      {doctor.user?.name?.[0]?.toUpperCase()}
                    </span>
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl font-bold">Dr. {doctor.user?.name}</h1>
                    {doctor.isApproved && <CheckCircle className="w-5 h-5 text-primary-500" />}
                  </div>
                  <p className="text-primary-600 font-semibold mb-2">{doctor.specialization}</p>

                  <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="font-semibold text-slate-700">{doctor.rating.toFixed(1)}</span>
                      <span>({doctor.reviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-slate-400" />
                      {doctor.experience} years exp
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      {doctor.address}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-primary-500" />
                      <span className="font-bold text-primary-600">${doctor.fees}</span> / visit
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex gap-2 mt-4">
                <span className={cn(
                  "badge",
                  doctor.isAvailable
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-600 border border-red-200"
                )}>
                  <div className={cn(
                    "w-1.5 h-1.5 rounded-full mr-1.5",
                    doctor.isAvailable ? "bg-green-500" : "bg-red-500"
                  )} />
                  {doctor.isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>
            </motion.div>

            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card p-6"
            >
              <h2 className="font-bold text-lg mb-3">About Doctor</h2>
              <p className="text-slate-600 leading-relaxed text-sm">{doctor.bio}</p>

              <div className="grid grid-cols-2 gap-4 mt-5">
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <GraduationCap className="w-4 h-4 text-primary-500" />
                    <span className="text-xs font-semibold text-slate-500 uppercase">Education</span>
                  </div>
                  <p className="text-sm font-medium">{doctor.education}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Award className="w-4 h-4 text-primary-500" />
                    <span className="text-xs font-semibold text-slate-500 uppercase">Experience</span>
                  </div>
                  <p className="text-sm font-medium">{doctor.experience} years</p>
                </div>
              </div>
            </motion.div>

            {/* Time Slots */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-6"
            >
              <h2 className="font-bold text-lg mb-4">Available Time Slots</h2>

              {sortedDays.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <Calendar className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p>No time slots set</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {sortedDays.map(day => (
                    <div key={day}>
                      <p className="text-sm font-semibold text-slate-500 mb-2 capitalize">
                        {day.charAt(0) + day.slice(1).toLowerCase()}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {groupedSlots[day].map(slot => (
                          <button
                            key={slot.id}
                            disabled={slot.isBooked || !user || user.role !== "PATIENT"}
                            onClick={() => { setSelectedSlot(slot); setShowBooking(true) }}
                            className={cn(
                              "flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm border font-medium transition-all",
                              slot.isBooked
                                ? "bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed"
                                : selectedSlot?.id === slot.id
                                ? "bg-primary-500 border-primary-500 text-white"
                                : "bg-green-50 border-green-200 text-green-700 hover:bg-primary-50 hover:border-primary-300 hover:text-primary-600"
                            )}
                          >
                            <Clock className="w-3.5 h-3.5" />
                            {formatTime(slot.startTime)} — {formatTime(slot.endTime)}
                            {slot.isBooked && <span className="text-xs">(Booked)</span>}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {!user && (
                <div className="mt-4 bg-primary-50 border border-primary-200 rounded-xl p-4 flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-primary-500 shrink-0" />
                  <p className="text-sm text-primary-700">
                    <Link href="/login" className="font-semibold underline">Sign in</Link> to book an appointment
                  </p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card p-5 sticky top-20"
            >
              <h3 className="font-bold mb-4">Book Appointment</h3>

              {user?.role === "PATIENT" ? (
                <>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Consultation Fee</span>
                      <span className="font-bold text-primary-600">${doctor.fees}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Status</span>
                      <span className={cn("font-semibold", doctor.isAvailable ? "text-green-600" : "text-red-500")}>
                        {doctor.isAvailable ? "Available" : "Unavailable"}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 text-center mb-4">
                    Select a time slot above to book
                  </p>

                  <button
                    onClick={() => setShowBooking(true)}
                    disabled={!doctor.isAvailable}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Now
                  </button>
                </>
              ) : !user ? (
                <Link href="/login" className="btn-primary w-full text-center block">
                  Sign In to Book
                </Link>
              ) : (
                <p className="text-sm text-slate-400 text-center">
                  Only patients can book appointments
                </p>
              )}

              {/* Contact Info */}
              <div className="mt-5 pt-5 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <User className="w-4 h-4 text-slate-400" />
                  {doctor.user?.email}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center p-4"
          onClick={e => e.target === e.currentTarget && setShowBooking(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl"
          >
            <h2 className="text-xl font-bold mb-1">Confirm Appointment</h2>
            <p className="text-slate-400 text-sm mb-5">Dr. {doctor.user?.name}</p>

            {/* Selected Slot */}
            {selectedSlot && (
              <div className="bg-primary-50 border border-primary-200 rounded-xl p-3 mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary-500" />
                <span className="text-sm font-medium text-primary-700">
                  {formatTime(selectedSlot.startTime)} — {formatTime(selectedSlot.endTime)}
                </span>
              </div>
            )}

            {/* Select Slot if none */}
            {!selectedSlot && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">Select Time Slot</label>
                <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
                  {doctor.timeSlots?.filter(s => !s.isBooked).map(slot => (
                    <button
                      key={slot.id}
                      onClick={() => setSelectedSlot(slot)}
                      className="px-3 py-2 text-xs border border-green-200 bg-green-50 text-green-700 rounded-xl hover:bg-primary-50 hover:border-primary-300 transition-all"
                    >
                      {formatTime(slot.startTime)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Date */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Date *</label>
              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="input"
              />
            </div>

            {/* Reason */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Reason <span className="text-slate-400">(optional)</span>
              </label>
              <textarea
                value={reason}
                onChange={e => setReason(e.target.value)}
                placeholder="Describe your symptoms or reason for visit..."
                rows={3}
                className="input resize-none"
              />
            </div>

            {/* Fee */}
            <div className="flex justify-between text-sm mb-5 bg-slate-50 rounded-xl p-3">
              <span className="text-slate-500">Consultation Fee</span>
              <span className="font-bold text-primary-600">${doctor.fees}</span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowBooking(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleBook}
                disabled={!selectedSlot || !selectedDate || bookMutation.isPending}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                {bookMutation.isPending ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Calendar className="w-4 h-4" />
                    Confirm
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}