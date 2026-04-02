import bcrypt                    from "bcryptjs"
import { UserRepository }        from "../repositories/user.repository"
import { DoctorRepository }      from "../repositories/doctor.repository"
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt"
import { AppError }              from "../utils/response"
import { Role }                  from "@prisma/client"

const userRepo   = new UserRepository()
const doctorRepo = new DoctorRepository()

export class AuthService {
  async register(data: { name: string; email: string; password: string; role: Role; phone?: string }) {
    const exists = await userRepo.findByEmail(data.email)
    if (exists) throw new AppError("Email already registered", 409)

    const hashedPassword = await bcrypt.hash(data.password, 12)
    const user = await userRepo.create({ ...data, password: hashedPassword })

    if (data.role === "DOCTOR") {
      await doctorRepo.create(user.id)
    }

    const tokens = this.generateTokens(user.id, user.role)
    await userRepo.updateRefreshToken(user.id, tokens.refreshToken)

    return {
      user:   { id: user.id, name: user.name, email: user.email, role: user.role },
      ...tokens,
    }
  }

  async login(email: string, password: string) {
    const user = await userRepo.findByEmail(email)
    if (!user) throw new AppError("Invalid credentials", 401)

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) throw new AppError("Invalid credentials", 401)

    if (!user.isActive) throw new AppError("Account deactivated", 403)

    const tokens = this.generateTokens(user.id, user.role)
    await userRepo.updateRefreshToken(user.id, tokens.refreshToken)

    return {
      user: { id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar },
      ...tokens,
    }
  }

  async refresh(token: string) {
    verifyRefreshToken(token)
    const user = await userRepo.findByRefreshToken(token)
    if (!user) throw new AppError("Invalid refresh token", 401)

    const tokens = this.generateTokens(user.id, user.role)
    await userRepo.updateRefreshToken(user.id, tokens.refreshToken)
    return tokens
  }

  async logout(userId: string) {
    await userRepo.updateRefreshToken(userId, null)
    return { message: "Logged out successfully" }
  }

  async getMe(userId: string) {
    const user = await userRepo.findById(userId)
    if (!user) throw new AppError("User not found", 404)
    return user
  }

  private generateTokens(userId: string, role: Role) {
    return {
      accessToken:  generateAccessToken({ userId, role }),
      refreshToken: generateRefreshToken({ userId, role }),
    }
  }
}