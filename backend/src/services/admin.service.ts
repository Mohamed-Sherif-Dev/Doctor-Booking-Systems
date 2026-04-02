import { UserRepository }        from "../repositories/user.repository"
import { DoctorRepository }      from "../repositories/doctor.repository"
import { AppointmentRepository } from "../repositories/appointment.repository"
import { AppError }              from "../utils/response"

const userRepo        = new UserRepository()
const doctorRepo      = new DoctorRepository()
const appointmentRepo = new AppointmentRepository()

export class AdminService {
  async getUsers(page = 1, limit = 10) {
    return userRepo.findAll(page, limit)
  }

  async getDoctors(page = 1, limit = 10) {
    return doctorRepo.findAllForAdmin(page, limit)
  }

  async approveDoctor(doctorId: string, isApproved: boolean) {
    const doctor = await doctorRepo.findById(doctorId)
    if (!doctor) throw new AppError("Doctor not found", 404)
    return doctorRepo.approve(doctorId, isApproved)
  }

  async toggleUserActive(userId: string, isActive: boolean) {
    return userRepo.toggleActive(userId, isActive)
  }

  async getStats() {
    const [appointmentStats, userStats] = await Promise.all([
      appointmentRepo.getStats(),
      userRepo.findAll(1, 1),
    ])
    return { appointmentStats, totalUsers: userStats.total }
  }
}