# transit-pass-web

Next.js frontend — two surfaces in one application.

---

## Stack

| | |
|---|---|
| Framework | Next.js (App Router) |
| Styling | Tailwind CSS |
| Language | TypeScript |
| Package manager | pnpm |

---

## Project Structure

```
src/
├── app/
│   ├── (public)/                  # Public surface — no auth required
│   │   ├── layout.tsx             # Public layout with navbar
│   │   ├── page.tsx               # Home — hero section (bg image + check input)
│   │   │                          # check result renders on the same page
│   │   ├── declaration/
│   │   │   └── page.tsx           # Multi-step declaration form
│   │   └── faq/
│   │       └── page.tsx           # FAQ
│   │
│   └── (admin)/                   # Admin back-office — auth required
│       ├── layout.tsx             # Admin layout with sidebar
│       ├── login/
│       │   └── page.tsx           # Agent / admin login
│       ├── dashboard/
│       │   └── page.tsx           # Overview dashboard
│       ├── declarations/
│       │   ├── page.tsx           # Declarations list
│       │   └── [id]/
│       │       └── page.tsx       # Declaration detail + examination
│       ├── parcel-receptions/
│       │   ├── page.tsx           # Receptions list
│       │   └── new/
│       │       └── page.tsx       # Register an incoming parcel
│       ├── tax-rules/
│       │   └── page.tsx           # Manage tax rules (admin)
│       └── users/
│           └── page.tsx           # Manage agents & admins (admin)
│
├── components/
│   ├── public/
│   │   ├── navbar.tsx             # Nav with links: Declaration, FAQ, ...
│   │   ├── hero.tsx               # Hero section: bg image + check input
│   │   ├── check-result.tsx       # Declaration recap rendered below hero
│   │   └── declaration-form/      # Multi-step declaration form
│   ├── admin/                     # Admin UI components
│   └── ui/                        # Shared UI primitives
│
├── lib/
│   ├── api.ts                     # API client (fetch wrapper)
│   └── utils.ts
│
└── types/
    └── index.ts                   # Shared TypeScript types
```

---

## Features to Develop

### Public — Declaration Form (`/declaration`)

Multi-step form, adapts based on declaration type.

**Step 1 — Declaration type**
- Choose: Parcel (`COLIS`) / Commercial (`COMMERCIAL`) / Traveler (`VOYAGEUR`)

**Step 2 — Declarant info**
- Full name
- Phone number
- Email (optional)

**Step 3 — Goods info**

For `COLIS` / `COMMERCIAL`:
- Tracking number
- Category
- Country of origin
- Entry channel (Air / Sea / Land / Rail)
- Approximate weight
- Declared value + currency

For `VOYAGEUR`:
- Country of origin
- Entry channel (Air / Sea / Land / Rail)
- List of items (add / remove):
  - Category (phone, laptop, tablet, router...)
  - Brand / Model
  - IMEI (if SIM-capable)
  - Declared value + currency
  - Usage: Personal / Professional / Commercial / Administrative / NGO

**Step 4 — Documents**
- Optional file upload (invoice, ID, passport...)

**Step 5 — Review & Submit**
- Summary of all entered data
- Submit → SMS with declaration number
  - **VOYAGEUR** → taxes calculated automatically → redirected to payment
  - **COLIS / COMMERCIAL** → awaiting parcel reception and examination

---

### Public — Home Page

Single page with:
- **Navbar** — links: Declaration, FAQ, (others)
- **Hero section** — full-width background image with a centered input to enter a declaration number
- **Check result** — rendered below the hero on the same page after submission

Check result adapts to declaration status:
| Status | What the user sees |
|---|---|
| `SUBMITTED` / `AWAITING_PARCEL` | Confirmation received, waiting for parcel |
| `RECEIVED` / `UNDER_EXAMINATION` | Parcel received, examination in progress |
| `PENDING_PAYMENT` | Full tax breakdown + total + **Pay by Mobile Money** button |
| `PAID` | Payment confirmed, parcel ready for pickup |

---

### Admin — Login

- Email + password form
- JWT stored in httpOnly cookie
- Redirect to dashboard on success

---

### Admin — Dashboard

- Total declarations (by status)
- Total amount collected
- Declarations by channel (Air / Sea / Land)
- Recent activity

---

### Admin — Declarations List

- Table with filters: status, type, channel, date range
- Search by declaration number or declarant phone
- Click → declaration detail

---

### Admin — Declaration Detail

- Full declaration info
- Parcel reception info (if linked)
- Documents uploaded by declarant
- Tax lines (add / remove)
- Fee lines (add / remove)
- Action buttons: mark as received, start examination, finalize examination
- Event history timeline

---

### Admin — Parcel Reception (Register Incoming Parcel)

Form for agents to register a parcel upon arrival:
- Tracking number
- Sender name + city + country
- Recipient name + city
- Content description
- Declared value + currency
- Weight
- Entry channel
- Warehouse / storage location
- Notes
- Photo uploads

On submit → system checks for matching declaration automatically.

---

### Admin — Tax Rules

- List of configurable tax rules
- Create / edit / deactivate rules
- Rule fields: name, type, calculation mode (fixed / percentage), conditions (category, usage, channel, origin, value range)

---

### Admin — Users

- List of agents and admins
- Create / edit / deactivate users
- Assign role and channel (Air / Sea / Land)

---

## Getting Started

```bash
pnpm install
pnpm run dev
```

API base URL is configured via `NEXT_PUBLIC_API_URL` environment variable.
