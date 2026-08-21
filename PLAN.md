# Plan d'implémentation — TransitPass POC

---

## Ordre d'implémentation

```
Phase 1 — API : socle technique
Phase 2 — API : déclarations (flow complet)
Phase 3 — API : réception colis + taxes
Phase 4 — API : paiement + notifications
Phase 5 — Web : formulaire public + vérification
Phase 6 — Web : back-office admin
```

---

## Phase 1 — API : socle technique

### 1.1 Configuration

```
src/config/
  env.config.ts          # variables d'environnement typées (DATABASE_URL, JWT_SECRET, etc.)
```

**Fichiers :**
- `.env.example`         → variables à définir
- `src/main.ts`          → bootstrap NestJS (CORS, validation pipe global, prefix `/api`)
- `src/app.module.ts`    → imports de tous les modules

---

### 1.2 Prisma — base de données

**Fichiers :**
```
prisma/
  schema.prisma           # schéma complet (déjà défini)
  seed.ts                 # données initiales (rôles, permissions, admin par défaut, tax rules)
```

**Seed à prévoir :**
```
Rôles         : ADMIN, AGENT_DOUANE, AGENT_AEROPORT, AGENT_PORT, AGENT_FRONTIERE, AGENT_FERROVIAIRE, AGENT_FINANCE
Permissions   : declarations:read, declarations:write, declarations:examine,
                taxes:write, tax-rules:manage, payments:read,
                parcel-receptions:write, users:manage
TaxRules      : Taxe SIM (50 USD, FIXED, phone+IMEI),
                Taxe douanière (15%, PERCENTAGE, tous),
                Taxe admin (10 USD, FIXED, per_declaration),
                Taxe aéroportuaire (5 USD, FIXED, AIR),
                Taxe portuaire (5 USD, FIXED, SEA),
                Taxe ferroviaire (5 USD, FIXED, RAIL)
Admin         : compte administrateur par défaut
```

**Service Prisma partagé :**
```
src/prisma.service.ts    # PrismaClient injectable dans tous les modules
src/prisma.module.ts     # module global
```

---

### 1.3 Auth

```
src/modules/auth/
  auth.module.ts
  auth.controller.ts
  auth.service.ts
  strategies/
    jwt.strategy.ts      # validation du token JWT
  dto/
    login.dto.ts         # { email, password }
```

**Endpoints :**
```
POST /api/auth/login     → { accessToken }
GET  /api/auth/me        → user courant
```

**Logique :**
- Vérification email + password (bcrypt)
- Retourne JWT avec payload `{ sub: userId, role: roleName, channel }`

---

### 1.4 Users

```
src/modules/users/
  users.module.ts
  users.controller.ts
  users.service.ts
  dto/
    create-user.dto.ts   # { fullName, phone, email, password, roleId, channel? }
    update-user.dto.ts
```

**Endpoints :**
```
GET    /api/users          → liste
POST   /api/users          → créer agent/admin
GET    /api/users/:id      → détail
PATCH  /api/users/:id      → modifier
DELETE /api/users/:id      → désactiver (status = INACTIVE)
```

---

## Phase 2 — API : déclarations

```
src/modules/declarations/
  declarations.module.ts
  declarations.controller.ts
  declarations.service.ts
  declaration-number.service.ts   # génère TRP-YYYY-XXXXX
  tax-engine.service.ts           # calcul automatique (VOYAGEUR)
  dto/
    create-declaration.dto.ts
    create-declaration-item.dto.ts  # pour VOYAGEUR
    check-declaration.dto.ts
```

**Endpoints :**
```
POST /api/declarations                         → soumettre (public)
GET  /api/declarations/check/:number           → vérifier par numéro (public)
GET  /api/declarations                         → liste (agent, filtré par channel)
GET  /api/declarations/:id                     → détail complet (agent)
PATCH /api/declarations/:id/status             → changer statut (agent)
POST  /api/declarations/:id/examine            → finaliser examen (agent)
```

**Logique `POST /declarations` :**
```
1. Valider le DTO selon le type (COLIS/COMMERCIAL/VOYAGEUR)
2. Générer le numéro de déclaration (TRP-YYYY-XXXXX)
3. Sauvegarder en base
4. Si VOYAGEUR :
     → appeler tax-engine.service (applique TaxRules automatiquement)
     → status = PENDING_PAYMENT
5. Si COLIS / COMMERCIAL :
     → chercher ParcelReception avec même trackingNumber
     → si trouvé : lier, status = RECEIVED, hasPriorDeclaration = false
     → si non trouvé : status = AWAITING_PARCEL
6. Enregistrer EventHistory
7. Envoyer SMS de confirmation
8. Retourner { declarationNumber, status }
```

**Logique `tax-engine.service` (VOYAGEUR) :**
```
Pour chaque DeclarationItem :
  → charger toutes les TaxRules actives
  → évaluer conditions (category, imei, usage, entryChannel, value range)
  → créer lignes Tax pour chaque règle matchée (scope: per_item)
Pour la déclaration :
  → créer lignes Tax pour règles (scope: per_declaration)
  → calculer et stocker totalTaxes + totalAmount
```

---

## Phase 3 — API : réception colis + taxes

### 3.1 Parcel Receptions

```
src/modules/parcel-receptions/
  parcel-receptions.module.ts
  parcel-receptions.controller.ts
  parcel-receptions.service.ts
  dto/
    create-parcel-reception.dto.ts
```

**Endpoints :**
```
POST /api/parcel-receptions          → enregistrer colis (agent)
GET  /api/parcel-receptions          → liste (agent)
GET  /api/parcel-receptions/:id      → détail
```

**Logique `POST /parcel-receptions` :**
```
1. Enregistrer les infos du colis
2. Chercher Declaration avec même trackingNumber
3. Si trouvé :
     → lier (declarationId)
     → declaration.status = RECEIVED
     → declaration.hasPriorDeclaration = true
     → EventHistory
     → SMS : "votre colis est arrivé, en cours d'examen"
4. Si non trouvé :
     → sauvegarder sans lien (en attente)
```

---

### 3.2 Taxes

```
src/modules/taxes/
  taxes.module.ts
  taxes.controller.ts
  taxes.service.ts
  dto/
    create-tax.dto.ts    # { name, taxType, calculationMode, amount|rate, baseValue?, ruleId? }
```

**Endpoints :**
```
GET    /api/declarations/:id/taxes   → liste des taxes
POST   /api/declarations/:id/taxes   → ajouter une ligne (agent)
DELETE /api/taxes/:id                → supprimer une ligne (agent)
```

---

### 3.3 Tax Rules

```
src/modules/tax-rules/
  tax-rules.module.ts
  tax-rules.controller.ts
  tax-rules.service.ts
  dto/
    create-tax-rule.dto.ts
    update-tax-rule.dto.ts
```

**Endpoints :**
```
GET    /api/tax-rules           → liste des règles actives
POST   /api/tax-rules           → créer (admin)
PATCH  /api/tax-rules/:id       → modifier (admin)
DELETE /api/tax-rules/:id       → désactiver (admin)
```

---

## Phase 4 — API : paiement + notifications

### 4.1 Payments

```
src/modules/payments/
  payments.module.ts
  payments.controller.ts
  payments.service.ts
  dto/
    initiate-payment.dto.ts   # { method: MOBILE_MONEY }
```

**Endpoints :**
```
POST /api/declarations/:id/payment      → initier paiement
POST /api/payments/webhook              → callback provider (confirmer/échouer)
GET  /api/declarations/:id/payment      → statut paiement
```

**Logique :**
```
Initier → créer Payment (status: PENDING) → appeler provider Mobile Money
Webhook → mettre à jour Payment (COMPLETED/FAILED)
        → si COMPLETED : declaration.status = PAID → SMS → EventHistory
```

---

### 4.2 Invoices

```
src/modules/invoices/
  invoices.module.ts
  invoices.controller.ts
  invoices.service.ts
```

**Endpoints :**
```
GET /api/declarations/:id/invoice    → récupérer la facture
```

**Logique :**
- Générée automatiquement après paiement confirmé
- Snapshot JSON des taxes et frais au moment de la génération

---

### 4.3 Documents

```
src/modules/documents/
  documents.module.ts
  documents.controller.ts
  documents.service.ts
```

**Endpoints :**
```
POST   /api/declarations/:id/documents   → upload fichier
GET    /api/declarations/:id/documents   → liste
DELETE /api/documents/:id                → supprimer
```

---

### 4.4 Common — SMS & Mail

```
src/common/services/
  sms.service.ts      # sendSms(phone, message)
  mail.service.ts     # sendMail(email, subject, body)
```

---

### 4.5 Notifications + Event History

```
src/modules/notifications/
  notifications.module.ts
  notifications.service.ts   # orchestration, appelé après chaque changement de statut

src/modules/event-history/
  event-history.module.ts
  event-history.service.ts   # logEvent(declarationId, event, performedById?, metadata?)
  event-history.controller.ts

GET /api/declarations/:id/history   → journal d'audit (agent/admin)
```

---

## Phase 5 — Web : interface publique

### 5.1 Structure des pages

```
src/app/(public)/
  layout.tsx                         # layout avec Navbar
  page.tsx                           # Hero + check input + résultat

src/app/(public)/declaration/
  page.tsx                           # formulaire multi-étapes

src/app/(public)/faq/
  page.tsx
```

---

### 5.2 Composants publics

```
src/components/public/
  navbar.tsx                         # liens : Déclarer, FAQ
  hero.tsx                           # image de fond + input numéro déclaration
  check-result/
    index.tsx                        # switch sur le statut
    status-submitted.tsx             # en attente colis
    status-examination.tsx           # en cours d'examen
    status-pending-payment.tsx       # récap taxes + bouton payer
    status-paid.tsx                  # paiement confirmé

  declaration-form/
    index.tsx                        # orchestrateur multi-étapes
    step-type.tsx                    # étape 1 : choix du type
    step-declarant.tsx               # étape 2 : infos déclarant
    step-goods-colis.tsx             # étape 3 COLIS/COMMERCIAL
    step-goods-voyageur.tsx          # étape 3 VOYAGEUR (liste d'articles)
    step-documents.tsx               # étape 4 : upload
    step-review.tsx                  # étape 5 : récapitulatif
    item-form.tsx                    # sous-formulaire article (VOYAGEUR)
```

---

### 5.3 Appels API côté public

```
src/lib/
  api.ts              # fetch wrapper avec base URL
  declarations.ts     # submitDeclaration(), checkDeclaration(number)
  payments.ts         # initiatePayment(declarationId)
```

---

## Phase 6 — Web : back-office admin

### 6.1 Structure des pages

```
src/app/(admin)/
  layout.tsx                          # sidebar + header

  login/page.tsx
  dashboard/page.tsx

  declarations/
    page.tsx                          # liste avec filtres
    [id]/page.tsx                     # détail + examen

  parcel-receptions/
    page.tsx                          # liste
    new/page.tsx                      # formulaire réception

  tax-rules/page.tsx
  users/page.tsx
```

---

### 6.2 Composants admin

```
src/components/admin/
  sidebar.tsx
  declarations/
    declarations-table.tsx            # liste filtrée par statut/canal/type
    declaration-detail.tsx            # infos + items + documents
    tax-lines.tsx                     # liste taxes + ajout/suppression
    examination-panel.tsx             # panel finalisation examen
    history-timeline.tsx              # journal d'audit
  parcel-receptions/
    reception-form.tsx
  dashboard/
    stats-cards.tsx                   # totaux par statut
    chart-by-channel.tsx              # répartition AIR/SEA/LAND/RAIL
    pending-list.tsx                  # déclarations en attente d'action
```

---

## Dépendances à installer

### API (`transit-pass-api`)

```bash
# Auth
pnpm add @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt
pnpm add -D @types/passport-jwt @types/bcrypt

# Validation
pnpm add class-validator class-transformer

# Config
pnpm add @nestjs/config

# Upload fichiers
pnpm add multer @types/multer

# SMS (à choisir)
pnpm add twilio   # ou africa's talking
```

### Web (`transit-pass-web`)

```bash
# Formulaires
pnpm add react-hook-form zod @hookform/resolvers

# UI
pnpm add lucide-react

# HTTP
pnpm add axios

# Notifications toast
pnpm add sonner
```

---

## Variables d'environnement

### API `.env`

```env
DATABASE_URL=postgresql://user:password@localhost:5432/transitpass
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
SMS_PROVIDER_KEY=...
UPLOAD_DIR=./uploads
PORT=3001
```

### Web `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

---

## Ordre de développement recommandé

```
[ ] 1. Prisma migrate + seed
[ ] 2. PrismaService + AppModule
[ ] 3. Auth (login + JWT)
[ ] 4. Users CRUD
[ ] 5. Declarations — soumission publique + tax engine (VOYAGEUR)
[ ] 6. Declarations — vérification publique par numéro
[ ] 7. Parcel Receptions + matching logic
[ ] 8. Taxes — ajout manuel par agent
[ ] 9. Declarations — examine endpoint
[ ] 10. Payments + webhook
[ ] 11. Invoices + Documents
[ ] 12. SMS service + Notifications
[ ] 13. Event History
[ ] 14. Tax Rules CRUD
[ ] 15. Web — Hero + check result
[ ] 16. Web — Formulaire déclaration (3 types)
[ ] 17. Web — Back-office : login + dashboard
[ ] 18. Web — Back-office : déclarations + examen
[ ] 19. Web — Back-office : réceptions + tax rules + users
```
