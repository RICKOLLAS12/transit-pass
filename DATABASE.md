# Database Schema

---

## Users

Agents and administrators only. Citizens/travelers submit declarations without an account.

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| full_name | varchar | |
| phone | varchar | unique |
| email | varchar | unique |
| password_hash | varchar | |
| role | enum | `ADMIN`, `AGENT_CUSTOMS`, `AGENT_AIRPORT`, `AGENT_PORT`, `AGENT_BORDER`, `AGENT_FINANCE`, `AGENT_DELIVERY` |
| status | enum | `ACTIVE`, `INACTIVE`, `SUSPENDED` |
| created_at | timestamp | |
| updated_at | timestamp | |

---

## Declarations

Central entity of the system.

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| declaration_number | varchar | unique — generated (e.g. `TRP-2025-00042`) |
| type | enum | `COLIS`, `COMMERCIAL`, `VOYAGEUR` |
| status | enum | see [lifecycle](#declaration-lifecycle) |
| declarant_name | varchar | |
| declarant_phone | varchar | |
| declarant_email | varchar | nullable |
| tracking_number | varchar | nullable — `COLIS` / `COMMERCIAL` only |
| category | varchar | nature of the goods |
| usage | enum | nullable — `PERSONAL`, `PROFESSIONAL`, `COMMERCIAL`, `ADMINISTRATIVE`, `NGO` — `VOYAGEUR` only |
| entry_channel | enum | `AIR`, `SEA`, `LAND`, `RAIL` |
| entry_point_id | uuid | FK → EntryPoints |
| country_of_origin | varchar | |
| approximate_weight | decimal | nullable — kg |
| declared_value | decimal | |
| currency | varchar | default `USD` |
| has_prior_declaration | boolean | false if parcel arrived before declaration |
| examined_by | uuid | nullable — FK → Users |
| examined_at | timestamp | nullable |
| total_taxes | decimal | computed and stored after examination |
| total_fees | decimal | computed and stored after examination |
| total_penalties | decimal | computed and stored after examination |
| total_amount | decimal | taxes + fees + penalties |
| created_at | timestamp | |
| updated_at | timestamp | |

### Declaration Lifecycle

```
SUBMITTED → AWAITING_PARCEL → RECEIVED → UNDER_EXAMINATION → PENDING_PAYMENT → PAID → READY_FOR_PICKUP / OUT_FOR_DELIVERY → CLOSED
```

---

## Documents

Uploaded files attached to a declaration.

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| declaration_id | uuid | FK → Declarations |
| type | enum | `INVOICE`, `PASSPORT`, `NATIONAL_ID`, `COMMERCIAL_REGISTER`, `SPECIAL_AUTHORIZATION`, `OTHER` |
| file_url | varchar | |
| uploaded_at | timestamp | |

---

## EntryPoints

Airports, ports, and land border crossings.

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| name | varchar | e.g. `Aéroport de N'Djili` |
| city | varchar | |
| country | varchar | |
| type | enum | `AIRPORT`, `PORT`, `BORDER` |
| is_active | boolean | |

---

## TaxRules

Configurable rules used to auto-suggest or apply taxes during examination.

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| name | varchar | e.g. `Taxe SIM`, `Taxe Douanière` |
| description | text | nullable |
| tax_type | enum | `SIM`, `CUSTOMS`, `ADMINISTRATIVE`, `AIRPORT`, `PORT`, `PENALTY`, `OTHER` |
| calculation_mode | enum | `FIXED`, `PERCENTAGE` |
| fixed_amount | decimal | nullable — used if `FIXED` |
| rate | decimal | nullable — used if `PERCENTAGE` (e.g. `0.15` = 15%) |
| conditions | jsonb | criteria: category, usage, channel, origin, value range, qty range |
| is_active | boolean | |
| created_at | timestamp | |

---

## Taxes

Tax lines applied to a declaration by an agent during examination.

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| declaration_id | uuid | FK → Declarations |
| rule_id | uuid | nullable — FK → TaxRules (null if manually entered) |
| name | varchar | |
| tax_type | enum | `SIM`, `CUSTOMS`, `ADMINISTRATIVE`, `AIRPORT`, `PORT`, `PENALTY`, `OTHER` |
| calculation_mode | enum | `FIXED`, `PERCENTAGE` |
| base_value | decimal | nullable — value the percentage was applied to |
| rate | decimal | nullable |
| amount | decimal | final computed amount |
| added_by | uuid | FK → Users (agent) |
| created_at | timestamp | |

---

## Fees

Additional charges beyond taxes (storage, delivery, etc.).

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| declaration_id | uuid | FK → Declarations |
| type | enum | `TRANSPORT`, `INSURANCE`, `STORAGE`, `HANDLING`, `DELIVERY` |
| amount | decimal | |
| description | varchar | nullable |
| added_by | uuid | FK → Users |
| created_at | timestamp | |

---

## Payments

One payment per declaration (Mobile Money).

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| declaration_id | uuid | FK → Declarations, unique |
| amount | decimal | |
| method | enum | `MOBILE_MONEY`, `BANK_CARD`, `WIRE_TRANSFER`, `CASH` |
| status | enum | `PENDING`, `COMPLETED`, `FAILED`, `CANCELLED` |
| transaction_ref | varchar | nullable — reference from payment provider |
| paid_at | timestamp | nullable |
| created_at | timestamp | |

---

## Invoices

Generated once examination is complete.

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| declaration_id | uuid | FK → Declarations, unique |
| invoice_number | varchar | unique |
| taxes_snapshot | jsonb | snapshot of tax lines at generation time |
| fees_snapshot | jsonb | snapshot of fee lines at generation time |
| total_amount | decimal | |
| generated_at | timestamp | |

---

## Notifications

Every SMS or email sent to a declarant.

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| declaration_id | uuid | FK → Declarations |
| channel | enum | `SMS`, `EMAIL`, `IN_APP` |
| recipient | varchar | phone number or email |
| message | text | |
| status | enum | `PENDING`, `SENT`, `FAILED` |
| sent_at | timestamp | nullable |
| created_at | timestamp | |

---

## EventHistory

Full audit trail of every action on a declaration.

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| declaration_id | uuid | FK → Declarations |
| event | varchar | e.g. `DECLARATION_SUBMITTED`, `PARCEL_RECEIVED`, `TAX_ADDED`, `PAYMENT_CONFIRMED` |
| description | text | nullable |
| performed_by | uuid | nullable — FK → Users (null = system/declarant) |
| metadata | jsonb | nullable — any relevant extra data |
| created_at | timestamp | |

---

## Entity Relationships Summary

```
Declaration
  ├── Documents (1→N)
  ├── Taxes (1→N)
  ├── Fees (1→N)
  ├── Payment (1→1)
  ├── Invoice (1→1)
  ├── Notifications (1→N)
  └── EventHistory (1→N)

Declaration → EntryPoint
Taxes → TaxRule (optional)
Users → Declaration (examined_by)
Users → Taxes / Fees (added_by)
```
