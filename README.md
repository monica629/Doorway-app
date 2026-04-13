# Digital Doorways

Digital Doorways is a HIPAA operations platform built with:

- Next.js 15 + TypeScript + Tailwind CSS
- shadcn/ui component system
- Supabase (Auth, Postgres, Storage, Realtime)

## Current Foundation (Phase 1)

This repository currently includes:

1. Project structure for auth and dashboard route groups
2. Supabase server/browser/middleware clients
3. Authentication flow (password + magic link + callback + logout)
4. Organization-aware RBAC context (`organizations` + `organization_members`)
5. Main dashboard shell with role-based module visibility

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create your environment file:

```bash
cp .env.example .env.local
```

3. Fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

4. Run development server:

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Folder Overview

```text
src/
  app/
    (auth)/login/
    (dashboard)/dashboard/
    auth/callback
    auth/logout
  components/
    auth/
    layout/
    ui/
  lib/
    auth/
    supabase/
```
