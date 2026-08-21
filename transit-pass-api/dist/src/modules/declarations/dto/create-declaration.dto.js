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
exports.CreateDeclarationDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
const create_declaration_item_dto_1 = require("./create-declaration-item.dto");
class CreateDeclarationDto {
    type;
    declarantName;
    declarantPhone;
    declarantEmail;
    entryChannel;
    countryOfOrigin;
    trackingNumber;
    category;
    contentDescription;
    approximateWeight;
    declaredValue;
    currency = 'USD';
    items;
}
exports.CreateDeclarationDto = CreateDeclarationDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.DeclarationType, example: client_1.DeclarationType.COLIS }),
    (0, class_validator_1.IsEnum)(client_1.DeclarationType),
    __metadata("design:type", String)
], CreateDeclarationDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Rick Ollandzobo' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateDeclarationDto.prototype, "declarantName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+242061234567' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateDeclarationDto.prototype, "declarantPhone", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'rick@email.com' }),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateDeclarationDto.prototype, "declarantEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.EntryChannel, example: client_1.EntryChannel.AIR }),
    (0, class_validator_1.IsEnum)(client_1.EntryChannel),
    __metadata("design:type", String)
], CreateDeclarationDto.prototype, "entryChannel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Chine' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateDeclarationDto.prototype, "countryOfOrigin", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'RB123456789CN' }),
    (0, class_validator_1.ValidateIf)((o) => o.type !== client_1.DeclarationType.VOYAGEUR),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateDeclarationDto.prototype, "trackingNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Électronique' }),
    (0, class_validator_1.ValidateIf)((o) => o.type !== client_1.DeclarationType.VOYAGEUR),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateDeclarationDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2 téléphones Samsung, 1 ordinateur portable' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateDeclarationDto.prototype, "contentDescription", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 0.8 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateDeclarationDto.prototype, "approximateWeight", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 600 }),
    (0, class_validator_1.ValidateIf)((o) => o.type !== client_1.DeclarationType.VOYAGEUR),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], CreateDeclarationDto.prototype, "declaredValue", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'USD', default: 'USD' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateDeclarationDto.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [create_declaration_item_dto_1.CreateDeclarationItemDto] }),
    (0, class_validator_1.ValidateIf)((o) => o.type === client_1.DeclarationType.VOYAGEUR),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_declaration_item_dto_1.CreateDeclarationItemDto),
    __metadata("design:type", Array)
], CreateDeclarationDto.prototype, "items", void 0);
//# sourceMappingURL=create-declaration.dto.js.map