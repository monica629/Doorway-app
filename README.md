# Digital Doorways

Digital Doorways is a production-ready operational cybersecurity and compliance dashboard for
dental groups and DSOs. It supports practical workflows around access, vendors, AI use, location
expansion, training, incidents, and executive reporting.

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (Auth, PostgreSQL, Storage, Realtime)
- React Hook Form + Zod
- @react-pdf/renderer
- Lucide icons

## Core Modules

- Authentication + multi-organization role-based access
- Dashboard health score, alerts, and realtime activity feed
- Digital Doorways inventory management
- Access & identity reviews + onboarding/offboarding tracking
- Vendor database + BAA status management + BAA generator
- Universal document generator (BAA, NDA, vendor access, security policy, AI policy)
- AI governance request workflows
- Multi-location management + phased integration checklist
- Training tracker + monthly manager review checklist
- Incident response worksheet + incident timeline log
- PDF reporting:
  - Executive report
  - BAA status report
  - Compliance readiness summary

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env.local
```

3. Run the app:

```bash
npm run dev
```

App runs at [http://localhost:3000](http://localhost:3000).

## Supabase Setup

1. Create a Supabase project.
2. Apply SQL migrations from `supabase/migrations/`.
3. Add required environment variables to `.env.local`.
4. Enable email/password auth in Supabase Auth.

## Environment Variables

Required:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Optional (for privileged server actions/background jobs):

- `SUPABASE_SERVICE_ROLE_KEY`

If env vars are missing, the app runs in demo mode with realistic mock operational data.

## Project Structure

```text
src/
  app/
    (app)/                # Authenticated routes and modules
    login/                # Authentication page
  components/
    dashboard/            # Dashboard widgets
    vendors/              # Vendor database + BAA generator
    documents/            # Universal document generator
    incidents/            # Incident worksheet
    reports/              # Report export actions
    pdf/                  # Shared PDF templates
    ui/                   # shadcn/ui primitives
  lib/
    supabase/             # SSR/browser clients + middleware
    data.ts               # Supabase + demo data access
    validation.ts         # Zod schemas
    types.ts              # Typed domain models
supabase/
  migrations/             # SQL schema + RLS policies
```

## Production Readiness Notes

- Strict TypeScript typing across modules
- Zod validation for all high-value form workflows
- Row-level security (RLS) policies for org isolation
- Realtime activity support via Supabase channels
- Mobile-friendly responsive layouts for non-technical operators
