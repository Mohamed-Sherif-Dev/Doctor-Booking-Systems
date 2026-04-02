import { Response, NextFunction } from "express"
import { AdminService }           from "../services/admin.service"
import { sendSuccess }            from "../utils/response"
import { AuthRequest }            from "../types"

const adminService = new AdminService()

interface Params {
  id: string
}

export const getUsers = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const page  = Number(req.query.page)  || 1
    const limit = Number(req.query.limit) || 10
    const data  = await adminService.getUsers(page, limit)
    sendSuccess(res, data, "Users retrieved")
  } catch (err) { next(err) }
}

export const getDoctors = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const page  = Number(req.query.page)  || 1
    const limit = Number(req.query.limit) || 10
    const data  = await adminService.getDoctors(page, limit)
    sendSuccess(res, data, "Doctors retrieved")
  } catch (err) { next(err) }
}

export const approveDoctor = async (req: AuthRequest<Params>, res: Response, next: NextFunction) => {
  try {
    const { isApproved } = req.body
    const doctor = await adminService.approveDoctor(req.params.id as string, isApproved)
    sendSuccess(res, doctor, `Doctor ${isApproved ? "approved" : "rejected"}`)
  } catch (err) { next(err) }
}

export const toggleUserActive = async (req: AuthRequest<Params>, res: Response, next: NextFunction) => {
  try {
    const { isActive } = req.body
    const user = await adminService.toggleUserActive(req.params.id as string, isActive)
    sendSuccess(res, user, "User updated")
  } catch (err) { next(err) }
}

export const getStats = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const stats = await adminService.getStats()
    sendSuccess(res, stats, "Stats retrieved")
  } catch (err) { next(err) }
}