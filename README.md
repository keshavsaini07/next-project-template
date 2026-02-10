# 🧱 Next.js Production‑Grade Frontend Template

This repository is a **production‑grade, industry‑standard frontend setup** built with **Next.js App Router**, designed to work with a **separate backend** that owns authentication, business logic, and the database.

The goal of this setup is to provide:

- clean architecture
- strong type‑safety
- predictable data flow
- excellent developer experience
- patterns that scale with teams and features

This document explains:

1. Project structure
2. Libraries used, why they were chosen, and how they’re used
3. Code quality tooling (ESLint, Prettier, Husky, lint‑staged)
4. Key architectural decisions and the reasoning behind them

---

## 1️⃣ Project Structure (Frontend‑Only)

```
src/
├─ app/                             # Next.js App Router (routing + layouts)
│  ├─ (public)/                     # Public (unauthenticated) routes
│  │  ├─ layout.tsx
│  │  └─ page.tsx
│  │
│  ├─ (protected)/                  # Auth‑protected routes
│  │  ├─ layout.tsx                 # Server‑side auth gate
│  │  └─ dashboard/
│  │     └─ page.tsx
│  │
│  ├─ layout.tsx                    # Root layout (providers, fonts, metadata)
│  ├─ error.tsx                     # Global error boundary
│  ├─ loading.tsx                   # Global loading UI
│  └─ not‑found.tsx                 # 404 handling
│
├─ features/                        # Domain‑driven feature modules
│  └─ auth/
│     ├─ api.ts                     # Client API calls (fetch wrappers)
│     ├─ schema.ts                  # Zod schemas for auth domain
│     ├─ hooks.ts                   # React Query hooks (useSession, etc.)
│     └─ types.ts                   # Domain types (derived from schemas)
│
├─ components/
│  ├─ ui/                           # Design‑system components (shadcn/ui)
│  ├─ layout/                       # Navbar, Sidebar, Shell components
│  └─ shared/                       # Reusable, app‑wide components
│
├─ lib/                             # Infrastructure / platform code
│  ├─ api‑client.ts                 # Typed fetch + error handling
│  ├─ query‑client.ts               # React Query configuration
│  ├─ react‑query‑provider.tsx      # Client provider + hydration
│  └─ constants.ts
│
├─ hooks/                           # Cross‑feature reusable hooks
├─ styles/                          # Global styles
│  └─ globals.css
├─ utils/                           # Pure utility helpers
└─ proxy.ts                    # Lightweight route gating
```

### Why this structure

- \`\` owns routing and layouts only
- \`\` follows domain‑driven design (DDD)
- \`\` contains infrastructure (HTTP, caching, providers)
- **UI and business logic are never mixed**

This structure scales cleanly as features and teams grow.

---

## 2️⃣ Core Libraries & Why We Use Them

### Next.js (App Router)

**Why:**

- File‑based routing
- Server Components for security‑critical logic
- Built‑in layouts, streaming, and error boundaries

**How it’s used:**

- Server Components for auth checks
- Nested layouts for `(public)` vs `(protected)` routes
- Client Components only where interactivity is required

---

### React Query (TanStack Query)

**Why:**

- Industry standard for async server state
- Built‑in caching, retries, background refetching
- Excellent TypeScript support

**How it’s used:**

- `/auth/me` cached as global session state
- Mutations for user actions
- Server → client hydration to avoid duplicate requests

**Important rule:** React Query is used for **UX and state**, **not security**.

---

### Zod

**Why:**

- Runtime validation + static typing
- Single source of truth for data contracts
- Prevents silent backend/frontend mismatches

**How it’s used:**

- Validate API responses at runtime
- Derive TypeScript types from schemas
- Used at the network boundary (`apiFetchZod`)

---

### shadcn/ui + Tailwind CSS

**Why:**

- Design‑system‑first approach
- Accessible, composable components
- No heavy runtime cost

**How it’s used:**

- `components/ui` for primitives
- Tailwind for layout and spacing
- Design tokens via CSS variables

---

## 3️⃣ Code Quality & Git Workflow Tooling

### ESLint

**Purpose:**

- Catch bugs early
- Enforce best practices
- Prevent unsafe patterns

**When it runs:**

- During development
- Automatically before commits

---

### Prettier

**Purpose:**

- Enforce consistent formatting
- Remove style debates from code reviews

**What it does:**

- Formats code automatically
- Never changes logic

---

### Husky

**Purpose:**

- Run checks **before code is committed**
- Prevent broken code from entering the repo

**How it works:**

- Hooks into Git lifecycle (`pre‑commit`)
- Executes scripts automatically

---

### lint‑staged

**Purpose:**

- Run checks only on **changed files**
- Keep commits fast and focused

**How it works:**

- Temporarily stashes un‑staged changes
- Runs ESLint + Prettier on staged files
- Restores the working tree safely

This ensures:

- Clean commits
- No accidental formatting of unrelated files

---

## 4️⃣ Authentication & Architecture Decisions

### Backend‑Owned Authentication

**Decision:** Auth is handled **entirely by the backend** using cookies.

**Why:**

- Centralized security logic
- No duplicated auth rules
- Works across multiple frontends

Frontend **never** stores tokens in localStorage.

---

### Server‑Side Route Protection

**How:**

- `(protected)/layout.tsx` runs on the server
- Calls `/auth/me`
- Redirects before rendering if unauthenticated

**Why:**

- No UI flicker
- No client‑side race conditions
- Strong security boundary

---

### Client‑Side Session State

**How:**

- `/auth/me` is cached in React Query
- Hydrated from the server
- Reused across components

**Why:**

- Fast UI
- No repeated requests
- Simple hooks (`useSession()`)

---

### Error Handling Strategy

| Error Type      | Handling                      |
| --------------- | ----------------------------- |
| Network / API   | Toast notifications           |
| Auth failure    | Redirect + cache invalidation |
| Rendering crash | `app/error.tsx`               |

This separation keeps UX predictable and debuggable.

---

## 5️⃣ Guiding Principles

- **Security lives on the server**
- **Client is for UX, not trust**
- **Schemas are runtime truth**
- **Types are derived, not guessed**
- **Infrastructure is centralized**
- **Features own their logic**

---

## 6️⃣ Local Development Setup

This section explains how to get the project running locally in a **reliable and reproducible way**.

### Prerequisites

Make sure you have the following installed:

- **Node.js** (LTS recommended)
- **pnpm** (preferred package manager)
- Access to the **backend API** (running locally or remotely)

You can verify installations with:

```bash
node -v
pnpm -v
```

---

### Step 1 — Install dependencies

From the project root:

```bash
pnpm install
```

This installs all runtime and dev dependencies, including ESLint, Prettier, Husky hooks, and React Query.

---

### Step 2 — Environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

- This should point to your backend server
- Cookies are sent automatically via `credentials: "include"`

> ⚠️ Never commit `.env.local` to version control

---

### Step 3 — Start the development server

```bash
pnpm dev
```

The app will be available at:

```
http://localhost:3000
```

---

### Step 4 — Verify authentication flow

1. Open a public route (`/`)
2. Navigate to a protected route (e.g. `/dashboard`)
3. If not authenticated, you should be redirected
4. After login (handled by backend), protected routes should render without flicker

---

### Step 5 — Verify Git hooks (important)

Make a small code change and run:

```bash
git add .
git commit -m "test hooks"
```

You should see:

- Prettier formatting staged files
- ESLint fixing lint issues
- Commit blocked if errors remain

---

## 7️⃣ Common Pitfalls & Gotchas

This section highlights **intentional design choices** and mistakes to avoid.

---

### ❌ Putting auth logic in client components

- Do **not** redirect users inside React components
- Do **not** rely on `useEffect` for auth

✅ Auth decisions must live in **server layouts**

---

### ❌ Using React Query for security

React Query is for:

- caching
- UI state
- background refetching

It is **not** a security boundary.

✅ Always enforce auth on the server first

---

### ❌ Storing tokens in localStorage

This setup intentionally avoids:

- localStorage
- sessionStorage

Why?

- XSS risk
- duplicated auth logic
- harder logout semantics

✅ Cookies + backend auth only

---

### ❌ Mixing features and infrastructure

Avoid:

- calling `fetch` directly inside components
- spreading API logic across files

✅ All HTTP logic lives in `lib/`

---

### ⚠️ Confusion around lint-staged stashing

lint-staged temporarily stashes **un-staged changes** so that:

- only staged files are checked
- commits remain focused

This does **not** affect other developers and does **not** alter git history.

---

### ⚠️ Duplicate `/me` calls

In development you may see `/auth/me` called more than once.

This is expected due to:

- server-side auth check
- client-side cache hydration

✅ This is intentional and correct

---

## 6️⃣ Final Notes

This setup is intentionally opinionated.

It prioritizes:

- long‑term maintainability
- team scalability
- correctness over shortcuts

If you follow these patterns consistently, the codebase remains:

- predictable
- refactor‑friendly
- onboarding‑friendly

---

✅ This is a solid foundation for serious production applications.
