# Lambadaco

> An AI-powered multi-tenant SaaS platform for generating marketing content.

## Features
- **AI Content Generation**: Produce high-quality blog posts, emails, social captions, and product descriptions.
- **Real-Time Streaming**: Watch your content generate word by word with Vercel AI SDK.
- **Credit System**: Usage-based credit deduction tied to 3 subscription tiers.
- **Multi-Tenant Workspaces**: Collaborate with your team members seamlessly.
- **Full History**: Access, search, filter, and favorite all your past generations.
- **Billing Integration**: Full Stripe integration (Checkout, Customer Portal, Webhooks).
- **Admin Dashboard**: Manage users, view usage stats, and control platform access.

## Tech Stack
- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Authentication**: [Auth.js (NextAuth v5)](https://authjs.dev/)
- **Database**: [Neon Postgres](https://neon.tech/) + [Prisma ORM](https://www.prisma.io/)
- **AI Integration**: [Vercel AI SDK](https://sdk.vercel.ai/docs) + [OpenAI](https://openai.com/)
- **Payments**: [Stripe](https://stripe.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Shadcn UI](https://ui.shadcn.com/)

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/lambadaco.git
cd lambadaco
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file with the following variables:
```env
# Database (Neon)
DATABASE_URL="postgres://..."
DIRECT_URL="postgres://..."

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your_secret"

# Google OAuth
GOOGLE_CLIENT_ID="your_google_id"
GOOGLE_CLIENT_SECRET="your_google_secret"

# AI
OPENAI_API_KEY="sk-..."

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

### 4. Setup Database
```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

### 5. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Key Technical Decisions
1. **Next.js 15 App Router**: Server Components and Actions provide excellent performance and SEO.
2. **Vercel AI SDK**: Provides built-in streaming support, making the UI feel highly responsive.
3. **Neon Postgres**: Serverless architecture that scales seamlessly.
4. **Prisma ORM**: Incredible developer experience with type safety.
5. **Auth.js v5**: The standard for Next.js authentication.

## Challenges & Solutions
1. **Streaming AI responses while tracking usage**: Solved by using the `onFinish` callback in Vercel AI SDK to save generation records to the database only after successful streaming.
2. **Credit deduction race condition**: Prevented using atomic database increments/decrements in Prisma.
3. **Multi-tenant data isolation**: Ensured secure data boundaries using middleware and specific Prisma query filters scoped by `userId`.

## License
MIT
