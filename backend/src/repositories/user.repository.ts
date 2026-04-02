import { prisma } from "../config/db"
import { Role } from "@prisma/client"

export class UserRepository {
  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } })
  }

  async findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: {
        id: true, name: true, email: true,
        role: true, phone: true, avatar: true,
        isActive: true, createdAt: true,
      }
    })
  }

  async create(data: {
    name: string; email: string; password: string
    role: Role; phone?: string
  }) {
    return prisma.user.create({ data })
  }

  async updateRefreshToken(userId: string, token: string | null) {
    return prisma.user.update({
      where: { id: userId },
      data:  { refreshToken: token }
    })
  }

  async findByRefreshToken(token: string) {
    return prisma.user.findFirst({ where: { refreshToken: token } })
  }

  async findAll(page: number, limit: number) {
    const skip = (page - 1) * limit
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        skip, take: limit,
        orderBy: { createdAt: "desc" },
        select: {
          id: true, name: true, email: true,
          role: true, isActive: true, createdAt: true
        }
      }),
      prisma.user.count(),
    ])
    return { users, total, pages: Math.ceil(total / limit) }
  }

  async toggleActive(userId: string, isActive: boolean) {
    return prisma.user.update({ where: { id: userId }, data: { isActive } })
  }
}