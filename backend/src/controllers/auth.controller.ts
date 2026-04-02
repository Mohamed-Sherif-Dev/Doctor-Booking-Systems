import { Request, Response, NextFunction } from "express"
import { AuthService }    from "../services/auth.service"
import { registerSchema, loginSchema, refreshSchema } from "../validations/auth.validation"
import { sendSuccess }    from "../utils/response"
import { AuthRequest }    from "../types"

const authService = new AuthService()

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data   = registerSchema.parse(req.body)
    const result = await authService.register(data)
    sendSuccess(res, result, "Registration successful", 201)
  } catch (err) { next(err) }
}

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = loginSchema.parse(req.body)
    const result = await authService.login(email, password)
    sendSuccess(res, result, "Login successful")
  } catch (err) { next(err) }
}

export const refresh = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = refreshSchema.parse(req.body)
    const tokens = await authService.refresh(refreshToken)
    sendSuccess(res, tokens, "Token refreshed")
  } catch (err) { next(err) }
}

export const logout = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    await authService.logout(req.user!.userId)
    sendSuccess(res, null, "Logged out successfully")
  } catch (err) { next(err) }
}

export const getMe = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const user = await authService.getMe(req.user!.userId)
    sendSuccess(res, user)
  } catch (err) { next(err) }
}