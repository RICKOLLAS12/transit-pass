"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTaxRuleDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_tax_rule_dto_1 = require("./create-tax-rule.dto");
class UpdateTaxRuleDto extends (0, swagger_1.PartialType)(create_tax_rule_dto_1.CreateTaxRuleDto) {
}
exports.UpdateTaxRuleDto = UpdateTaxRuleDto;
//# sourceMappingURL=update-tax-rule.dto.js.map