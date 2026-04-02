import express from "express"
import cors    from "cors"
import dotenv  from "dotenv"

dotenv.config()

import { errorHandler }   from "./middlewares/error.middleware"
import authRoutes         from "./routes/auth.routes"
import doctorRoutes       from "./routes/doctor.route"
import appointmentRoutes  from "./routes/appointment.routes"
import adminRoutes        from "./routes/admin.routes"

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || "*", credentials: true }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/api/v1/auth",         authRoutes)
app.use("/api/v1/doctors",      doctorRoutes)
app.use("/api/v1/appointments", appointmentRoutes)
app.use("/api/v1/admin",        adminRoutes)

app.get("/api/health", (_, res) => res.json({ status: "ok" }))

app.use(errorHandler)

// للـ local development فقط
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000
  app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`))
}

export default app