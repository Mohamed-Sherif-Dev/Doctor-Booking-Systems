"use client"

import { useState }      from "react"
import { motion }        from "framer-motion"
import { Search, Filter, SlidersHorizontal, X } from "lucide-react"
import Navbar            from "@/components/ui/Navbar"
import DoctorCard        from "@/components/ui/DoctorCard"
import { DoctorCardSkeleton } from "@/components/ui/Skeleton"
import { useDoctors }    from "@/hook/useDoctors"
import { SPECIALIZATIONS } from "@/lib/utils"
import { cn }            from "@/lib/utils"

export default function DoctorsPage() {
  const [search,         setSearch]         = useState("")
  const [specialization, setSpecialization] = useState("")
  const [available,      setAvailable]      = useState(false)
  const [page,           setPage]           = useState(1)
  const [showFilters,    setShowFilters]    = useState(false)

  const { data, isLoading } = useDoctors({
    search: search || undefined,
    specialization: specialization || undefined,
    available: available || undefined,
    page,
    limit: 12,
  })

  const doctors = data?.doctors || []
  const pages   = data?.pages   || 1
  const total   = data?.total   || 0

  function clearFilters() {
    setSearch("")
    setSpecialization("")
    setAvailable(false)
    setPage(1)
  }

  const hasFilters = search || specialization || available

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 py-8">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold mb-1">Find a Doctor</h1>
            <p className="text-slate-400 text-sm">{total} doctors available</p>
          </motion.div>

          {/* Search + Filter */}
          <div className="flex gap-3 mt-5 flex-col sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search by name or specialization..."
                className="input pl-11"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-2 px-5 py-3 rounded-xl border font-medium text-sm transition-all",
                showFilters || hasFilters
                  ? "border-primary-400 bg-primary-50 text-primary-600"
                  : "border-slate-200 bg-white text-slate-600 hover:border-primary-300"
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {hasFilters && (
                <span className="w-5 h-5 bg-primary-500 text-white rounded-full text-xs flex items-center justify-center">
                  !
                </span>
              )}
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 space-y-4"
            >
              {/* Specializations */}
              <div>
                <p className="text-sm font-medium text-slate-600 mb-2">Specialization</p>
                <div className="flex flex-wrap gap-2">
                  {SPECIALIZATIONS.map(s => (
                    <button
                      key={s}
                      onClick={() => { setSpecialization(specialization === s ? "" : s); setPage(1) }}
                      className={cn(
                        "px-3 py-1.5 rounded-xl text-xs font-medium border transition-all",
                        specialization === s
                          ? "bg-primary-500 text-white border-primary-500"
                          : "bg-white text-slate-600 border-slate-200 hover:border-primary-300"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Available */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setAvailable(!available)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all",
                    available
                      ? "bg-green-50 border-green-300 text-green-700"
                      : "bg-white border-slate-200 text-slate-600"
                  )}
                >
                  <div className={cn(
                    "w-4 h-4 rounded-full border-2",
                    available ? "bg-green-500 border-green-500" : "border-slate-300"
                  )} />
                  Available Today
                </button>

                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    Clear filters
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="max-w-7xl mx-auto px-5 py-8">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => <DoctorCardSkeleton key={i} />)}
          </div>
        ) : doctors.length === 0 ? (
          <div className="text-center py-20">
            <Search className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 text-lg mb-2">No doctors found</p>
            <p className="text-slate-400 text-sm mb-4">Try adjusting your search or filters</p>
            <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {doctors.map((doctor: any, i: number) => (
                <DoctorCard key={doctor.id} doctor={doctor} index={i} />
              ))}
            </div>

            {/* Pagination */}
            {pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="btn-secondary text-sm disabled:opacity-40"
                >
                  Previous
                </button>
                {Array.from({ length: Math.min(5, pages) }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={cn(
                      "w-10 h-10 rounded-xl text-sm font-medium transition-all",
                      page === p
                        ? "bg-primary-500 text-white"
                        : "btn-secondary"
                    )}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage(Math.min(pages, page + 1))}
                  disabled={page === pages}
                  className="btn-secondary text-sm disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}