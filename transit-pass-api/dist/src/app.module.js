"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_module_1 = require("./prisma.module");
const declarations_module_1 = require("./modules/declarations/declarations.module");
const auth_module_1 = require("./modules/auth/auth.module");
const parcel_receptions_module_1 = require("./modules/parcel-receptions/parcel-receptions.module");
const taxes_module_1 = require("./modules/taxes/taxes.module");
const tax_rules_module_1 = require("./modules/tax-rules/tax-rules.module");
const payments_module_1 = require("./modules/payments/payments.module");
const invoices_module_1 = require("./modules/invoices/invoices.module");
const event_history_module_1 = require("./modules/event-history/event-history.module");
const users_module_1 = require("./modules/users/users.module");
const documents_module_1 = require("./modules/documents/documents.module");
const common_services_module_1 = require("./common/services/common-services.module");
const notifications_module_1 = require("./modules/notifications/notifications.module");
const fees_module_1 = require("./modules/fees/fees.module");
const dashboard_module_1 = require("./modules/dashboard/dashboard.module");
const categories_module_1 = require("./modules/categories/categories.module");
const env_config_1 = __importDefault(require("./config/env.config"));
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [env_config_1.default],
            }),
            prisma_module_1.PrismaModule,
            common_services_module_1.CommonServicesModule,
            auth_module_1.AuthModule,
            declarations_module_1.DeclarationsModule,
            parcel_receptions_module_1.ParcelReceptionsModule,
            taxes_module_1.TaxesModule,
            tax_rules_module_1.TaxRulesModule,
            payments_module_1.PaymentsModule,
            invoices_module_1.InvoicesModule,
            event_history_module_1.EventHistoryModule,
            users_module_1.UsersModule,
            documents_module_1.DocumentsModule,
            notifications_module_1.NotificationsModule,
            fees_module_1.FeesModule,
            dashboard_module_1.DashboardModule,
            categories_module_1.CategoriesModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map