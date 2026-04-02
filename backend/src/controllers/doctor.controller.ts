import { Response, NextFunction } from "express"
import { DoctorService } from "../services/doctor.service"
import { doctorProfileSchema, timeSlotSchema } from "../validations/doctor.validation"
import { sendSuccess } from "../utils/response"
import { AuthRequest } from "../types"

const doctorService = new DoctorService()

interface Params {
  id: string
}

export const getDoctors = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await doctorService.getDoctors(req.query)
    sendSuccess(res, data, "Doctors retrieved")
  } catch (err) { next(err) }
}

export const getDoctorById = async (req: AuthRequest<Params>, res: Response, next: NextFunction ) => {
  try {
    const doctor = await doctorService.getDoctorById(req.params.id as string)
    sendSuccess(res, doctor, "Doctor retrieved")
  } catch (err) { next(err) }
}

export const getMyProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const doctor = await doctorService.getProfile(req.user!.userId)
    sendSuccess(res, doctor, "Profile retrieved")
  } catch (err) { next(err) }
}

export const updateProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data   = doctorProfileSchema.partial().parse(req.body)
    const doctor = await doctorService.updateProfile(req.user!.userId, data)
    sendSuccess(res, doctor, "Profile updated")
  } catch (err) { next(err) }
}

export const uploadAvatar = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.file) throw new Error("No file uploaded")
    const doctor = await doctorService.uploadImage(req.user!.userId, req.file)
    sendSuccess(res, doctor, "Image uploaded")
  } catch (err) { next(err) }
}

export const setTimeSlots = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { slots } = timeSlotSchema.parse(req.body)
    const doctor = await doctorService.setTimeSlots(req.user!.userId, slots as any)
    sendSuccess(res, doctor, "Time slots updated")
  } catch (err) { next(err) }
}