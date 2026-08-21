import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

// ─── Permissions ─────────────────────────────────────────────────────────────

const PERMISSIONS = [
  // Declarations
  'declarations:read',
  'declarations:examine',
  'declarations:close',
  // Taxes & fees
  'taxes:write',
  'taxes:delete',
  'fees:write',
  'fees:delete',
  // Tax rules
  'tax-rules:read',
  'tax-rules:write',
  // Payments
  'payments:read',
  // Invoices
  'invoices:read',
  // Documents
  'documents:write',
  'documents:delete',
  // Users (admin only)
  'users:read',
  'users:write',
  // Parcel receptions
  'parcel-receptions:write',
  'parcel-receptions:read',
  // Event history
  'event-history:read',
];

// ─── Roles ───────────────────────────────────────────────────────────────────

const ROLES: Record<string, string[]> = {
  ADMIN: PERMISSIONS, // all permissions
  AGENT_CUSTOMS: [
    'declarations:read',
    'declarations:examine',
    'declarations:close',
    'taxes:write',
    'taxes:delete',
    'fees:write',
    'fees:delete',
    'tax-rules:read',
    'payments:read',
    'invoices:read',
    'documents:write',
    'documents:delete',
    'parcel-receptions:write',
    'parcel-receptions:read',
    'event-history:read',
  ],
  AGENT_AIRPORT: [
    'declarations:read',
    'declarations:examine',
    'declarations:close',
    'taxes:write',
    'taxes:delete',
    'fees:write',
    'fees:delete',
    'tax-rules:read',
    'payments:read',
    'invoices:read',
    'documents:write',
    'documents:delete',
    'parcel-receptions:write',
    'parcel-receptions:read',
    'event-history:read',
  ],
  AGENT_PORT: [
    'declarations:read',
    'declarations:examine',
    'declarations:close',
    'taxes:write',
    'taxes:delete',
    'fees:write',
    'fees:delete',
    'tax-rules:read',
    'payments:read',
    'invoices:read',
    'documents:write',
    'documents:delete',
    'parcel-receptions:write',
    'parcel-receptions:read',
    'event-history:read',
  ],
  AGENT_LAND: [
    'declarations:read',
    'declarations:examine',
    'declarations:close',
    'taxes:write',
    'taxes:delete',
    'fees:write',
    'fees:delete',
    'tax-rules:read',
    'payments:read',
    'invoices:read',
    'documents:write',
    'documents:delete',
    'parcel-receptions:write',
    'parcel-receptions:read',
    'event-history:read',
  ],
  SUPERVISOR: [
    'declarations:read',
    'declarations:close',
    'taxes:write',
    'taxes:delete',
    'fees:write',
    'fees:delete',
    'tax-rules:read',
    'tax-rules:write',
    'payments:read',
    'invoices:read',
    'documents:write',
    'documents:delete',
    'users:read',
    'parcel-receptions:read',
    'event-history:read',
  ],
};

// ─── Categories ───────────────────────────────────────────────────────────────

const CATEGORIES: { value: string; label: string; group: string; hasImei?: boolean; sortOrder: number }[] = [
  // Terminaux SIM
  { value: 'téléphone',  label: 'Téléphone / Smartphone', group: 'Terminaux SIM',                  hasImei: true, sortOrder: 1 },
  { value: 'tablette',   label: 'Tablette',               group: 'Terminaux SIM',                  hasImei: true, sortOrder: 2 },
  { value: 'routeur',    label: 'Routeur / Modem 4G',     group: 'Terminaux SIM',                  hasImei: true, sortOrder: 3 },
  // Informatique & Électronique
  { value: 'ordinateur portable',  label: 'Ordinateur portable',      group: 'Informatique & Électronique', sortOrder: 10 },
  { value: 'ordinateur de bureau', label: 'Ordinateur de bureau',     group: 'Informatique & Électronique', sortOrder: 11 },
  { value: 'appareil photo',       label: 'Appareil photo / Caméra',  group: 'Informatique & Électronique', sortOrder: 12 },
  { value: 'console de jeux',      label: 'Console de jeux',          group: 'Informatique & Électronique', sortOrder: 13 },
  { value: 'télévision',           label: 'Télévision / Écran',       group: 'Informatique & Électronique', sortOrder: 14 },
  // Textile & Chaussures
  { value: 'vêtements',    label: 'Vêtements / Textile',     group: 'Textile & Chaussures', sortOrder: 20 },
  { value: 'chaussures',   label: 'Chaussures',              group: 'Textile & Chaussures', sortOrder: 21 },
  { value: 'maroquinerie', label: 'Maroquinerie / Sacs',     group: 'Textile & Chaussures', sortOrder: 22 },
  // Luxe
  { value: 'bijoux', label: 'Bijoux / Montres', group: 'Luxe', sortOrder: 30 },
  // Autres
  { value: 'médicaments', label: 'Médicaments',          group: 'Autres marchandises', sortOrder: 40 },
  { value: 'alimentaire', label: 'Produits alimentaires', group: 'Autres marchandises', sortOrder: 41 },
  { value: 'autre',       label: 'Autre marchandise',    group: 'Autres marchandises', sortOrder: 42 },
];

// ─── Tax rules ────────────────────────────────────────────────────────────────

// Catégories reconnues (doivent correspondre exactement aux valeurs du formulaire frontend)
export const ITEM_CATEGORIES = [
  'téléphone',
  'tablette',
  'routeur',
  'ordinateur portable',
  'ordinateur de bureau',
  'appareil photo',
  'console de jeux',
  'télévision',
  'vêtements',
  'chaussures',
  'maroquinerie',
  'bijoux',
  'médicaments',
  'alimentaire',
  'autre',
];

// categories: valeurs Category.value à lier via TaxRuleCategory
const TAX_RULES: {
  name: string;
  description: string;
  taxType: string;
  calculationMode: string;
  fixedAmount: number | null;
  rate: number | null;
  categoryValues: string[];   // linked via TaxRuleCategory
  conditions: Record<string, any>; // scope + other (no categories here)
}[] = [
  // ── Terminaux SIM (par article) ────────────────────────────────────────────
  {
    name: 'Taxe SIM — Usage personnel (VOYAGEUR)',
    description: 'Taxe forfaitaire sur les terminaux à capacité SIM importés à usage personnel',
    taxType: 'SIM',
    calculationMode: 'FIXED',
    fixedAmount: 5000,
    rate: null,
    categoryValues: ['téléphone', 'tablette', 'routeur'],
    conditions: { scope: 'per_item', requiresImei: true, usages: ['PERSONAL'] },
  },
  {
    name: 'Taxe SIM — Usage commercial / professionnel (VOYAGEUR)',
    description: 'Taxe forfaitaire sur les terminaux à capacité SIM importés à usage commercial ou professionnel',
    taxType: 'SIM',
    calculationMode: 'FIXED',
    fixedAmount: 15000,
    rate: null,
    categoryValues: ['téléphone', 'tablette', 'routeur'],
    conditions: { scope: 'per_item', requiresImei: true, usages: ['COMMERCIAL', 'PROFESSIONAL'] },
  },

  // ── Droits de douane par catégorie (par article) ───────────────────────────
  {
    name: 'Droits de douane — Informatique & Électronique',
    description: 'Taxe douanière de 20 % sur les ordinateurs, appareils photo, consoles et écrans',
    taxType: 'CUSTOMS',
    calculationMode: 'PERCENTAGE',
    fixedAmount: null,
    rate: 20,
    categoryValues: ['ordinateur portable', 'ordinateur de bureau', 'appareil photo', 'console de jeux', 'télévision'],
    conditions: { scope: 'per_item' },
  },
  {
    name: 'Droits de douane — Textile & Chaussures',
    description: 'Taxe douanière de 10 % sur les vêtements, chaussures et maroquinerie',
    taxType: 'CUSTOMS',
    calculationMode: 'PERCENTAGE',
    fixedAmount: null,
    rate: 10,
    categoryValues: ['vêtements', 'chaussures', 'maroquinerie'],
    conditions: { scope: 'per_item' },
  },
  {
    name: 'Droits de douane — Bijoux & Luxe',
    description: 'Taxe douanière de 25 % sur les bijoux, montres et articles de luxe',
    taxType: 'CUSTOMS',
    calculationMode: 'PERCENTAGE',
    fixedAmount: null,
    rate: 25,
    categoryValues: ['bijoux'],
    conditions: { scope: 'per_item' },
  },

  // ── Frais de canal d'entrée (par déclaration) ──────────────────────────────
  {
    name: 'Frais administratifs — Aéroport',
    description: "Frais fixes de traitement administratif à l'entrée aéroportuaire",
    taxType: 'AIRPORT',
    calculationMode: 'FIXED',
    fixedAmount: 2500,
    rate: null,
    categoryValues: [],
    conditions: { scope: 'per_declaration', entryChannels: ['AIR'] },
  },
  {
    name: 'Frais administratifs — Port',
    description: "Frais fixes de traitement administratif à l'entrée portuaire",
    taxType: 'PORT',
    calculationMode: 'FIXED',
    fixedAmount: 3000,
    rate: null,
    categoryValues: [],
    conditions: { scope: 'per_declaration', entryChannels: ['SEA'] },
  },
];

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Permissions
  console.log('  → Permissions...');
  const permissionMap: Record<string, string> = {};
  for (const name of PERMISSIONS) {
    const perm = await prisma.permission.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    permissionMap[name] = perm.id;
  }

  // 2. Roles + RolePermissions
  console.log('  → Roles...');
  const roleMap: Record<string, string> = {};
  for (const [roleName, permissions] of Object.entries(ROLES)) {
    const role = await prisma.role.upsert({
      where: { name: roleName },
      update: {},
      create: { name: roleName },
    });
    roleMap[roleName] = role.id;

    // Assign permissions
    for (const permName of permissions) {
      const permId = permissionMap[permName];
      if (!permId) continue;
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: role.id, permissionId: permId } },
        update: {},
        create: { roleId: role.id, permissionId: permId },
      });
    }
  }

  // 3. System user (used by TaxEngine for automated taxes)
  console.log('  → System user...');
  const systemRole = await prisma.role.findUnique({ where: { name: 'ADMIN' } });
  await prisma.user.upsert({
    where: { email: 'system@transitpass.cg' },
    update: {},
    create: {
      fullName: 'System',
      phone: '+00000000000',
      email: 'system@transitpass.cg',
      passwordHash: await bcrypt.hash(crypto.randomUUID(), 10),
      roleId: systemRole!.id,
      status: 'INACTIVE',
    },
  });

  // 4. Default admin
  console.log('  → Default admin...');
  const adminRole = await prisma.role.findUnique({ where: { name: 'ADMIN' } });
  await prisma.user.upsert({
    where: { email: 'admin@transitpass.cg' },
    update: {},
    create: {
      fullName: 'Administrateur',
      phone: '+242060000000',
      email: 'admin@transitpass.cg',
      passwordHash: await bcrypt.hash('Admin@1234', 10),
      roleId: adminRole!.id,
      status: 'ACTIVE',
    },
  });

  // 5. Categories
  console.log('  → Categories...');
  for (const cat of CATEGORIES) {
    await prisma.category.upsert({
      where: { value: cat.value },
      update: { label: cat.label, group: cat.group, hasImei: cat.hasImei ?? false, sortOrder: cat.sortOrder },
      create: { value: cat.value, label: cat.label, group: cat.group, hasImei: cat.hasImei ?? false, sortOrder: cat.sortOrder },
    });
  }

  // 6. Tax rules + category links
  console.log('  → Tax rules...');
  for (const rule of TAX_RULES) {
    const data = {
      name: rule.name,
      description: rule.description,
      taxType: rule.taxType as any,
      calculationMode: rule.calculationMode as any,
      fixedAmount: rule.fixedAmount ?? null,
      rate: rule.rate ?? null,
      conditions: rule.conditions,
      isActive: true,
    };

    let existing = await prisma.taxRule.findFirst({ where: { name: rule.name } });
    if (existing) {
      await prisma.taxRule.update({ where: { id: existing.id }, data });
    } else {
      existing = await prisma.taxRule.create({ data });
    }

    // Sync category links: delete all then recreate
    await prisma.taxRuleCategory.deleteMany({ where: { taxRuleId: existing.id } });
    for (const catValue of rule.categoryValues) {
      const cat = await prisma.category.findUnique({ where: { value: catValue } });
      if (!cat) continue;
      await prisma.taxRuleCategory.create({
        data: { taxRuleId: existing.id, categoryId: cat.id },
      });
    }
  }

  console.log('✅ Seed complete.');
  console.log('');
  console.log('  Admin credentials:');
  console.log('    Email    : admin@transitpass.cg');
  console.log('    Password : Admin@1234');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
