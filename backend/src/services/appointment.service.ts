import { AppointmentRepository } from "../repositories/appointment.repository"
import { DoctorRepository }      from "../repositories/doctor.repository"
import { AppError }              from "../utils/response"
import { AppointmentStatus }     from "@prisma/client"

const appointmentRepo = new AppointmentRepository()
const doctorRepo      = new DoctorRepository()

export class AppointmentService {
  async book(patientId: string, data: {
    doctorId: string; slotId: string; date: string; reason?: string
  }) {
    const doctor = await doctorRepo.findById(data.doctorId)
    if (!doctor)          throw new AppError("Doctor not found", 404)
    if (!doctor.isAvailable) throw new AppError("Doctor not available", 400)

    const slot = doctor.timeSlots.find(s => s.id === data.slotId)
    if (!slot)       throw new AppError("Slot not found", 404)
    if (slot.isBooked) throw new AppError("Slot already booked", 409)

    const date     = new Date(data.date)
    const conflict = await appointmentRepo.checkConflict(data.doctorId, date, data.slotId)
    if (conflict) throw new AppError("Slot already booked", 409)

    const appointment = await appointmentRepo.create({
      patientId,
      doctorId:  data.doctorId,
      slotId:    data.slotId,
      date,
      startTime: slot.startTime,
      endTime:   slot.endTime,
      reason:    data.reason,
      fees:      doctor.fees,
    })

    await doctorRepo.markSlotBooked(data.slotId, true)
    return appointment
  }

  async cancel(appointmentId: string, userId: string, role: string) {
    const appointment = await appointmentRepo.findById(appointmentId)
    if (!appointment) throw new AppError("Appointment not found", 404)

    const isPatient = appointment.patientId === userId
    const isAdmin   = role === "ADMIN"

    if (!isPatient && !isAdmin) throw new AppError("Not authorized", 403)
    if (appointment.status === "CANCELLED") throw new AppError("Already cancelled", 400)

    await doctorRepo.markSlotBooked(appointment.slotId, false)
    return appointmentRepo.updateStatus(appointmentId, "CANCELLED")
  }

  async updateStatus(appointmentId: string, doctorUserId: string, status: AppointmentStatus, notes?: string) {
    const appointment = await appointmentRepo.findById(appointmentId)
    if (!appointment) throw new AppError("Appointment not found", 404)

    const doctor = await doctorRepo.findByUserId(doctorUserId)
    if (!doctor || doctor.id !== appointment.doctorId) {
      throw new AppError("Not authorized", 403)
    }

    return appointmentRepo.updateStatus(appointmentId, status, notes)
  }

  async getPatientAppointments(patientId: string, page = 1, limit = 10) {
    return appointmentRepo.findByPatient(patientId, page, limit)
  }

  async getDoctorAppointments(doctorUserId: string, status?: AppointmentStatus) {
    const doctor = await doctorRepo.findByUserId(doctorUserId)
    if (!doctor) throw new AppError("Doctor profile not found", 404)
    return appointmentRepo.findByDoctor(doctor.id, status)
  }
}