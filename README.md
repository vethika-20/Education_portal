# 🎓 EduMind AI — Institutional Intelligence & Learning Platform

EduMind AI is an AI-powered education management & academic intelligence platform built with Next.js 16, Auth.js (NextAuth v5), Prisma ORM, Supabase PostgreSQL, and Google Gemini / OpenAI. 

It provides role-tailored portals for **Students**, **Teachers**, and **Institutional Administrators**, offering predictive risk analysis, automated performance insights, intelligent study planning, and real-time academic workflows.

---

## 🌟 Key Features

### 👨‍🎓 Student Portal
- **Academic Dashboard**: Live snapshot of overall GPA, attendance percentage, pending assignments, and upcoming exams.
- **AI Performance Insights**: Deterministic & generative risk scores with personalized study recommendations.
- **Personalized AI Study Planner**: Tailored daily schedules built dynamically around weak subjects and upcoming deadlines.
- **Course & Exam Management**: Track course enrollments, submitted assignments, and graded exam results.

### 👩‍🏫 Teacher Portal
- **Class Analytics**: Cohort-level performance metrics, attendance tracking, and submission grading interfaces.
- **AI Risk Detection**: Automatic identification of at-risk students who need intervention.
- **Assignment & Exam Portal**: Create assignments, upload course materials, and enter exam grades.

### 🏛️ Admin Portal
- **Institutional Intelligence**: Department-wide performance lift metrics, attendance drop hotspots, and faculty workloads.
- **Academic Records Management**: Full oversight of students, teachers, departments, and course curricula.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router with Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, Framer Motion, Lucide React, Recharts
- **Database**: PostgreSQL (Supabase / Neon) with Prisma ORM 6
- **Authentication**: Auth.js (NextAuth v5 Beta) with JWT Session Strategy & Edge Middleware Support
- **AI Integration**: `@google/genai` (Google Gemini) & `openai` (OpenAI API)
- **Document Generation**: `jspdf` (PDF Export) & `json2csv` / `papaparse` (CSV Data Export)

---

## 📁 Repository Structure

```
├── app/                      # Next.js 16 App Router pages & API endpoints
│   ├── (auth)/login/        # Login page with role selection
│   ├── admin/               # Admin portal pages
│   ├── api/                 # Next.js Serverless API routes
│   │   ├── ai/              # AI Insights, Chat, Recommendations & Study Plans
│   │   ├── assignments/     # Assignment CRUD & submission endpoints
│   │   ├── attendance/      # Attendance marking & retrieval
│   │   ├── auth/            # Auth.js NextAuth handler routes
│   │   ├── courses/         # Course management API
│   │   ├── exams/           # Examination & results API
│   │   ├── notifications/   # System notifications API
│   │   ├── reports/         # Exportable reports API
│   │   └── students/        # Student metrics & profile endpoints
│   ├── student/             # Student portal pages
│   └── teacher/             # Teacher portal pages
├── auth.config.ts            # Edge-compatible NextAuth configuration
├── auth.ts                   # NextAuth Node runtime provider configuration
├── middleware.ts             # Edge-safe role authorization & route guard
├── lib/                      # Shared libraries (Prisma instance, utilities)
├── prisma/
│   ├── schema.prisma        # Complete database schema
│   └── seed.ts              # Seeding script for demo accounts & mock records
└── public/                   # Static assets & public uploads
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"
DIRECT_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"

# NextAuth Authentication
AUTH_SECRET="your-32-byte-secret"
NEXTAUTH_SECRET="your-32-byte-secret"
AUTH_TRUST_HOST=true
NEXTAUTH_URL="http://localhost:3000"

# AI Integrations
GEMINI_API_KEY="your-gemini-api-key"
OPENAI_API_KEY="your-openai-api-key"
```

---

## 🚀 Local Setup & Installation

1. **Clone Repository & Install Dependencies**:
   ```bash
   git clone https://github.com/vethika-20/Education_portal.git
   cd Education_portal
   npm install
   ```

2. **Database Migration & Sync**:
   ```bash
   npx prisma db push
   ```

3. **Seed Database with Demo Data**:
   ```bash
   npm run prisma:seed
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Demo Credentials

Use these pre-seeded demo accounts to test each portal:

| Role | Email | Password | Portal Path |
| :--- | :--- | :--- | :--- |
| **Student** | `student@edumind.ai` | `Demo@123` | `/student/dashboard` |
| **Teacher** | `teacher@edumind.ai` | `Demo@123` | `/teacher/dashboard` |
| **Admin** | `admin@edumind.ai` | `Demo@123` | `/admin/dashboard` |

---

## 🌐 Vercel Deployment Guide

1. Deploy the repository to **Vercel**.
2. Add the environment variables (`DATABASE_URL`, `AUTH_SECRET`, `NEXTAUTH_SECRET`, `AUTH_TRUST_HOST=true`, `NEXTAUTH_URL`, `GEMINI_API_KEY`) under **Vercel Settings $\rightarrow$ Environment Variables**.
3. Ensure your production PostgreSQL database (Supabase / Neon) is synced and seeded:
   ```bash
   DATABASE_URL="<YOUR_SUPABASE_URL>" npx prisma db push
   DATABASE_URL="<YOUR_SUPABASE_URL>" npm run prisma:seed
   ```
