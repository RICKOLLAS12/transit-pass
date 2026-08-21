"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ITEM_CATEGORIES = void 0;
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const bcrypt = __importStar(require("bcrypt"));
require("dotenv/config");
const adapter = new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new client_1.PrismaClient({ adapter });
const PERMISSIONS = [
    'declarations:read',
    'declarations:examine',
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
    'users:write',
    'parcel-receptions:write',
    'parcel-receptions:read',
    'event-history:read',
];
const ROLES = {
    ADMIN: PERMISSIONS,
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
const CATEGORIES = [
    { value: 'téléphone', label: 'Téléphone / Smartphone', group: 'Terminaux SIM', hasImei: true, sortOrder: 1 },
    { value: 'tablette', label: 'Tablette', group: 'Terminaux SIM', hasImei: true, sortOrder: 2 },
    { value: 'routeur', label: 'Routeur / Modem 4G', group: 'Terminaux SIM', hasImei: true, sortOrder: 3 },
    { value: 'ordinateur portable', label: 'Ordinateur portable', group: 'Informatique & Électronique', sortOrder: 10 },
    { value: 'ordinateur de bureau', label: 'Ordinateur de bureau', group: 'Informatique & Électronique', sortOrder: 11 },
    { value: 'appareil photo', label: 'Appareil photo / Caméra', group: 'Informatique & Électronique', sortOrder: 12 },
    { value: 'console de jeux', label: 'Console de jeux', group: 'Informatique & Électronique', sortOrder: 13 },
    { value: 'télévision', label: 'Télévision / Écran', group: 'Informatique & Électronique', sortOrder: 14 },
    { value: 'vêtements', label: 'Vêtements / Textile', group: 'Textile & Chaussures', sortOrder: 20 },
    { value: 'chaussures', label: 'Chaussures', group: 'Textile & Chaussures', sortOrder: 21 },
    { value: 'maroquinerie', label: 'Maroquinerie / Sacs', group: 'Textile & Chaussures', sortOrder: 22 },
    { value: 'bijoux', label: 'Bijoux / Montres', group: 'Luxe', sortOrder: 30 },
    { value: 'médicaments', label: 'Médicaments', group: 'Autres marchandises', sortOrder: 40 },
    { value: 'alimentaire', label: 'Produits alimentaires', group: 'Autres marchandises', sortOrder: 41 },
    { value: 'autre', label: 'Autre marchandise', group: 'Autres marchandises', sortOrder: 42 },
];
exports.ITEM_CATEGORIES = [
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
const TAX_RULES = [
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
async function main() {
    console.log('🌱 Seeding database...');
    console.log('  → Permissions...');
    const permissionMap = {};
    for (const name of PERMISSIONS) {
        const perm = await prisma.permission.upsert({
            where: { name },
            update: {},
            create: { name },
        });
        permissionMap[name] = perm.id;
    }
    console.log('  → Roles...');
    const roleMap = {};
    for (const [roleName, permissions] of Object.entries(ROLES)) {
        const role = await prisma.role.upsert({
            where: { name: roleName },
            update: {},
            create: { name: roleName },
        });
        roleMap[roleName] = role.id;
        for (const permName of permissions) {
            const permId = permissionMap[permName];
            if (!permId)
                continue;
            await prisma.rolePermission.upsert({
                where: { roleId_permissionId: { roleId: role.id, permissionId: permId } },
                update: {},
                create: { roleId: role.id, permissionId: permId },
            });
        }
    }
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
            roleId: systemRole.id,
            status: 'INACTIVE',
        },
    });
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
            roleId: adminRole.id,
            status: 'ACTIVE',
        },
    });
    console.log('  → Categories...');
    for (const cat of CATEGORIES) {
        await prisma.category.upsert({
            where: { value: cat.value },
            update: { label: cat.label, group: cat.group, hasImei: cat.hasImei ?? false, sortOrder: cat.sortOrder },
            create: { value: cat.value, label: cat.label, group: cat.group, hasImei: cat.hasImei ?? false, sortOrder: cat.sortOrder },
        });
    }
    console.log('  → Tax rules...');
    for (const rule of TAX_RULES) {
        const data = {
            name: rule.name,
            description: rule.description,
            taxType: rule.taxType,
            calculationMode: rule.calculationMode,
            fixedAmount: rule.fixedAmount ?? null,
            rate: rule.rate ?? null,
            conditions: rule.conditions,
            isActive: true,
        };
        let existing = await prisma.taxRule.findFirst({ where: { name: rule.name } });
        if (existing) {
            await prisma.taxRule.update({ where: { id: existing.id }, data });
        }
        else {
            existing = await prisma.taxRule.create({ data });
        }
        await prisma.taxRuleCategory.deleteMany({ where: { taxRuleId: existing.id } });
        for (const catValue of rule.categoryValues) {
            const cat = await prisma.category.findUnique({ where: { value: catValue } });
            if (!cat)
                continue;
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
//# sourceMappingURL=seed.js.map