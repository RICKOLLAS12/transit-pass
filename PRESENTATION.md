# TransitPass — Document de Présentation du POC

---

## 1. Contexte et origine du projet

La République du Congo a récemment adopté une loi imposant une **taxe sur tout terminal capable de se connecter à un réseau mobile** (2G, 3G, 4G, 5G) importé sur le territoire national. Tout appareil de ce type — téléphone, tablette, routeur, modem — doit être déclaré à l'importation et est soumis à cette taxe.

Face à cette nouvelle réglementation, la question s'est posée : **comment mettre en place un système permettant de déclarer ces équipements de manière efficace, traçable et centralisée ?**

---

## 2. Du problème initial à une vision plus large

L'idée de départ était simple : créer un outil de déclaration dédié aux terminaux SIM à l'importation.

Mais rapidement, une question s'est imposée :

> *Pourquoi construire un outil limité à une seule catégorie de biens, alors qu'on peut concevoir une solution qui couvre l'ensemble des importations ?*

Cette réflexion a conduit à une vision plus ambitieuse : **une plateforme nationale centralisée** permettant à tout citoyen, voyageur, importateur ou entreprise de déclarer ses biens avant leur entrée sur le territoire, et à l'administration d'analyser ces déclarations pour appliquer les taxes appropriées.

Les terminaux SIM deviennent ainsi l'un des cas d'usage parmi d'autres, et non plus le seul périmètre du système.

---

## 3. Ce que la plateforme permet

- Un **citoyen ou voyageur** déclare ses biens avant ou pendant son passage à la frontière
- Un **importateur ou une entreprise** déclare ses marchandises avant leur réception
- Les **agents douaniers** réceptionnent les colis, les examinent et appliquent les taxes
- L'**administration** dispose d'une vue centralisée sur les déclarations, les recettes collectées et les contrôles effectués

---

## 4. Les canaux d'entrée couverts

La plateforme couvre l'ensemble des points d'entrée du territoire :

| Canal | Description |
|---|---|
| **Aérien** | Aéroports |
| **Maritime** | Ports |
| **Terrestre** | Frontières routières |
| **Ferroviaire** | Frontières ferroviaires |

Chaque agent est rattaché à un canal. Les déclarations lui sont automatiquement filtrées selon son canal d'affectation.

---

## 5. Les types de déclaration

### Déclaration Voyageur
Pour toute personne entrant sur le territoire avec des appareils personnels ou professionnels. Le déclarant liste chaque appareil avec ses caractéristiques (catégorie, marque, modèle, IMEI pour les appareils SIM, valeur, usage).

### Déclaration Colis
Pour les biens expédiés depuis l'étranger via un transporteur. Le déclarant fournit le numéro de tracking fourni par l'expéditeur.

### Déclaration Commerciale
Pour les entreprises et importateurs déclarant des marchandises destinées à la vente ou à la distribution.

---

## 6. Les deux flows métier

### Flow Voyageur — taxes calculées automatiquement

Le voyageur déclare ses appareils en ligne avant son arrivée. Le système applique automatiquement les règles de taxation configurées (taxe SIM si IMEI présent, taxe douanière en pourcentage de la valeur, taxe administrative, etc.). Le montant total est affiché immédiatement. Le voyageur paie en ligne et se présente à la frontière avec sa preuve de déclaration.

```
Déclaration soumise
      ↓
Taxes calculées automatiquement
      ↓
Paiement en ligne (Mobile Money)
      ↓
Preuve de paiement → contrôle à la frontière
      ↓
Clôture
```

### Flow Colis / Commercial — examen par l'agent

L'utilisateur déclare son colis avant ou après son arrivée (en fournissant le numéro de tracking). Lorsque l'agent réceptionne physiquement le colis, le système vérifie automatiquement si une déclaration existe :

- **Déclaration existante** → le colis est lié, l'utilisateur est notifié par SMS que son colis est arrivé et en cours d'examen.
- **Pas de déclaration** → le colis est mis en attente. Lorsque l'utilisateur déclare par la suite, le système fait le lien et une taxe de pénalité peut être appliquée lors de l'examen.

L'agent examine le colis, ajoute les taxes et pénalités applicables. L'utilisateur est notifié du montant à payer, règle en ligne ou sur place, puis vient récupérer son colis.

```
Déclaration soumise
      ↓
Attente réception du colis
      ↓
Agent réceptionne et enregistre le colis
(tracking, expéditeur, destinataire, contenu, entrepôt, photos)
      ↓
Examen : taxes + pénalités ajoutées
      ↓
Notification SMS → utilisateur paie
      ↓
Clôture
```

---

## 7. Gestion des pénalités

Aucune pénalité automatique n'est appliquée. Si un colis arrive sans déclaration préalable, il est simplement mis en attente. C'est lors de l'examen par l'agent que celui-ci peut ajouter une **ligne de pénalité** (de type taxe avec catégorie `PENALTY`), en fonction des règles en vigueur et de la situation.

---

## 8. Le moteur de taxation

Les taxes sont définies via des **règles configurables** par l'administration. Chaque règle précise :

- Le **type de taxe** (SIM, douanière, administrative, aéroportuaire, portuaire, ferroviaire, pénalité...)
- Le **mode de calcul** : montant fixe ou pourcentage de la valeur déclarée
- Les **conditions d'application** : catégorie d'article, présence d'un IMEI, canal d'entrée, pays d'origine, usage, plage de valeur, etc.
- La **portée** : par article ou par déclaration

Exemple :

| Règle | Conditions | Calcul |
|---|---|---|
| Taxe SIM | Catégorie : téléphone, tablette, routeur — IMEI présent | Fixe : 50 USD |
| Taxe douanière | Tous articles | 15% de la valeur |
| Taxe administrative | Par déclaration | Fixe : 10 USD |
| Taxe aéroportuaire | Canal : AIR | Fixe : 5 USD |
| Pénalité | Ajoutée manuellement par l'agent | Fixe ou % |

---

## 9. Les acteurs du système

| Profil | Rôle |
|---|---|
| **Citoyen** | Déclare ses biens personnels |
| **Voyageur** | Déclare les appareils transportés lors de son voyage |
| **Importateur** | Déclare des marchandises destinées à la vente |
| **Agent** | Réceptionne les colis, examine, applique les taxes |
| **Administrateur** | Gère la plateforme, les règles, les utilisateurs |

Les rôles et permissions sont entièrement configurables via une table dédiée, sans modification du code.

---

## 10. Les notifications

À chaque étape clé, le déclarant reçoit une notification par **SMS** (et optionnellement par email) :

| Événement | Message |
|---|---|
| Déclaration soumise | Numéro de déclaration + confirmation |
| Colis réceptionné | Colis arrivé, en cours d'examen |
| Examen terminé | Montant à payer + instructions |
| Paiement confirmé | Paiement reçu, colis prêt |

---

## 11. L'expérience utilisateur côté public

L'interface publique est volontairement **simple et minimaliste** :

- Une **page d'accueil** avec une image de fond et un champ de recherche permettant de vérifier le statut d'une déclaration par son numéro
- Une **page de déclaration** avec un formulaire multi-étapes adapté au type de déclaration choisi
- Une **page FAQ**

Le résultat de la vérification s'affiche sur la même page, avec le récapitulatif complet et le bouton de paiement si un montant est dû.

---

## 12. Architecture technique

Le projet est structuré en deux dépôts distincts :

### Frontend — Next.js
Application Next.js unique avec deux surfaces :
- Interface publique (formulaire de déclaration + vérification)
- Back-office administratif (agents, admins, tableaux de bord)

### Backend — NestJS (API REST)
API REST séparée, organisée en modules métier :
`auth`, `users`, `declarations`, `parcel-receptions`, `taxes`, `tax-rules`, `payments`, `invoices`, `documents`, `notifications`, `event-history`

### Base de données — PostgreSQL + Prisma
Schéma relationnel géré via Prisma ORM.

### Paiement
Mobile Money (intégration provider à définir).

### Notifications
SMS via provider externe (à définir).

---

## 13. Périmètre du POC

Le POC cible les fonctionnalités essentielles pour valider le flux de bout en bout :

| Fonctionnalité | Inclus |
|---|---|
| Formulaire de déclaration (3 types) | ✅ |
| Vérification par numéro de déclaration | ✅ |
| Calcul automatique des taxes (Voyageur) | ✅ |
| Réception de colis par l'agent | ✅ |
| Examen et ajout de taxes (Colis/Commercial) | ✅ |
| Paiement Mobile Money | ✅ |
| Notifications SMS | ✅ |
| Tableau de bord admin | ✅ |
| Gestion des règles de taxation | ✅ |
| Gestion des rôles et permissions | ✅ |
| Livraison à domicile | ❌ (hors périmètre POC) |
| Application mobile | ❌ (hors périmètre POC) |

---

## 14. Ce que ce POC est censé démontrer

- La faisabilité technique d'une plateforme nationale de déclaration multi-canal
- Un moteur de taxation flexible et configurable sans intervention technique
- Un flow de bout en bout : déclaration → réception → examen → paiement → clôture
- Une traçabilité complète de chaque opération via un journal d'audit
- Une architecture extensible, prête à accueillir de nouveaux types de biens, canaux ou règles fiscales
