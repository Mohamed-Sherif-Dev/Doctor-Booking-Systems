import { prisma } from "../config/db"
import { DayOfWeek } from "@prisma/client"

export class DoctorRepository {
  async create(userId: string) {
    return prisma.doctor.create({
      data: {
        userId,
        specialization: "",
        bio:            "",
        experience:     0,
        fees:           0,
        education:      "",
        address:        "",
      }
    })
  }

  async findByUserId(userId: string) {
    return prisma.doctor.findUnique({
      where: { userId },
      include: { timeSlots: true, user: { select: { name: true, email: true, avatar: true } } }
    })
  }

  async findById(id: string) {
    return prisma.doctor.findUnique({
      where: { id },
      include: {
        timeSlots: { orderBy: { day: "asc" } },
        user: { select: { name: true, email: true, phone: true, avatar: true } }
      }
    })
  }

  async update(id: string, data: any) {
    return prisma.doctor.update({ where: { id }, data })
  }

  async findAll(query: {
    page?: string; limit?: string
    specialization?: string; search?: string
    minFee?: string; maxFee?: string; available?: string
  }) {
    const page  = Number(query.page)  || 1
    const limit = Number(query.limit) || 10
    const skip  = (page - 1) * limit

    const where: any = { isApproved: true }

    if (query.available === "true") where.isAvailable = true
    if (query.specialization) {
      where.specialization = { contains: query.specialization, mode: "insensitive" }
    }
    if (query.minFee || query.maxFee) {
      where.fees = {}
      if (query.minFee) where.fees.gte = Number(query.minFee)
      if (query.maxFee) where.fees.lte = Number(query.maxFee)
    }
    if (query.search) {
      where.OR = [
        { specialization: { contains: query.search, mode: "insensitive" } },
        { bio:            { contains: query.search, mode: "insensitive" } },
        { user: { name:  { contains: query.search, mode: "insensitive" } } },
      ]
    }

    const [doctors, total] = await Promise.all([
      prisma.doctor.findMany({
        where, skip, take: limit,
        orderBy: [{ rating: "desc" }, { createdAt: "desc" }],
        include: {
          user:      { select: { name: true, email: true, avatar: true } },
          timeSlots: { where: { isBooked: false }, orderBy: { day: "asc" } },
        }
      }),
      prisma.doctor.count({ where }),
    ])

    return { doctors, total, page, pages: Math.ceil(total / limit) }
  }

  async updateTimeSlots(doctorId: string, slots: { day: DayOfWeek; startTime: string; endTime: string }[]) {
    // Delete existing slots and create new ones
    await prisma.timeSlot.deleteMany({ where: { doctorId } })
    return prisma.timeSlot.createMany({
      data: slots.map(s => ({ ...s, doctorId }))
    })
  }

  async markSlotBooked(slotId: string, isBooked: boolean) {
    return prisma.timeSlot.update({ where: { id: slotId }, data: { isBooked } })
  }

  async findAllForAdmin(page: number, limit: number) {
    const skip = (page - 1) * limit
    const [doctors, total] = await Promise.all([
      prisma.doctor.findMany({
        skip, take: limit,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, email: true } } }
      }),
      prisma.doctor.count(),
    ])
    return { doctors, total, pages: Math.ceil(total / limit) }
  }

  async approve(id: string, isApproved: boolean) {
    return prisma.doctor.update({ where: { id }, data: { isApproved } })
  }
}