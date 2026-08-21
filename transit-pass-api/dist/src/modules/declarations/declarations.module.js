"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeclarationsModule = void 0;
const common_1 = require("@nestjs/common");
const declarations_controller_1 = require("./declarations.controller");
const declarations_service_1 = require("./declarations.service");
const declaration_number_service_1 = require("./declaration-number.service");
const tax_engine_service_1 = require("./tax-engine.service");
const notifications_module_1 = require("../notifications/notifications.module");
let DeclarationsModule = class DeclarationsModule {
};
exports.DeclarationsModule = DeclarationsModule;
exports.DeclarationsModule = DeclarationsModule = __decorate([
    (0, common_1.Module)({
        imports: [notifications_module_1.NotificationsModule],
        controllers: [declarations_controller_1.DeclarationsController],
        providers: [
            declarations_service_1.DeclarationsService,
            declaration_number_service_1.DeclarationNumberService,
            tax_engine_service_1.TaxEngineService,
        ],
        exports: [declarations_service_1.DeclarationsService],
    })
], DeclarationsModule);
//# sourceMappingURL=declarations.module.js.map