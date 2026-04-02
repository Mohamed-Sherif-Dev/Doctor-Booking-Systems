import { z } from "zod"

export const doctorProfileSchema = z.object({
  specialization: z.string().min(2),
  bio:            z.string().min(10).max(500),
  experience:     z.number().min(0).max(50),
  fees:           z.number().min(0),
  education:      z.string().min(2),
  address:        z.string().min(5),
})

export const timeSlotSchema = z.object({
  slots: z.array(z.object({
    day:       z.enum(["MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY","SUNDAY"]),
    startTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Format: HH:MM"),
    endTime:   z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Format: HH:MM"),
  }))
})