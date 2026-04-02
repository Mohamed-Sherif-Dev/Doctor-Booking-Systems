import { DoctorRepository } from "../repositories/doctor.repository"
import { AppError } from "../utils/response"
import { DayOfWeek } from "@prisma/client"
import cloudinary from "../config/cloudinary"

const doctorRepo = new DoctorRepository()

export class DoctorService {
  async getProfile(userId: string) {
    const doctor = await doctorRepo.findByUserId(userId)
    if (!doctor) throw new AppError("Doctor profile not found", 404)
    return doctor
  }

  async updateProfile(userId: string, data: {
    specialization?: string; bio?: string; experience?: number
    fees?: number; education?: string; address?: string
  }) {
    const doctor = await doctorRepo.findByUserId(userId)
    if (!doctor) throw new AppError("Doctor profile not found", 404)

    return doctorRepo.update(doctor.id, data)
  }

  async uploadImage(userId: string, file: Express.Multer.File) {
    const doctor = await doctorRepo.findByUserId(userId)
    if (!doctor) throw new AppError("Doctor profile not found", 404)

    // Delete old image
    if (doctor.imagePublicId) {
      await cloudinary.uploader.destroy(doctor.imagePublicId)
    }

    return doctorRepo.update(doctor.id, {
      image:        file.path,
      imagePublicId: (file as any).filename,
    })
  }

  async setTimeSlots(userId: string, slots: { day: DayOfWeek; startTime: string; endTime: string }[]) {
    const doctor = await doctorRepo.findByUserId(userId)
    if (!doctor) throw new AppError("Doctor profile not found", 404)

    // Validate no overlapping slots for same day
    const daySlots: Record<string, { start: number; end: number }[]> = {}
    for (const slot of slots) {
      if (!daySlots[slot.day]) daySlots[slot.day] = []
      const start = this.timeToMinutes(slot.startTime)
      const end   = this.timeToMinutes(slot.endTime)
      if (end <= start) throw new AppError(`Invalid time range for ${slot.day}`, 400)
      for (const existing of daySlots[slot.day]) {
        if (start < existing.end && end > existing.start) {
          throw new AppError(`Overlapping slots on ${slot.day}`, 400)
        }
      }
      daySlots[slot.day].push({ start, end })
    }

    await doctorRepo.updateTimeSlots(doctor.id, slots)
    return doctorRepo.findByUserId(userId)
  }

  async getDoctors(query: any) {
    return doctorRepo.findAll(query)
  }

  async getDoctorById(id: string) {
    const doctor = await doctorRepo.findById(id)
    if (!doctor) throw new AppError("Doctor not found", 404)
    return doctor
  }

  private timeToMinutes(time: string): number {
    const [h, m] = time.split(":").map(Number)
    return h * 60 + m
  }
}