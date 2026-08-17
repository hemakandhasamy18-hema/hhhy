# FinFam Architecture & Security Whitepaper

## 1. System Architecture

```
+-------------------------------------------------------------+
|                 FinFam Client Layer (Next.js 15)           |
|  - Tailwind CSS + Glassmorphism UI                          |
|  - Framer Motion Micro-Interactions                         |
|  - Recharts Visual Analytics                                |
|  - Web Speech API + Canvas OCR Optical Scanner             |
|  - Client-Side jsPDF Report Generator                       |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|               API & Service Layer (App Router / Express)    |
|  - JWT Authentication + Two-Factor OTP Engine               |
|  - Role-Based Access Control (Admin, Parent, Child)         |
|  - OpenAI GPT & Intelligent Fallback Rules Engine           |
|  - Razorpay 1-Click Payment Settlement Simulator            |
|  - Real-time Notifications & Allowance Approval Dispatcher  |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|                Database & Persistence Layer                 |
|  - PostgreSQL with Prisma ORM                               |
|  - LocalStorage Hybrid Offline-First Client Cache           |
+-------------------------------------------------------------+
```

## 2. Security Architecture
- **256-Bit TLS Vault Encryption**: All payload and transaction metadata encrypted at rest and in transit.
- **Parental Guardrails**: Children cannot perform transfers exceeding their pre-set monthly allowance or trigger auto-debits without parent approval notifications.
- **Zero-Exposure OCR**: Receipts are parsed securely with client-side canvas vision heuristics prior to transaction logging.
