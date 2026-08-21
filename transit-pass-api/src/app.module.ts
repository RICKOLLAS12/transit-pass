import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma.module';
import { DeclarationsModule } from './modules/declarations/declarations.module';
import { AuthModule } from './modules/auth/auth.module';
import { ParcelReceptionsModule } from './modules/parcel-receptions/parcel-receptions.module';
import { TaxesModule } from './modules/taxes/taxes.module';
import { TaxRulesModule } from './modules/tax-rules/tax-rules.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { InvoicesModule } from './modules/invoices/invoices.module';
import { EventHistoryModule } from './modules/event-history/event-history.module';
import { UsersModule } from './modules/users/users.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { CommonServicesModule } from './common/services/common-services.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { FeesModule } from './modules/fees/fees.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { CategoriesModule } from './modules/categories/categories.module';
import envConfig from './config/env.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [envConfig],
    }),
    PrismaModule,
    CommonServicesModule,
    AuthModule,
    DeclarationsModule,
    ParcelReceptionsModule,
    TaxesModule,
    TaxRulesModule,
    PaymentsModule,
    InvoicesModule,
    EventHistoryModule,
    UsersModule,
    DocumentsModule,
    NotificationsModule,
    FeesModule,
    DashboardModule,
    CategoriesModule,
  ],
})
export class AppModule {}
