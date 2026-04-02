import { Response } from "express"

export const sendSuccess = (
  res:        Response,
  data:       any,
  message   = "Success",
  statusCode = 200
) => {
  return res.status(statusCode).json({ success: true, message, data })
}

export class AppError extends Error {
  statusCode: number
  constructor(message: string, statusCode: number) {
    super(message)
    this.statusCode = statusCode
  }
}