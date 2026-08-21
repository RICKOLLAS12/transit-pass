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
exports.TaxesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const taxes_service_1 = require("./taxes.service");
const create_tax_dto_1 = require("./dto/create-tax.dto");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
let TaxesController = class TaxesController {
    service;
    constructor(service) {
        this.service = service;
    }
    findAll(declarationId) {
        return this.service.findByDeclaration(declarationId);
    }
    create(declarationId, dto, user) {
        return this.service.create(declarationId, dto, user.id);
    }
    remove(id, user) {
        return this.service.remove(id, user.id);
    }
};
exports.TaxesController = TaxesController;
__decorate([
    (0, common_1.Get)('declarations/:declarationId/taxes'),
    (0, swagger_1.ApiOperation)({ summary: 'Lister les taxes d\'une déclaration' }),
    __param(0, (0, common_1.Param)('declarationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TaxesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)('declarations/:declarationId/taxes'),
    (0, swagger_1.ApiOperation)({ summary: 'Ajouter une taxe à une déclaration (agent)' }),
    __param(0, (0, common_1.Param)('declarationId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_tax_dto_1.CreateTaxDto, Object]),
    __metadata("design:returntype", void 0)
], TaxesController.prototype, "create", null);
__decorate([
    (0, common_1.Delete)('taxes/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer une taxe (agent)' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], TaxesController.prototype, "remove", null);
exports.TaxesController = TaxesController = __decorate([
    (0, swagger_1.ApiTags)('taxes'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [taxes_service_1.TaxesService])
], TaxesController);
//# sourceMappingURL=taxes.controller.js.map