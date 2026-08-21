-- CreateTable
CREATE TABLE "TaxRuleCategory" (
    "taxRuleId" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,

    CONSTRAINT "TaxRuleCategory_pkey" PRIMARY KEY ("taxRuleId","categoryId")
);

-- AddForeignKey
ALTER TABLE "TaxRuleCategory" ADD CONSTRAINT "TaxRuleCategory_taxRuleId_fkey" FOREIGN KEY ("taxRuleId") REFERENCES "TaxRule"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TaxRuleCategory" ADD CONSTRAINT "TaxRuleCategory_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;
