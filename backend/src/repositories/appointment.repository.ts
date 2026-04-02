import { prisma } from "../config/db"
import { AppointmentStatus } from "@prisma/client"

export class AppointmentRepository {
  async create(data: {
    patientId: string; doctorId: string; slotId: string
    date: Date; startTime: string; endTime: string
    reason?: string; fees: number
  }) {
    return prisma.appointment.create({
      data,
      include: {
        patient: { select: { name: true, email: true } },
        doctor:  { include: { user: { select: { name: true } } } },
        slot:    true,
      }
    })
  }

  async checkConflict(doctorId: string, date: Date, slotId: string) {
    return prisma.appointment.findFirst({
      where: {
        doctorId, slotId,
        date,
        status: { in: ["PENDING", "CONFIRMED"] }
      }
    })
  }

  async findById(id: string) {
    return prisma.appointment.findUnique({
      where: { id },
      include: {
        patient: { select: { name: true, email: true, phone: true, avatar: true } },
        doctor:  { include: { user: { select: { name: true, avatar: true } } } },
        slot:    true,
      }
    })
  }

  async findByPatient(patientId: string, page: number, limit: number) {
    const skip = (page - 1) * limit
    const [appointments, total] = await Promise.all([
      prisma.appointment.findMany({
        where: { patientId },
        skip, take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          doctor: { include: { user: { select: { name: true, avatar: true } } } },
          slot:   true,
        }
      }),
      prisma.appointment.count({ where: { patientId } }),
    ])
    return { appointments, total, pages: Math.ceil(total / limit) }
  }

  async findByDoctor(doctorId: string, status?: AppointmentStatus) {
    return prisma.appointment.findMany({
      where: { doctorId, ...(status && { status }) },
      orderBy: [{ date: "asc" }, { startTime: "asc" }],
      include: {
        patient: { select: { name: true, email: true, phone: true, avatar: true } },
        slot:    true,
      }
    })
  }

  async updateStatus(id: string, status: AppointmentStatus, notes?: string) {
    return prisma.appointment.update({
      where: { id },
      data:  { status, ...(notes && { notes }) }
    })
  }

  async getStats() {
    const [total, byStatus, revenue] = await Promise.all([
      prisma.appointment.count(),
      prisma.appointment.groupBy({
        by:      ["status"],
        _count:  { id: true },
      }),
      prisma.appointment.aggregate({
        where:   { status: { in: ["CONFIRMED", "COMPLETED"] } },
        _sum:    { fees: true },
      }),
    ])
    return { total, byStatus, totalRevenue: revenue._sum.fees || 0 }
  }
}