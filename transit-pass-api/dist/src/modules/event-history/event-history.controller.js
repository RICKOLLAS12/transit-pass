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
exports.EventHistoryController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const event_history_service_1 = require("./event-history.service");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
let EventHistoryController = class EventHistoryController {
    service;
    constructor(service) {
        this.service = service;
    }
    getHistory(declarationId) {
        return this.service.getByDeclaration(declarationId);
    }
};
exports.EventHistoryController = EventHistoryController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Historique des événements d\'une déclaration (agent)' }),
    __param(0, (0, common_1.Param)('declarationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EventHistoryController.prototype, "getHistory", null);
exports.EventHistoryController = EventHistoryController = __decorate([
    (0, swagger_1.ApiTags)('event-history'),
    (0, common_1.Controller)('declarations/:declarationId/history'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    __metadata("design:paramtypes", [event_history_service_1.EventHistoryService])
], EventHistoryController);
//# sourceMappingURL=event-history.controller.js.map