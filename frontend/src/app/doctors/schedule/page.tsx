"use client"

import { useState, useEffect } from "react"
import { motion }              from "framer-motion"
import { Plus, Trash2, Save, Clock } from "lucide-react"
import Navbar                  from "@/components/ui/Navbar"
import { useMyDoctorProfile, useSetTimeSlots } from "@/hook/useDoctors"
import { DAYS, formatTime, cn } from "@/lib/utils"
import { DayOfWeek }           from "@/types"

type Slot = { day: DayOfWeek; startTime: string; endTime: string }

export default function SchedulePage() {
  const { data: profile } = useMyDoctorProfile()
  const setSlotsMutation  = useSetTimeSlots()
  const [slots, setSlots] = useState<Slot[]>([])

  useEffect(() => {
    if (profile?.timeSlots) {
      setSlots(profile.timeSlots.map(s => ({
        day:       s.day as DayOfWeek,
        startTime: s.startTime,
        endTime:   s.endTime,
      })))
    }
  }, [profile])

  function addSlot(day: DayOfWeek) {
    setSlots(prev => [...prev, { day, startTime: "09:00", endTime: "10:00" }])
  }

  function removeSlot(index: number) {
    setSlots(prev => prev.filter((_, i) => i !== index))
  }

  function updateSlot(index: number, field: "startTime" | "endTime", value: string) {
    setSlots(prev => prev.map((s, i) => i === index ? { ...s, [field]: value } : s))
  }

  function handleSave() {
    setSlotsMutation.mutate(slots)
  }

  const slotsByDay = DAYS.reduce((acc, { value }) => {
    acc[value] = slots.filter(s => s.day === value)
    return acc
  }, {} as Record<string, Slot[]>)

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-5 py-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <div>
            <h1 className="text-2xl font-bold">Manage Schedule</h1>
            <p className="text-slate-400 text-sm mt-0.5">Set your available time slots</p>
          </div>
          <button
            onClick={handleSave}
            disabled={setSlotsMutation.isPending}
            className="btn-primary flex items-center gap-2"
          >
            {setSlotsMutation.isPending ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <><Save className="w-4 h-4" />Save Schedule</>
            )}
          </button>
        </motion.div>

        <div className="space-y-4">
          {DAYS.map(({ value, label }, i) => (
            <motion.div
              key={value}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">{label}</h3>
                <button
                  onClick={() => addSlot(value as DayOfWeek)}
                  className="flex items-center gap-1.5 text-xs text-primary-600 hover:text-primary-700 font-medium"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Slot
                </button>
              </div>

              {slotsByDay[value].length === 0 ? (
                <p className="text-xs text-slate-400 italic">No slots — click Add Slot</p>
              ) : (
                <div className="space-y-2">
                  {slotsByDay[value].map((slot, slotI) => {
                    const globalIndex = slots.findIndex(
                      (s, idx) => s.day === value &&
                        slots.filter((ss, ii) => ss.day === value && ii < idx).length === slotI
                    )
                    return (
                      <div key={slotI} className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type="time"
                          value={slot.startTime}
                          onChange={e => updateSlot(globalIndex, "startTime", e.target.value)}
                          className="input py-2 text-sm"
                        />
                        <span className="text-slate-400 text-sm">to</span>
                        <input
                          type="time"
                          value={slot.endTime}
                          onChange={e => updateSlot(globalIndex, "endTime", e.target.value)}
                          className="input py-2 text-sm"
                        />
                        <button
                          onClick={() => removeSlot(globalIndex)}
                          className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )
                  })}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}