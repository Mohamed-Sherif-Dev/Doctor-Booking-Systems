import { Router } from "express"
import { getUsers, getDoctors, approveDoctor, toggleUserActive, getStats } from "../controllers/admin.controller"
import { protect }    from "../middlewares/auth.middleware"
import { authorize }  from "../middlewares/role.middleware"

const router = Router()

router.use(protect, authorize("ADMIN"))

router.get("/users",                getUsers)
router.get("/doctors",              getDoctors)
router.get("/stats",                getStats)
router.patch("/doctors/:id/approve", approveDoctor)
router.patch("/users/:id/toggle",   toggleUserActive)

export default router