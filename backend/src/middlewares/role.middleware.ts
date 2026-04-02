import { Response, NextFunction } from "express"
import { AppError }               from "../utils/response"
import { AuthRequest }            from "../types"
import { Role }                   from "@prisma/client"

export const authorize = (...roles: Role[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError("Not authorized", 403))
    }
    next()
  }
}