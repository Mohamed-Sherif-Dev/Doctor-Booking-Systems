import { Request } from "express"
import { Role }    from "@prisma/client"

export interface JwtPayload {
  userId: string
  role:   Role
}

export interface AuthRequest<T = any> extends Request {
  user?: {
    userId: string
    role:   Role
  }
}

export interface PaginationQuery {
  page?:  string
  limit?: string
}

export interface DoctorQuery extends PaginationQuery {
  specialization?: string
  search?:         string
  minFee?:         string
  maxFee?:         string
  available?:      string
}