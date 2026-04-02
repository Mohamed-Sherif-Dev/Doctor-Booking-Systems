import { PrismaClient } from "@prisma/client"
import bcrypt           from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding...")

  const password = await bcrypt.hash("Demo1234", 12)

  // Admin
  await prisma.user.upsert({
    where:  { email: "admin@demo.com" },
    update: {},
    create: { name: "Admin", email: "admin@demo.com", password, role: "ADMIN" }
  })

  // Patient
  await prisma.user.upsert({
    where:  { email: "patient@demo.com" },
    update: {},
    create: { name: "Ahmed Hassan", email: "patient@demo.com", password, role: "PATIENT", phone: "+20 1234567890" }
  })

  // Doctors
  const doctorsData = [
    {
      name: "Dr. Sarah Johnson", email: "sarah@demo.com",
      spec: "Cardiologist",
      bio:  "Experienced cardiologist with 12 years of expertise in heart disease and cardiac rehabilitation.",
      exp: 12, fees: 150, edu: "MD Cardiology, Cairo University", addr: "15 Tahrir Square, Cairo",
    },
    {
      name: "Dr. Mohammed Ali", email: "mohammed@demo.com",
      spec: "Neurologist",
      bio:  "Specialized neurologist focusing on epilepsy, migraine, and neurodegenerative diseases.",
      exp: 8, fees: 120, edu: "MD Neurology, Ain Shams University", addr: "42 Nasr City, Cairo",
    },
    {
      name: "Dr. Fatima Omar", email: "fatima@demo.com",
      spec: "Pediatrician",
      bio:  "Dedicated pediatrician providing comprehensive care for children from birth to 18 years.",
      exp: 10, fees: 100, edu: "MD Pediatrics, Alexandria University", addr: "8 Sporting, Alexandria",
    },
    {
      name: "Dr. James Wilson", email: "james@demo.com",
      spec: "Orthopedist",
      bio:  "Expert in sports injuries, joint replacement, and spine surgery with 15 years of practice.",
      exp: 15, fees: 180, edu: "MD Orthopedics, London University", addr: "25 Maadi, Cairo",
    },
    {
      name: "Dr. Nadia Hassan", email: "nadia@demo.com",
      spec: "Dermatologist",
      bio:  "Dermatologist specializing in skin diseases, cosmetic procedures, and hair treatments.",
      exp: 7, fees: 110, edu: "MD Dermatology, Mansoura University", addr: "33 Heliopolis, Cairo",
    },
    {
      name: "Dr. Omar Khaled", email: "omar@demo.com",
      spec: "General Physician",
      bio:  "General physician offering comprehensive primary care and chronic disease management.",
      exp: 5, fees: 80, edu: "MBBS, Zagazig University", addr: "12 Dokki, Giza",
    },
  ]

  for (const d of doctorsData) {
    const user = await prisma.user.upsert({
      where:  { email: d.email },
      update: {},
      create: { name: d.name, email: d.email, password, role: "DOCTOR" }
    })

    const doctor = await prisma.doctor.upsert({
      where:  { userId: user.id },
      update: {
        specialization: d.spec, bio: d.bio, experience: d.exp,
        fees: d.fees, education: d.edu, address: d.addr,
        isApproved: true, isAvailable: true,
        rating: Number((4 + Math.random()).toFixed(1)),
        reviewCount: Math.floor(Math.random() * 200 + 20),
      },
      create: {
        userId: user.id,
        specialization: d.spec, bio: d.bio, experience: d.exp,
        fees: d.fees, education: d.edu, address: d.addr,
        isApproved: true, isAvailable: true,
        rating: Number((4 + Math.random()).toFixed(1)),
        reviewCount: Math.floor(Math.random() * 200 + 20),
      }
    })

    await prisma.timeSlot.deleteMany({ where: { doctorId: doctor.id } })
    await prisma.timeSlot.createMany({
      data: [
        { doctorId: doctor.id, day: "MONDAY",    startTime: "09:00", endTime: "10:00" },
        { doctorId: doctor.id, day: "MONDAY",    startTime: "10:00", endTime: "11:00" },
        { doctorId: doctor.id, day: "MONDAY",    startTime: "11:00", endTime: "12:00" },
        { doctorId: doctor.id, day: "TUESDAY",   startTime: "09:00", endTime: "10:00" },
        { doctorId: doctor.id, day: "TUESDAY",   startTime: "14:00", endTime: "15:00" },
        { doctorId: doctor.id, day: "WEDNESDAY", startTime: "10:00", endTime: "11:00" },
        { doctorId: doctor.id, day: "WEDNESDAY", startTime: "11:00", endTime: "12:00" },
        { doctorId: doctor.id, day: "THURSDAY",  startTime: "09:00", endTime: "10:00" },
        { doctorId: doctor.id, day: "SATURDAY",  startTime: "10:00", endTime: "11:00" },
        { doctorId: doctor.id, day: "SATURDAY",  startTime: "11:00", endTime: "12:00" },
      ]
    })

    console.log(`✅ ${d.name}`)
  }

  console.log("\n✅ Seed complete!")
  console.log("📋 Demo Accounts:")
  console.log("   🧑 Patient: patient@demo.com / Demo1234")
  console.log("   👨‍⚕️ Doctor:  sarah@demo.com  / Demo1234")
  console.log("   🔧 Admin:   admin@demo.com   / Demo1234")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())