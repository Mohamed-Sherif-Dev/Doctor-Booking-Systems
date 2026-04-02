"use client"

import { useState, useEffect } from "react"
import { motion }              from "framer-motion"
import { Save, Upload }        from "lucide-react"
import Navbar                  from "@/components/ui/Navbar"
import { useMyDoctorProfile, useUpdateDoctorProfile } from "@/hook/useDoctors"
import { SPECIALIZATIONS }     from "@/lib/utils"

export default function DoctorProfilePage() {
  const { data: profile, isLoading } = useMyDoctorProfile()
  const updateMutation = useUpdateDoctorProfile()

  const [form, setForm] = useState({
    specialization: "", bio: "", experience: 0,
    fees: 0, education: "", address: "",
  })

  useEffect(() => {
    if (profile) {
      setForm({
        specialization: profile.specialization || "",
        bio:            profile.bio            || "",
        experience:     profile.experience     || 0,
        fees:           profile.fees           || 0,
        education:      profile.education      || "",
        address:        profile.address        || "",
      })
    }
  }, [profile])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    updateMutation.mutate(form)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-5 py-8">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold">Doctor Profile</h1>
          <p className="text-slate-400 text-sm mt-0.5">Complete your profile to get approved</p>
        </motion.div>

        {isLoading ? (
          <div className="card p-8 animate-pulse space-y-4">
            {[...Array(6)].map((_, i) => <div key={i} className="h-10 bg-slate-200 rounded-xl" />)}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card p-8 space-y-5">

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Specialization *</label>
              <select
                value={form.specialization}
                onChange={e => setForm({ ...form, specialization: e.target.value })}
                required
                className="input"
              >
                <option value="">Select specialization</option>
                {SPECIALIZATIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Bio *</label>
              <textarea
                value={form.bio}
                onChange={e => setForm({ ...form, bio: e.target.value })}
                placeholder="Tell patients about yourself, your expertise..."
                rows={4}
                required
                className="input resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Experience (years) *</label>
                <input
                  type="number"
                  value={form.experience}
                  onChange={e => setForm({ ...form, experience: Number(e.target.value) })}
                  min={0} max={60}
                  required
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Consultation Fee ($) *</label>
                <input
                  type="number"
                  value={form.fees}
                  onChange={e => setForm({ ...form, fees: Number(e.target.value) })}
                  min={0}
                  required
                  className="input"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Education *</label>
              <input
                type="text"
                value={form.education}
                onChange={e => setForm({ ...form, education: e.target.value })}
                placeholder="e.g. MBBS, Cairo University"
                required
                className="input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Clinic Address *</label>
              <input
                type="text"
                value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })}
                placeholder="e.g. 123 Medical St, Cairo"
                required
                className="input"
              />
            </div>

            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {updateMutation.isPending ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><Save className="w-4 h-4" />Save Profile</>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}