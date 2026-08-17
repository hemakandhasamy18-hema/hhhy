# FinFam – AI Family Finance Management Platform

<div align="center">

![FinFam Logo](https://img.shields.io/badge/FinFam-AI_Family_Wealth_Platform-10B981?style=for-the-badge&logo=shield)
![Next.js 15](https://img.shields.io/badge/Next.js_15-App_Router-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-black?style=for-the-badge&logo=framer)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma)

<p align="center">
  <strong>The Next-Gen Collaborative Family Wealth, Shared Wallet & AI Coaching Platform</strong><br>
  Inspired by the design excellence of Apple, Stripe, Revolut, and Notion.
</p>

</div>

---

## 🌟 Key Features

- 📱 **Mobile-First Glassmorphic Dark UI**: Deep Slate (`#0F172A`), Emerald accents (`#10B981`), Blue & Gold gradients with smooth 24px rounded corners and micro-interactions.
- 👨‍👩‍👧‍👦 **Family Roles & Permissions**: Multi-member setup for Admin, Parents, and Children with dynamic profile switching.
- 👛 **Shared Family Master Pool & Sub-Wallets**: Combined household liquidity + individual member balances + P2P instant transfers.
- 💳 **Smart Child Allowances & Approvals**: Automated allowance schedules with 1-click parent approval notifications for kids' fund requests.
- 🤖 **FinBot – 24/7 AI Family Financial Coach**: Context-aware AI assistant answering complex questions like *"Can we save ₹20,000 in 3 months?"* and calculating savings sprint roadmaps.
- 📷 **AI Smart Receipt OCR Scanner**: Visual laser scan beam that extracts merchant, GST, date, and line items with 98% confidence.
- 🎙️ **Voice-Powered Expense Entry**: Natural speech parsing with simulated audio waveforms.
- 🎯 **Savings Goals & Progress Rings**: Interactive SVG circular rings with celebratory confetti animations for Emergency Funds, Vacations, College, and EV Cars.
- 📅 **Bills & Recurring Payments**: Timeline view with 1-Click Razorpay payment simulation and auto-debit toggles.
- 📈 **Investment Portfolio Tracker**: Asset allocation donut chart and interactive SIP Compounding Calculator.
- 📊 **Analytics & PDF Statement Generator**: Client-side branded PDF statement exports and CSV reports.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling & UI**: Tailwind CSS, Glassmorphism, Radix UI Tokens
- **Animations**: Framer Motion, Canvas Confetti
- **Charts**: Recharts (Wave Area Charts, Donut Charts, Bar Charts)
- **Icons**: Lucide React
- **Document Export**: jsPDF, HTML2Canvas
- **Backend & APIs**: Next.js 15 API Route Handlers + Standalone Express 4.x Server (`backend/`)
- **Database & ORM**: PostgreSQL with Prisma ORM (`prisma/schema.prisma`)
- **Authentication**: JWT, Two-Factor OTP, Role-Based Access Control

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### 3. Production Build
```bash
npm run build
```

---

## 📂 Project Structure

```
finfam/
├── app/                  # Next.js 15 App Router & API routes
│   ├── api/              # REST API route handlers
│   ├── globals.css       # Design tokens & glassmorphism styles
│   ├── layout.tsx        # Root HTML layout & fonts
│   └── page.tsx          # Master page & dynamic module switcher
├── components/           # Modular component library
│   ├── ai/               # AI FinBot coach & health score widgets
│   ├── analytics/        # Reports, charts & PDF exporter
│   ├── bills/            # Bills timeline & Razorpay checkout
│   ├── dashboard/        # Master family metrics & quick actions
│   ├── expenses/         # Add expense, OCR scanner & voice entry
│   ├── goals/            # Savings goals & progress rings
│   ├── investments/      # Portfolio & SIP calculator
│   ├── navigation/       # Header, sidebar & member switcher
│   ├── onboarding/       # Splash, 3-slide carousel & auth
│   ├── settings/         # Vault settings & currency switch
│   ├── ui/               # GlassCard, ProgressRing, Modals
│   └── wallet/           # Shared pool & sub-wallets
├── lib/                  # Global state, types, OCR & voice services
├── backend/              # Standalone Express backend suite
├── prisma/               # Prisma PostgreSQL schema & seeder
└── docs/                 # API reference & architecture whitepapers
```
