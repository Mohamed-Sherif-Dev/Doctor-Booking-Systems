import { Request, Response, NextFunction } from "express"

export const errorHandler = (
  err:  any,
  req:  Request,
  res:  Response,
  next: NextFunction
) => {
  let statusCode = err.statusCode || 500
  let message    = err.message    || "Internal server error"

  // Prisma unique constraint
  if (err.code === "P2002") {
    statusCode = 409
    const field = err.meta?.target?.[0] || "field"
    message = `${field} already exists`
  }

  // Prisma not found
  if (err.code === "P2025") {
    statusCode = 404
    message = "Record not found"
  }

  // Zod validation
  if (err.name === "ZodError") {
    statusCode = 400
    message = err.errors.map((e: any) => e.message).join(", ")
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") { statusCode = 401; message = "Invalid token"  }
  if (err.name === "TokenExpiredError") { statusCode = 401; message = "Token expired"  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  })
}