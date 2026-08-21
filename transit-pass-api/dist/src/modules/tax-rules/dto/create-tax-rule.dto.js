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
exports.CreateTaxRuleDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
class CreateTaxRuleDto {
    name;
    description;
    taxType;
    calculationMode;
    fixedAmount;
    rate;
    conditions;
    categoryValues;
    isActive;
}
exports.CreateTaxRuleDto = CreateTaxRuleDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Taxe SIM' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateTaxRuleDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Appliquée sur tout équipement avec IMEI' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateTaxRuleDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.TaxType, example: client_1.TaxType.SIM }),
    (0, class_validator_1.IsEnum)(client_1.TaxType),
    __metadata("design:type", String)
], CreateTaxRuleDto.prototype, "taxType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.CalculationMode, example: client_1.CalculationMode.FIXED }),
    (0, class_validator_1.IsEnum)(client_1.CalculationMode),
    __metadata("design:type", String)
], CreateTaxRuleDto.prototype, "calculationMode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 50 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateTaxRuleDto.prototype, "fixedAmount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 0.15 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateTaxRuleDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: {
            scope: 'per_item',
            categories: ['phone', 'tablet', 'router'],
            requiresImei: true,
        },
        description: 'Conditions JSON: scope, categories, requiresImei, entryChannels, usages, minValue, maxValue',
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateTaxRuleDto.prototype, "conditions", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: ['téléphone', 'tablette'] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateTaxRuleDto.prototype, "categoryValues", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: true, default: true }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateTaxRuleDto.prototype, "isActive", void 0);
//# sourceMappingURL=create-tax-rule.dto.js.map