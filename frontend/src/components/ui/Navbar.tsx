"use client"

import { useState }     from "react"
import Link             from "next/link"
import { usePathname }  from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Stethoscope, Menu, X, Bell,
  User, LogOut, ChevronDown, LayoutDashboard
} from "lucide-react"
import { useAuthStore } from "@/store/authStore"
import { useLogout }    from "@/hook/useAuth"
import { cn }           from "@/lib/utils"

export default function Navbar() {
  const pathname  = usePathname()
  const user      = useAuthStore(s => s.user)
  const logout    = useLogout()
  const [menu,    setMenu]    = useState(false)
  const [dropdown, setDropdown] = useState(false)

  const NAV = [
    { label: "Find Doctors", href: "/doctors" },
    { label: "How it Works", href: "/#how-it-works" },
    { label: "About",        href: "/#about" },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">
            Doctor<span className="text-primary-500">Book</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {NAV.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors",
                pathname === item.href
                  ? "text-primary-600"
                  : "text-slate-600 hover:text-primary-600"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* Dashboard */}
              <Link
                href={user.role === "PATIENT" ? "/dashboard" : user.role === "DOCTOR" ? "/doctors/dashboard" : "/admin/dashboard"}
                className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setDropdown(!dropdown)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                  ) : (
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-700 font-bold text-sm">
                        {user.name[0].toUpperCase()}
                      </span>
                    </div>
                  )}
                  <span className="hidden md:block text-sm font-medium">
                    {user.name.split(" ")[0]}
                  </span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                <AnimatePresence>
                  {dropdown && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute right-0 top-12 w-48 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden"
                    >
                      <div className="p-2">
                        <div className="px-3 py-2 border-b border-slate-100 mb-1">
                          <p className="text-sm font-semibold">{user.name}</p>
                          <p className="text-xs text-slate-400">{user.role}</p>
                        </div>
                        <Link
                          href="/doctors/profile"
                          onClick={() => setDropdown(false)}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                          <User className="w-4 h-4" />
                          Profile
                        </Link>
                        <button
                          onClick={() => { logout(); setDropdown(false) }}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login"
                className="text-sm font-medium text-slate-600 hover:text-primary-600 px-4 py-2 transition-colors">
                Sign In
              </Link>
              <Link href="/register"
                className="btn-primary text-sm">
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile menu */}
          <button
            onClick={() => setMenu(!menu)}
            className="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            {menu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-slate-100 md:hidden"
          >
            <div className="p-4 space-y-1">
              {NAV.map(item => (
                <Link key={item.href} href={item.href}
                  onClick={() => setMenu(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm text-slate-600 hover:bg-slate-50 hover:text-primary-600 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              {!user && (
                <div className="flex gap-2 pt-2">
                  <Link href="/login"   className="flex-1 btn-secondary text-center text-sm">Sign In</Link>
                  <Link href="/register" className="flex-1 btn-primary text-center text-sm">Register</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}