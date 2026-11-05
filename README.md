# Sandali Ayurvedic Wellness Centre

**Website Redesign, Online Booking Platform & Local SEO System**  
**Location:** Galle Road, Narigama, Hikkaduwa, Southern Province, Sri Lanka  
**Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Supabase (PostgreSQL + RLS + Auth), Vercel.

---

## 🌿 Project Overview

A modern, mobile-first, conversion-focused web platform built specifically for **Sandali Ayurvedic Wellness Centre** in Hikkaduwa, Sri Lanka.

- **Aesthetic:** Boutique Ayurvedic wellness luxury — deep forest green, sage, warm beige, cream, and muted gold.
- **Conversion Engine:** Multi-step appointment booking flow with server-side concurrency protection, preventing double-bookings.
- **Staff Portal:** Secure `/admin` dashboard for reservation approvals, rescheduling, status management, and direct customer WhatsApp messaging.
- **SEO & Discoverability:** Local SEO optimization for Hikkaduwa/Galle tourists, `DaySpa`/`LocalBusiness` JSON-LD structured schema, dynamic `sitemap.xml`, and clean OpenGraph metadata.

---

## 📁 Architecture & Routes

```
src/
├── app/
│   ├── page.tsx                       # Homepage (Hero, Story, Treatments, Reviews, Location)
│   ├── layout.tsx                     # Global layout, fonts, JSON-LD schema, Navbar & Footer
│   ├── globals.css                    # Tailwind v4 theme, brand palette & scroll styles
│   ├── about/page.tsx                 # About Us & Ayurvedic heritage
│   ├── treatments/page.tsx            # Treatment listing with durations & pricing
│   ├── treatments/[slug]/page.tsx     # Dynamic individual treatment detail pages
│   ├── gallery/page.tsx               # Photo gallery with category filters & lightbox
│   ├── contact/page.tsx               # Contact details, opening hours, Google Maps
│   ├── book-appointment/page.tsx     # Interactive multi-step booking engine
│   ├── blog/page.tsx                  # Wellness articles & visitor guides
│   ├── blog/[slug]/page.tsx           # Dynamic article detail pages
│   ├── admin/page.tsx                 # Staff Admin management portal
│   ├── robots.ts                      # SEO robots directives
│   ├── sitemap.ts                     # Dynamic XML sitemap generator
│   └── api/
│       ├── bookings/route.ts          # Server-validated booking submission & slot checks
│       └── admin/bookings/route.ts    # Staff booking queries & status mutation
├── components/
│   ├── Navbar.tsx                     # Top announcement bar + responsive navigation
│   ├── Footer.tsx                     # Structured footer with treatment links & legal info
│   └── WhatsAppFloating.tsx           # Floating WhatsApp CTA with pre-filled enquiry text
├── lib/
│   ├── data.ts                        # Seed data (Treatments, Reviews, Gallery, Blog, Business info)
│   ├── supabase.ts                    # Supabase client with graceful in-memory dev fallback
│   └── utils.ts                       # Formatters for currency (LKR), duration, booking refs
├── types/
│   └── index.ts                       # Complete TypeScript data definitions
└── supabase/
    └── migrations/
        └── 01_initial_schema.sql      # PostgreSQL schema, RLS policies, atomic booking function
```

---

## ⚡ Quick Start

### 1. Run Locally
```bash
cd "C:\Users\Kevin\.gemini\antigravity\scratch\sandali-wellness"
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Staff Management Portal
- URL: `http://localhost:3000/admin`
- Default Manager Passcode: `sandali2026`

---

## 🔒 Database & Supabase Setup

When connecting your production Supabase database:

1. Copy `.env.example` to `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```
2. Navigate to your **Supabase SQL Editor** and run the contents of:
   [`supabase/migrations/01_initial_schema.sql`](./supabase/migrations/01_initial_schema.sql)
3. The schema creates:
   - `treatments` table with full active/inactive status and ordering.
   - `bookings` table with foreign keys, indexes, and status constraints (`pending`, `confirmed`, `rejected`, `cancelled`, `completed`).
   - `business_hours` and `unavailable_dates` for blackout periods.
   - Atomic stored procedure `create_booking_atomic()` with PostgreSQL `FOR UPDATE` row-level locking to prevent race-condition double bookings.
   - Row-Level Security (RLS) enforcing that public visitors cannot read private guest data.

---

## 🚀 Deployment to Vercel

1. Push this repository to GitHub or GitLab.
2. Import the project into [Vercel](https://vercel.com).
3. Set Environment Variables from your `.env.local`.
4. Deploy! The project builds with zero external compilation dependencies.
