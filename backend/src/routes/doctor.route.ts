import { Router } from "express"
import {
  getDoctors, getDoctorById, getMyProfile,
  updateProfile, uploadAvatar, setTimeSlots,
} from "../controllers/doctor.controller"
import { protect } from "../middlewares/auth.middleware"
import { authorize } from "../middlewares/role.middleware"
import { upload } from "../config/cloudinary"

const router = Router()

// Public
router.get("/",    getDoctors)
router.get("/:id",getDoctorById)

// Doctor only
router.use(protect)
router.get("/me/profile",  authorize("DOCTOR"), getMyProfile)
router.put("/me/profile",  authorize("DOCTOR"), updateProfile)
router.post("/me/avatar",  authorize("DOCTOR"), upload.single("image"), uploadAvatar)
router.put("/me/slots",    authorize("DOCTOR"), setTimeSlots)

export default router