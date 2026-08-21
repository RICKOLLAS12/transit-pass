# transit-pass-api

NestJS REST API — backend of the TransitPass platform.

---

## Stack

| | |
|---|---|
| Framework | NestJS |
| ORM | Prisma |
| Database | PostgreSQL |
| Auth | JWT |
| Package manager | pnpm |

---

## Project Structure

```
src/
├── main.ts
├── app.module.ts
│
├── config/                        # Environment & database configuration
│
├── common/
│   ├── services/
│   │   ├── sms.service.ts         # SMS sending to declarants
│   │   └── mail.service.ts        # Email sending to declarants
│   ├── filters/                   # Global exception filters
│   └── interceptors/              # Response transform interceptor
│
└── modules/
    ├── auth/                      # Authentication (agents & admins)
    ├── users/                     # User management
    ├── declarations/              # Core declaration module
    ├── parcel-receptions/         # Parcel registration by agents
    ├── taxes/                     # Tax lines per declaration
    ├── tax-rules/                 # Configurable tax rules
    ├── payments/                  # Payment processing
    ├── invoices/                  # Invoice generation
    ├── documents/                 # File uploads
    ├── notifications/             # SMS / email orchestration
    └── event-history/             # Audit trail
```

---

## Modules & Features to Develop

### `auth`
- `POST /auth/login` — agent/admin login, returns JWT access token
- `POST /auth/refresh` — refresh access token
- `GET /auth/me` — return current authenticated user

---

### `users`
- `GET /users` — list all users (admin only)
- `POST /users` — create agent or admin
- `GET /users/:id` — get user by id
- `PATCH /users/:id` — update user info / status
- `DELETE /users/:id` — deactivate user

---

### `declarations`

Two distinct flows depending on declaration type:

**VOYAGEUR** — taxes calculated automatically on submission
```
SUBMITTED → PENDING_PAYMENT → PAID → CLOSED
```
- System applies matching `TaxRules` automatically (per declared item: category, IMEI, usage)
- User sees tax breakdown immediately and can pay online
- Agent only verifies at the border (no examination step)

**COLIS / COMMERCIAL** — manual agent examination required
```
SUBMITTED → AWAITING_PARCEL → RECEIVED → UNDER_EXAMINATION → PENDING_PAYMENT → PAID → CLOSED
```
- Agent physically receives and inspects the parcel
- Agent adds tax and penalty lines manually
- User is notified when examination is done and payment is due

---

Public (no auth required):
- `POST /declarations` — submit a new declaration
  - generates a unique declaration number → SMS sent to declarant
  - **if VOYAGEUR** → auto-applies tax rules → status = `PENDING_PAYMENT`
  - **if COLIS / COMMERCIAL** → checks for matching `ParcelReception` by tracking number:
    - match found → status = `RECEIVED`, `hasPriorDeclaration = false`, SMS sent
    - no match → status = `AWAITING_PARCEL`
- `GET /declarations/check/:declarationNumber` — public status check
  - returns status, tax breakdown, total amount, and payment info if applicable

Agent (auth required):
- `GET /declarations` — list declarations filtered by agent's channel (AIR / SEA / LAND / RAIL)
- `GET /declarations/:id` — full declaration detail
- `PATCH /declarations/:id/status` — manually update declaration status
- `POST /declarations/:id/examine` — finalize examination (COLIS / COMMERCIAL only)
  - computes and stores totals (taxes + fees + penalties)
  - triggers status `PENDING_PAYMENT`
  - sends SMS to declarant with amount due

---

### `parcel-receptions`
- `POST /parcel-receptions` — agent registers an incoming parcel
  - records: tracking number, sender, recipient, content, value, weight, channel, country, warehouse, notes, photos
  - checks if a `Declaration` exists with the same tracking number:
    - if yes → links them, sets declaration status = `RECEIVED`, sends SMS to declarant
    - if no → saved as pending, waiting for a matching declaration
- `GET /parcel-receptions` — list all receptions (agent)
- `GET /parcel-receptions/:id` — get reception detail

---

### `taxes`
- `GET /declarations/:id/taxes` — list tax lines for a declaration
- `POST /declarations/:id/taxes` — agent adds a tax line (manually or from a rule)
- `DELETE /taxes/:id` — remove a tax line

---

### `tax-rules`
- `GET /tax-rules` — list all active rules
- `POST /tax-rules` — create a rule (admin)
- `PATCH /tax-rules/:id` — update a rule
- `DELETE /tax-rules/:id` — deactivate a rule

---

### `payments`
- `POST /declarations/:id/payment` — initiate payment (Mobile Money)
- `POST /payments/webhook` — payment provider webhook (confirm or fail)
- `GET /declarations/:id/payment` — get payment status

---

### `invoices`
- `GET /declarations/:id/invoice` — get invoice (generated after examination)

---

### `documents`
- `POST /declarations/:id/documents` — upload a document (invoice, passport, ID...)
- `GET /declarations/:id/documents` — list documents
- `DELETE /documents/:id` — remove a document

---

### `notifications`
Internal service — not exposed via HTTP.
Triggered automatically on declaration status changes.

| Event | Channel | Message |
|---|---|---|
| Declaration submitted | SMS | Declaration number + confirmation |
| Parcel received | SMS | Parcel arrived, under examination |
| Examination complete | SMS | Amount due, payment instructions |
| Payment confirmed | SMS | Payment received, parcel ready |

---

### `event-history`
Internal service — logs every action automatically.

- `GET /declarations/:id/history` — full audit trail (admin / agent)

---

## Database

Schema defined in `prisma/schema.prisma`.
Connection URL configured in `prisma.config.ts` via `DATABASE_URL` env variable.

```bash
pnpm prisma migrate dev    # apply migrations
pnpm prisma generate       # generate Prisma client
pnpm prisma studio         # open Prisma Studio
```

---

## Getting Started

```bash
pnpm install
cp .env.example .env       # fill in DATABASE_URL, JWT_SECRET, etc.
pnpm prisma migrate dev
pnpm run start:dev
```
