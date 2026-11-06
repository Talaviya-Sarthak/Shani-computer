# Shani Computer (શનિ કમ્પ્યુટર)
### Gujarat's Centralized Digital Information, Education & Services Portal

![Shani Computer](https://img.shields.io/badge/Gujarat-Digital%20Portal-blue)
![React](https://img.shields.io/badge/Frontend-React%20%7C%20Vite%20%7C%20TypeScript-61dafb)
![TailwindCSS](https://img.shields.io/badge/UI-Tailwind%20CSS-38bdf8)
![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%20%7C%20TypeScript-339933)
![Prisma](https://img.shields.io/badge/ORM-Prisma-2D3748)
![Database](https://img.shields.io/badge/Database-Supabase%20PostgreSQL-3ECF8E)

---

## 🌟 Project Overview

**Shani Computer** is a production-ready, fully bilingual (Gujarati & English) centralized digital platform dedicated to the residents, students, job seekers, and business owners of Gujarat, India.

It synthesizes public information and citizen empowerment into one unified system:
1. **Jobs & Career**: Gujarat Government Jobs (GPSC, GSSSB, Police, Panchayat), Private vacancies, Exam Results, Call Letters, and Answer Keys.
2. **Government Services**: Step-by-step guidance, required documents, and official application links for PAN, Passport, Driving Licence, Ration, and Revenue certificates (Income, Caste, Non-Creamy Layer, EWS).
3. **Government Schemes**: Comprehensive coverage of MYSY Scholarship, Digital Gujarat Portal, Samras Hostel, and Welfare assistance.
4. **Education & Student Center**: CCC course books, Gujarati & English study materials, computer shortcuts, competitive exam resources, Gujarat University Directory, and Gujarati Newspapers.
5. **Shani Computer Business Identity**: Desktop & Laptop motherboard repair, SSD & RAM performance boosts, Windows installation, and IT Product Catalogue with direct pre-filled WhatsApp enquiry.
6. **Information & News**: Inspirational stories of Gujarati achievers, digital security tips, and technology guides.
7. **IPO Information**: Upcoming, Open, Closed, and Listed IPOs with manual admin curation, price bands, GMP, and lot sizes.
8. **Property Listings**: Gujarat real estate directory with free visitor submissions (held in `PENDING` status until admin verification).
9. **Centralized Enquiry Management**: Public inquiries categorized into Computer Services, Products, Government Services, Jobs, and General feedback.
10. **Centralized Admin Dashboard**: Full CRUD management, dynamic category editor, dynamic CMS page publisher, and media library.

---

## 🛠️ Technology Stack

### Frontend
- **React.js 18** with **TypeScript** and **Vite**
- **Tailwind CSS** with responsive styling and Gujarati typography support (`Noto Sans Gujarati`)
- **React Router v6** for client-side routing
- **Lucide React** for modern UI iconography
- **Axios** with automatic cookie and JWT interceptors

### Backend & Security
- **Node.js** & **Express.js** with **TypeScript**
- **Prisma ORM** with **PostgreSQL** (Supabase)
- **Custom JWT Authentication** with HttpOnly cookies, Access Token (15m), and Refresh Token (7d) with database rotation
- **Bcrypt.js** (12 salt rounds) for credential hashing
- **Express Rate Limiting** against brute force on login and contact forms
- **Helmet & CORS** security headers

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- PostgreSQL or Supabase account

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/shani-computer.git
   cd shani-computer
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Update DATABASE_URL and JWT secrets in .env
   npx prisma generate
   npx prisma db push
   npm run prisma:seed
   npm run dev
   ```
   *Backend runs on `http://localhost:5000`.*

3. **Frontend Setup**:
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env
   # Set VITE_API_BASE_URL only when the backend is not available through the Vite proxy
   npm run dev
   ```
   *Frontend runs on `http://localhost:5173`.*

---

## 🔐 Default Administrator Credentials

Generated upon running `npm run prisma:seed`:
- **URL**: `http://localhost:5173/admin/login`
- **Email**: `admin@shanicomputer.com`
- **Password**: `AdminPassword@2026!`

*(Note: Change password immediately in the admin settings after your initial login).*

---

## 🌐 Complete Bilingual Support
- Switch between **ગુજરાતી** and **English** with one click in the header.
- Administrators enter Gujarati and English descriptions independently in the dashboard.
- If content is missing in one language, graceful fallback notices are displayed to ensure a polished user experience.

---

## 📄 Documentation
- Detailed deployment instructions for Vercel, Render, and Supabase: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
