# Shani Computer - Production Deployment Guide
**Gujarat's Centralized Digital Information, Education & Services Portal**

This guide provides step-by-step instructions for deploying the Shani Computer platform to production.

---

## Architecture Overview
- **Frontend**: React (Vite + TypeScript + Tailwind CSS) deployed to **Vercel**
- **Backend API**: Node.js + Express (TypeScript + Prisma ORM + Custom JWT) deployed to **Render**
- **Database**: PostgreSQL hosted on **Supabase**
- **File & Media Storage**: **Supabase Storage** (Buckets for PDFs, Circulars, Images, Property submissions)
- **Authentication**: Custom JWT with Refresh Token Rotation in PostgreSQL (HttpOnly cookies)

---

## 1. Supabase Database & Storage Setup

1. Log into your [Supabase Dashboard](https://supabase.com).
2. Create a new project named `shani-computer`.
3. Under **Project Settings -> Database**, copy the **Connection string (URI)** (starts with `postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres`).
4. In **Storage**, create a public bucket named `shani-computer` (or sub-folders for `jobs/`, `education/`, `business/`, `property/`).
5. Ensure public read access is enabled for public circulars and images.
6. Copy your **Project URL** and **Service Role API Key** from **Project Settings -> API**.

---

## 2. Deploying Backend API to Render

1. Push your repository to GitHub.
2. Sign in to [Render](https://render.com) and click **New Web Service**.
3. Connect your GitHub repository.
4. Set the configuration:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npx prisma generate && npm run build`
   - **Start Command**: `npm start`
5. Under **Environment Variables**, add:
   ```env
   NODE_ENV=production
   PORT=5000
   DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@[YOUR-SUPABASE-HOST]:5432/postgres?sslmode=require
   JWT_ACCESS_SECRET=your_super_secure_random_access_secret_key_minimum_32_chars
   JWT_REFRESH_SECRET=your_super_secure_random_refresh_secret_key_minimum_32_chars
   CORS_ORIGIN=https://shanicomputer.com,https://your-vercel-app.vercel.app
   STORAGE_DRIVER=supabase
   SUPABASE_URL=https://[YOUR-PROJECT-ID].supabase.co
   SUPABASE_KEY=[YOUR-SUPABASE-SERVICE-ROLE-KEY]
   SUPABASE_STORAGE_BUCKET=shani-computer
   ADMIN_EMAIL=admin@shanicomputer.com
   ADMIN_PASSWORD=[CHANGE-TO-A-UNIQUE-SECURE-PASSWORD]
   ADMIN_FULL_NAME=Shani Computer Administrator
   ```
6. Click **Create Web Service**.
7. Once deployed, run the database seed from Render's shell or locally by connecting to the Supabase database URL:
   ```bash
   npx prisma db push
   npx tsx prisma/seed.ts
   ```
   Default Admin Credentials generated:
   - **Email**: `admin@shanicomputer.com`
   - **Password**: `AdminPassword@2026!` *(Change immediately upon first login)*

---

## 3. Deploying Frontend to Vercel

1. Log in to [Vercel](https://vercel.com) and click **Add New -> Project**.
2. Select your GitHub repository.
3. Configure the project:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. In the root of `frontend/`, create a `vercel.json` rewrite file to ensure React Router client-side routing and API proxying work seamlessly.
5. Deploy the project.
6. Under **Domains**, connect your custom domain (e.g., `shanicomputer.com`).

---

## 4. Post-Deployment Verification Checklist

- [ ] Visit `https://your-domain.com` and verify the homepage loads with bilingual toggle (English / Gujarati).
- [ ] Test the global search bar across jobs, schemes, CCC materials, and products.
- [ ] Navigate to `/admin/login` and sign in with the initial admin credentials.
- [ ] Test creating a new Government Job and verify it immediately displays on the public website.
- [ ] Submit a test property listing on `/property` and verify it appears with `PENDING` status in the Admin Dashboard.
- [ ] Click **Approve** in the admin panel and confirm it immediately becomes visible to public visitors.
- [ ] Verify that clicking the WhatsApp enquiry button on computer services and products generates a pre-filled WhatsApp chat link.
