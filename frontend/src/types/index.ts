export type Role = "PATIENT" | "DOCTOR" | "ADMIN"

export type AppointmentStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED"

export type DayOfWeek = "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY"

export interface User {
  id:        string
  name:      string
  email:     string
  role:      Role
  phone?:    string
  avatar?:   string
  isActive:  boolean
  createdAt: string
}

export interface TimeSlot {
  id:        string
  day:       DayOfWeek
  startTime: string
  endTime:   string
  isBooked:  boolean
}

export interface Doctor {
  id:             string
  userId:         string
  specialization: string
  bio:            string
  experience:     number
  fees:           number
  image?:         string
  education:      string
  address:        string
  isAvailable:    boolean
  isApproved:     boolean
  rating:         number
  reviewCount:    number
  timeSlots:      TimeSlot[]
  user:           { name: string; email: string; avatar?: string }
  createdAt:      string
}

export interface Appointment {
  id:        string
  patientId: string
  doctorId:  string
  slotId:    string
  date:      string
  startTime: string
  endTime:   string
  status:    AppointmentStatus
  reason?:   string
  notes?:    string
  fees:      number
  patient?:  { name: string; email: string; phone?: string; avatar?: string }
  doctor?:   Doctor
  slot?:     TimeSlot
  createdAt: string
}

export interface AuthResponse {
  user:         User
  accessToken:  string
  refreshToken: string
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data:    T
}

export interface PaginatedResponse<T> {
  data:  T[]
  total: number
  page:  number
  pages: number
}