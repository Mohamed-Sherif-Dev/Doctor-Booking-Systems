import { Response, NextFunction }  from "express"
import { AppointmentService }      from "../services/appointment.service"
import { bookAppointmentSchema }   from "../validations/appointment.validation"
import { sendSuccess }             from "../utils/response"
import { AuthRequest }             from "../types"

const appointmentService = new AppointmentService()

interface Params {
  id: string
}

export const bookAppointment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = bookAppointmentSchema.parse(req.body)
    const appointment = await appointmentService.book(req.user!.userId, data)
    sendSuccess(res, appointment, "Appointment booked", 201)
  } catch (err) { next(err) }
}

export const cancelAppointment = async (req: AuthRequest & { params: Params }, res: Response, next: NextFunction) => {
  try {
    const appointment = await appointmentService.cancel(
      req.params.id, req.user!.userId, req.user!.role
    )
    sendSuccess(res, appointment, "Appointment cancelled")
  } catch (err) { next(err) }
}

export const updateStatus = async (req: AuthRequest & { params: Params }, res: Response, next: NextFunction) => {
  try {
    const { status, notes } = req.body
    const appointment = await appointmentService.updateStatus(
      req.params.id, req.user!.userId, status, notes
    )
    sendSuccess(res, appointment, "Status updated")
  } catch (err) { next(err) }
}

export const getMyAppointments = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const page  = Number(req.query.page)  || 1
    const limit = Number(req.query.limit) || 10
    const data  = await appointmentService.getPatientAppointments(req.user!.userId, page, limit)
    sendSuccess(res, data)
  } catch (err) { next(err) }
}

export const getDoctorAppointments = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const status = req.query.status as any
    const data   = await appointmentService.getDoctorAppointments(req.user!.userId, status)
    sendSuccess(res, data)
  } catch (err) { next(err) }
}