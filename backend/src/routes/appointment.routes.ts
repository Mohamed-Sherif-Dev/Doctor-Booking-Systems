import { Router }    from "express"
import { bookAppointment, cancelAppointment, updateStatus, getMyAppointments, getDoctorAppointments } from "../controllers/appointment.controller"
import { protect }   from "../middlewares/auth.middleware"
import { authorize } from "../middlewares/role.middleware"

const router = Router()

router.use(protect)

router.post("/",              authorize("PATIENT"),              bookAppointment)
router.get("/my",             authorize("PATIENT"),              getMyAppointments)
router.get("/doctor",         authorize("DOCTOR"),               getDoctorAppointments)
router.patch("/:id/cancel",   authorize("PATIENT","ADMIN"),      cancelAppointment)
router.patch("/:id/status",   authorize("DOCTOR"),               updateStatus)

export default router