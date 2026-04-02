import { z } from "zod"

export const bookAppointmentSchema = z.object({
  doctorId: z.string().min(1),
  slotId:   z.string().min(1),
  date:     z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format: YYYY-MM-DD"),
  reason:   z.string().min(5).max(300).optional(),
})