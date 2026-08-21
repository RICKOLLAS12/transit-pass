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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTaxDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
class CreateTaxDto {
    name;
    taxType;
    calculationMode;
    baseValue;
    rate;
    amount;
    ruleId;
}
exports.CreateTaxDto = CreateTaxDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Taxe SIM', description: 'Optionnel si ruleId fourni' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateTaxDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: client_1.TaxType, example: client_1.TaxType.SIM, description: 'Optionnel si ruleId fourni' }),
    (0, class_validator_1.IsEnum)(client_1.TaxType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateTaxDto.prototype, "taxType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: client_1.CalculationMode, example: client_1.CalculationMode.FIXED, description: 'Optionnel si ruleId fourni' }),
    (0, class_validator_1.IsEnum)(client_1.CalculationMode),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateTaxDto.prototype, "calculationMode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 600, description: 'Valeur de base pour le calcul en pourcentage' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateTaxDto.prototype, "baseValue", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 0.15, description: 'Taux si calculationMode = PERCENTAGE' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateTaxDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 50, description: 'Montant si calculationMode = FIXED' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateTaxDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Règle source (optionnel)' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateTaxDto.prototype, "ruleId", void 0);
//# sourceMappingURL=create-tax.dto.js.map