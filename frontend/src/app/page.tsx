"use client"

import { motion } from "framer-motion"
import Link       from "next/link"
import {
  Stethoscope, Search, Calendar, Shield,
  Star, ArrowRight, CheckCircle, Heart,
  Brain, Eye, Bone, Baby
} from "lucide-react"
import Navbar from "@/components/ui/Navbar"

const SPECIALIZATIONS = [
  { icon: Heart,  label: "Cardiologist",   color: "text-red-500",    bg: "bg-red-50"    },
  { icon: Brain,  label: "Neurologist",    color: "text-purple-500", bg: "bg-purple-50" },
  { icon: Eye,    label: "Ophthalmologist",color: "text-blue-500",   bg: "bg-blue-50"   },
  { icon: Bone,   label: "Orthopedist",    color: "text-orange-500", bg: "bg-orange-50" },
  { icon: Baby,   label: "Pediatrician",   color: "text-pink-500",   bg: "bg-pink-50"   },
  { icon: Stethoscope, label: "General Physician", color: "text-green-500", bg: "bg-green-50" },
]

const STEPS = [
  { step: "01", title: "Search Doctor",    desc: "Browse doctors by specialization, location, or name" },
  { step: "02", title: "View Profile",     desc: "Check doctor details, ratings, fees and availability" },
  { step: "03", title: "Book Appointment", desc: "Select a time slot and confirm your booking instantly" },
  { step: "04", title: "Get Treated",      desc: "Visit the doctor and receive quality healthcare" },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-blue-600 text-white">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
        />
        <div className="relative max-w-6xl mx-auto px-5 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full text-sm mb-6"
          >
            <CheckCircle className="w-4 h-4" />
            Trusted by 50,000+ patients
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Book a Doctor
            <span className="block text-blue-200">Appointment</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto"
          >
            Find verified doctors, check availability, and book appointments online in minutes.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-10"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search doctors, specializations..."
                className="w-full bg-white text-slate-900 pl-12 pr-4 py-4 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg"
              />
            </div>
            <Link
              href="/doctors"
              className="flex items-center justify-center gap-2 bg-white text-primary-600 font-bold px-8 py-4 rounded-2xl hover:shadow-xl transition-all hover:scale-105"
            >
              Find Doctors
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-10 text-blue-100"
          >
            {[
              { value: "500+", label: "Doctors"     },
              { value: "50K+", label: "Patients"    },
              { value: "20+",  label: "Specialties" },
              { value: "4.9",  label: "Rating"      },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="text-xs">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Specializations */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <h2 className="text-3xl font-bold text-center mb-3">Browse by Specialization</h2>
        <p className="text-slate-400 text-center mb-10">Find the right specialist for your needs</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {SPECIALIZATIONS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <Link href={`/doctors?specialization=${s.label}`}>
                <div className="card p-5 text-center hover:border-primary-300 hover:shadow-md transition-all cursor-pointer">
                  <div className={`w-12 h-12 ${s.bg} rounded-2xl flex items-center justify-center mx-auto mb-3`}>
                    <s.icon className={`w-6 h-6 ${s.color}`} />
                  </div>
                  <p className="text-sm font-semibold text-slate-700">{s.label}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-5">
          <h2 className="text-3xl font-bold text-center mb-3">How It Works</h2>
          <p className="text-slate-400 text-center mb-12">Book your appointment in 4 simple steps</p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center relative"
              >
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-full h-px bg-primary-100" />
                )}
                <div className="w-16 h-16 bg-primary-50 border-2 border-primary-200 rounded-2xl flex items-center justify-center mx-auto mb-4 relative z-10">
                  <span className="text-primary-600 font-bold text-lg">{step.step}</span>
                </div>
                <h3 className="font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-5 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-500 to-blue-600 rounded-3xl p-12 text-white"
        >
          <Stethoscope className="w-14 h-14 mx-auto mb-5 opacity-80" />
          <h2 className="text-3xl font-bold mb-3">Ready to see a doctor?</h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto">
            Join thousands of patients who book appointments with top doctors every day.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/register"
              className="bg-white text-primary-600 font-bold px-8 py-3.5 rounded-2xl hover:shadow-xl transition-all hover:scale-105"
            >
              Book Appointment
            </Link>
            <Link
              href="/register?role=DOCTOR"
              className="bg-white/20 backdrop-blur text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-white/30 transition-all border border-white/30"
            >
              Join as Doctor
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 px-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-primary-500" />
            <span className="font-bold text-slate-700">DoctorBook</span>
          </div>
          <p>Built by Mohammed Sherif</p>
        </div>
      </footer>
    </div>
  )
}