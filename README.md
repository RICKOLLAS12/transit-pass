# TransitPass

**A National Platform for Declaration, Taxation and Control of Imported Goods**

---

## Origin

This project was born out of a concrete legislative context: the **Democratic Republic of Congo** recently passed a law requiring that **all terminals capable of connecting to a mobile network** (2G, 3G, 4G, 5G) be declared at the point of import, as a new tax now applies to each such device entering the national territory.

The initial goal was simple — build a system to declare SIM-capable devices at import.

Then the question came up: *why build a tool for just one category of goods?*

The answer became TransitPass — a broader, centralized platform that allows **any citizen, traveler, or business** to declare imported goods before they enter the territory, and allows **customs and administrative agents** to review those declarations and apply the appropriate taxes automatically.

---

## What It Does

- Citizens and travelers declare their goods (electronics, parcels, commercial imports) **before crossing the border**
- The platform calculates applicable taxes based on configurable rules (item type, usage, entry channel, origin country, declared value, quantity)
- Agents at airports, ports, and land borders verify declarations, validate payments, and control entry
- The administration monitors everything through dashboards: revenue collected, pending controls, declared volumes

---

## Who Uses It

| Profile | Role |
|---|---|
| **Citizen** | Declares personal goods |
| **Traveler** | Declares devices carried during travel |
| **Importer** | Declares commercial merchandise |
| **Customs Agent** | Reviews and validates declarations |
| **Airport / Port / Border / Railway Agent** | Performs on-site physical controls |
| **Finance Agent** | Tracks payments and invoices |
| **Administrator** | Manages the platform, rules, and users |

---

## Covered Import Scenarios

- Imported parcels
- Electronic devices
- SIM-capable equipment (the original trigger)
- Commercial imports
- Air freight
- Sea freight
- Land border crossings
- Railway crossings

---

## Declaration Types

### Parcel (`COLIS`) & Commercial (`COMMERCIAL`)

Submitted by the user before or after the parcel arrives.

| Field | Notes |
|---|---|
| Tracking number | Provided by the sender |
| Full name / Phone / Email | Declarant identity |
| Category | Nature of the goods |
| Country of origin | |
| Entry channel | Air / Sea / Land |
| Approximate weight | |
| Declared value | |
| Invoice | Optional upload |

### Traveler (`VOYAGEUR`)

Submitted by a traveler carrying devices across the border.

| Field | Notes |
|---|---|
| Full name / Phone / Email | Declarant identity |
| Entry channel | Air / Sea / Land |
| Country of origin | |
| Items | One or more devices |
| — Category / Brand / Model | Per item |
| — IMEI / Serial / MAC | Per item (SIM-capable devices) |
| — **Usage** | **Personal / Professional / Commercial / Administrative / NGO** |
| Invoice / documents | Optional upload |

---

## Declaration Lifecycle

```
SUBMITTED → AWAITING_PARCEL → RECEIVED → UNDER_EXAMINATION → PENDING_PAYMENT → PAID → READY_FOR_PICKUP / OUT_FOR_DELIVERY → CLOSED
```

| Status | Trigger |
|---|---|
| `SUBMITTED` | User submits the form → SMS sent with declaration number |
| `AWAITING_PARCEL` | Declaration on file, parcel not yet received |
| `RECEIVED` | Agent registers tracking number → match found → SMS to user |
| `UNDER_EXAMINATION` | Agents analyze and apply taxes |
| `PENDING_PAYMENT` | Examination complete → SMS to user with amount due |
| `PAID` | Mobile Money payment confirmed |
| `READY_FOR_PICKUP` | User chose in-person pickup |
| `OUT_FOR_DELIVERY` | User chose home delivery + selected neighborhood |
| `CLOSED` | Parcel handed over |

**No prior declaration:** if a parcel arrives without a matching declaration, it is held. Once the user eventually declares, agents can add a **penalty tax** during examination.

---

## Payment & Recovery Flow

1. User visits the declaration form and enters their **declaration number**
2. They see the full recap: declared items, tax breakdown, total amount due
3. They pay via **Mobile Money**
4. They choose recovery mode:
   - **Pickup** — collect in person at the entry point
   - **Delivery** — select neighborhood → delivery fee applied

---

## Core Data Model

```
User → Declaration
          ├── Items           (category, brand, model, qty, value, usage)
          │     └── Technical Info  (IMEI, serial, MAC) — for electronics
          ├── Documents       (invoice, passport, ID, permits)
          ├── Taxes           (customs, SIM, admin, port, airport, penalty)
          ├── Fees            (transport, storage, delivery by neighborhood)
          ├── Payment         (Mobile Money)
          ├── Invoice
          ├── Delivery        (pickup or home delivery + neighborhood)
          ├── Notifications   (SMS at each key status change)
          └── Event History   (full audit trail)
```

---

## Tech Stack

The project is split into two repositories.

### Frontend — Next.js

A single Next.js application with two distinct surfaces:

- **Declaration form** — public-facing single form where citizens, travelers and importers submit their declaration
- **Admin back-office** — for agents and administrators (controls, dashboards, configuration)

### Backend — Standalone NestJS API

A separate NestJS application that exposes the REST API consumed by the frontend.

| Layer | Technology |
|---|---|
| Frontend | [Next.js](https://nextjs.org/) |
| Backend API | [NestJS](https://nestjs.com/) — separate repo |
| Database | TBD |

---

## Project Status

Early stage — functional data model defined, architecture decided, implementation in progress.

---

## License

Private — all rights reserved.
