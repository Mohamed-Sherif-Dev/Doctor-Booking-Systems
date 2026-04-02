import { Response, NextFunction } from "express"
import { verifyAccessToken }      from "../utils/jwt"
import { AppError }               from "../utils/response"
import { AuthRequest }            from "../types"

export const protect = (
  req:  AuthRequest,
  res:  Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]
    if (!token) throw new AppError("Not authenticated", 401)
    const decoded = verifyAccessToken(token)
    req.user = { userId: decoded.userId, role: decoded.role }
    next()
  } catch {
    next(new AppError("Invalid or expired token", 401))
  }
}