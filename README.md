# 🌌 Nexus AI - Futuristic Expense Engine

**Nexus AI** is a high-performance, AI-driven financial tracking dashboard built with **Next.js 15**, **Prisma**, and **Google Gemini AI**. Designed with a futuristic terminal aesthetic, it helps users manage their "Quantum Flow" (finances) through natural language processing.

---

## 🚀 Core Features

- **Neural Input Engine**: Record expenses by simply typing in natural language (e.g., "Dinner with family at Dharashiv ₹2500").
- **Intelligent Analytics**: Real-time visualization of spending behavior using futuristic neon-themed charts.
- **Operational Capital Tracking**: Dynamic management of monthly liquidity based on a ₹17,820 salary baseline.
- **Postgres Integration**: Robust data persistence and "System Purge" (delete) capabilities using Prisma ORM.
- **Futuristic UI/UX**: Glassmorphism, neon accents, and smooth animations powered by Framer Motion.

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), Tailwind CSS, Framer Motion, Lucide React.
- **Backend**: Next.js Server Actions, Prisma ORM.
- **AI Engine**: Google Gemini 1.5 Flash (Processing Semantic Financial Data).
- **Database**: PostgreSQL (Hosted on Vercel/Neon/Local).
- **Authentication**: Clerk (Secure User Management).

## 🏁 Getting Started

### 1. Clone the repository
```bash
git clone [https://github.com/YOUR_USERNAME/nexus-ai-v3.git](https://github.com/YOUR_USERNAME/nexus-ai-v3.git)
cd nexus-ai-v3


npm install


DATABASE_URL="your_postgresql_url"
GEMINI_API_KEY="your_google_ai_studio_key"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_key"
CLERK_SECRET_KEY="your_clerk_secret"


npx prisma generate
npx prisma db push

npm run dev