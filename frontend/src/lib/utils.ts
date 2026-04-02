import { clsx, type ClassValue } from "clsx"
import { twMerge }               from "tailwind-merge"
import { AppointmentStatus }     from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    weekday: "short", year: "numeric", month: "short", day: "numeric"
  })
}

export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number)
  const period = h >= 12 ? "PM" : "AM"
  const hour   = h % 12 || 12
  return `${hour}:${m.toString().padStart(2, "0")} ${period}`
}

export const STATUS_CONFIG: Record<AppointmentStatus, {
  label: string; color: string; bg: string; border: string
}> = {
  PENDING:   { label: "Pending",   color: "text-yellow-700", bg: "bg-yellow-50",  border: "border-yellow-200" },
  CONFIRMED: { label: "Confirmed", color: "text-green-700",  bg: "bg-green-50",   border: "border-green-200"  },
  CANCELLED: { label: "Cancelled", color: "text-red-700",    bg: "bg-red-50",     border: "border-red-200"    },
  COMPLETED: { label: "Completed", color: "text-blue-700",   bg: "bg-blue-50",    border: "border-blue-200"   },
}

export const SPECIALIZATIONS = [
  "General Physician", "Cardiologist", "Dermatologist",
  "Neurologist", "Orthopedist", "Pediatrician",
  "Psychiatrist", "Gynecologist", "Ophthalmologist",
  "ENT Specialist", "Dentist", "Urologist",
]

export const DAYS: { value: string; label: string }[] = [
  { value: "MONDAY",    label: "Monday"    },
  { value: "TUESDAY",   label: "Tuesday"   },
  { value: "WEDNESDAY", label: "Wednesday" },
  { value: "THURSDAY",  label: "Thursday"  },
  { value: "FRIDAY",    label: "Friday"    },
  { value: "SATURDAY",  label: "Saturday"  },
  { value: "SUNDAY",    label: "Sunday"    },
]