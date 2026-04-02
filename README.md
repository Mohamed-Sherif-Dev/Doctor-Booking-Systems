# DoctorBook 🏥

> Full Stack Doctor Appointment Booking System

A production-ready web application where patients can browse doctors, book appointments, and track their health journey — while doctors manage their schedules and appointments efficiently.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-336791?style=for-the-badge&logo=postgresql)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma)

-----

## ✨ Features

### 🧑 For Patients

- Browse and search doctors by specialization
- Filter by availability, fees, and name
- View doctor profiles — bio, education, experience, ratings
- Select available time slots and book appointments
- Cancel appointments
- Track booking history with status updates

### 👨‍⚕️ For Doctors

- Create and update professional profile
- Upload profile image (Cloudinary)
- Set weekly availability time slots
- View all patient appointments
- Accept / Confirm / Complete / Reject bookings
- Track revenue and appointment stats

### 🔧 For Admins

- View all users and doctors
- Approve or reject doctor registrations
- Monitor system stats and revenue
- Manage user accounts

### 🔐 Authentication

- JWT Access + Refresh token rotation
- Role-based authorization (Patient / Doctor / Admin)
- Secure password hashing (bcrypt)
- Protected routes on frontend

-----

## 🛠 Tech Stack

### Backend

|Layer       |Technology                       |
|------------|---------------------------------|
|Framework   |Node.js + Express                |
|Language    |TypeScript                       |
|Database    |PostgreSQL (Neon.tech)           |
|ORM         |Prisma                           |
|Auth        |JWT (Access + Refresh)           |
|Validation  |Zod                              |
|File Upload |Cloudinary + Multer              |
|Architecture|Controller / Service / Repository|

### Frontend

|Layer        |Technology             |
|-------------|-----------------------|
|Framework    |Next.js 15 (App Router)|
|Language     |TypeScript             |
|Styling      |Tailwind CSS v3        |
|State        |Zustand                |
|Data Fetching|TanStack React Query   |
|Animations   |Framer Motion          |
|HTTP Client  |Axios                  |
|Notifications|React Hot Toast        |

-----

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (Neon.tech free tier)
- Cloudinary account (free)

### 1. Clone the repo

```bash
git clone https://github.com/YOUR-USERNAME/doctor-booking.git
cd doctor-booking
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://..."
JWT_ACCESS_SECRET=your-access-secret
JWT_REFRESH_SECRET=your-refresh-secret
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
CLIENT_URL=http://localhost:3000
```

```bash
npx prisma db push
npx prisma generate
npm run seed
npm run dev
```

### 3. Setup Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

```bash
npm run dev
```

Open <http://localhost:3000> 🎉

-----

## 👥 Demo Accounts

|Role     |Email           |Password|
|---------|----------------|--------|
|🧑 Patient|patient@demo.com|Demo1234|
|👨‍⚕️ Doctor |sarah@demo.com  |Demo1234|
|🔧 Admin  |admin@demo.com  |Demo1234|

-----

## 📡 API Endpoints

### Auth

```
POST   /api/v1/auth/register       Register (patient or doctor)
POST   /api/v1/auth/login          Login
POST   /api/v1/auth/refresh        Refresh access token
POST   /api/v1/auth/logout         Logout
GET    /api/v1/auth/me             Get current user
```

### Doctors

```
GET    /api/v1/doctors             Browse doctors (search + filter + pagination)
GET    /api/v1/doctors/:id         Doctor details + time slots
GET    /api/v1/doctors/me/profile  Get my profile (doctor)
PUT    /api/v1/doctors/me/profile  Update my profile (doctor)
POST   /api/v1/doctors/me/avatar   Upload avatar (doctor)
PUT    /api/v1/doctors/me/slots    Set time slots (doctor)
```

### Appointments

```
POST   /api/v1/appointments              Book appointment (patient)
GET    /api/v1/appointments/my           My appointments (patient)
GET    /api/v1/appointments/doctor       Doctor's appointments (doctor)
PATCH  /api/v1/appointments/:id/cancel   Cancel appointment
PATCH  /api/v1/appointments/:id/status  Update status (doctor)
```

### Admin

```
GET    /api/v1/admin/users                  All users
GET    /api/v1/admin/doctors                All doctors
GET    /api/v1/admin/stats                  System stats
PATCH  /api/v1/admin/doctors/:id/approve    Approve/reject doctor
PATCH  /api/v1/admin/users/:id/toggle       Toggle user active
```

-----

## 🗄 Database Schema

```
User
├── id, name, email, password (hashed)
├── role (PATIENT / DOCTOR / ADMIN)
├── phone, avatar, refreshToken
└── isActive

Doctor
├── userId → User
├── specialization, bio, education, address
├── experience, fees, rating, reviewCount
├── isAvailable, isApproved
└── image, imagePublicId

TimeSlot
├── doctorId → Doctor
├── day (MONDAY...SUNDAY)
├── startTime, endTime
└── isBooked

Appointment
├── patientId → User
├── doctorId → Doctor
├── slotId → TimeSlot
├── date, startTime, endTime
├── status (PENDING/CONFIRMED/CANCELLED/COMPLETED)
├── reason, notes, fees
└── @@unique([doctorId, date, slotId])
```

-----

## 📁 Project Structure

```
doctor-booking/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── src/
│       ├── config/       # DB + Cloudinary
│       ├── controllers/  # Request handlers
│       ├── middlewares/  # Auth + Error + Role
│       ├── models/       # (Prisma handles this)
│       ├── repositories/ # Database queries
│       ├── routes/       # Express routes
│       ├── services/     # Business logic
│       ├── types/        # TypeScript types
│       ├── utils/        # JWT + Response helpers
│       ├── validations/  # Zod schemas
│       └── app.ts        # Express app entry
│
└── frontend/
    └── src/
        ├── app/
        │   ├── doctors/        # Browse + Details
        │   ├── dashboard/      # Patient dashboard
        │   ├── doctor/         # Doctor pages
        │   ├── admin/          # Admin dashboard
        │   ├── login/          # Auth pages
        │   └── register/
        ├── components/
        │   └── ui/             # Navbar, DoctorCard, Skeleton...
        ├── hooks/              # useAuth, useDoctors, useAppointments
        ├── lib/                # Axios + utils
        ├── store/              # Zustand auth store
        └── types/              # TypeScript types
```

-----

## 🔑 Key Design Decisions

**Clean Architecture on Backend:**
Controller handles HTTP → Service handles business logic → Repository handles database. This makes the code testable and maintainable.

**Prevent Double Booking:**
Unique constraint on `[doctorId, date, slotId]` at database level — guaranteed no conflicts even under concurrent requests.

**JWT Rotation:**
Access token expires in 15 minutes, refresh token in 7 days. On 401, Axios interceptor automatically refreshes and retries the request.

**Role-based Access:**
Every protected route uses `protect` + `authorize` middlewares. Frontend redirects based on user role after login.

-----

## 📝 License

MIT License

-----

## 👨‍💻 Author

Built by **Mohammed Sherif** — [GitHub](https://github.com/Mohamed-Sherif-Dev) · [LinkedIn](https://linkedin.com/in/mohammed-sherif-a57445363) · [Portfolio](https://portfolio-mohammed-nine.vercel.app)