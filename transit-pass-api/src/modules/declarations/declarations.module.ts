import { Module } from '@nestjs/common';
import { DeclarationsController } from './declarations.controller';
import { DeclarationsService } from './declarations.service';
import { DeclarationNumberService } from './declaration-number.service';
import { TaxEngineService } from './tax-engine.service';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [NotificationsModule],
  controllers: [DeclarationsController],
  providers: [
    DeclarationsService,
    DeclarationNumberService,
    TaxEngineService,
  ],
  exports: [DeclarationsService],
})
export class DeclarationsModule {}
