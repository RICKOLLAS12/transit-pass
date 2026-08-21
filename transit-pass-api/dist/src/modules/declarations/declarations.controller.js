"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeclarationsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const declarations_service_1 = require("./declarations.service");
const create_declaration_dto_1 = require("./dto/create-declaration.dto");
const update_declaration_status_dto_1 = require("./dto/update-declaration-status.dto");
const client_1 = require("@prisma/client");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
let DeclarationsController = class DeclarationsController {
    service;
    constructor(service) {
        this.service = service;
    }
    create(dto) {
        return this.service.create(dto);
    }
    checkByNumber(declarationNumber) {
        return this.service.checkByNumber(declarationNumber);
    }
    findAll(channel, status, type) {
        return this.service.findAll({ channel, status, type });
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    updateStatus(id, dto) {
        return this.service.updateStatus(id, dto);
    }
    examine(id, user) {
        return this.service.examine(id, user.id);
    }
};
exports.DeclarationsController = DeclarationsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Soumettre une déclaration (public)' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_declaration_dto_1.CreateDeclarationDto]),
    __metadata("design:returntype", void 0)
], DeclarationsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('check/:declarationNumber'),
    (0, swagger_1.ApiOperation)({ summary: 'Vérifier une déclaration par son numéro (public)' }),
    (0, swagger_1.ApiParam)({ name: 'declarationNumber', example: 'TRP-2025-00001' }),
    __param(0, (0, common_1.Param)('declarationNumber')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DeclarationsController.prototype, "checkByNumber", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Lister les déclarations (agent)' }),
    (0, swagger_1.ApiQuery)({ name: 'channel', enum: client_1.EntryChannel, required: false }),
    (0, swagger_1.ApiQuery)({ name: 'status', enum: client_1.DeclarationStatus, required: false }),
    (0, swagger_1.ApiQuery)({ name: 'type', enum: client_1.DeclarationType, required: false }),
    __param(0, (0, common_1.Query)('channel')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], DeclarationsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({ summary: "Détail complet d'une déclaration (agent)" }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DeclarationsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Mettre à jour le statut (agent)' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_declaration_status_dto_1.UpdateDeclarationStatusDto]),
    __metadata("design:returntype", void 0)
], DeclarationsController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Post)(':id/examine'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({ summary: "Finaliser l'examen d'un colis (agent)" }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], DeclarationsController.prototype, "examine", null);
exports.DeclarationsController = DeclarationsController = __decorate([
    (0, swagger_1.ApiTags)('declarations'),
    (0, common_1.Controller)('declarations'),
    __metadata("design:paramtypes", [declarations_service_1.DeclarationsService])
], DeclarationsController);
//# sourceMappingURL=declarations.controller.js.map