import { Module } from '@nestjs/common';
import { ParcelReceptionsController } from './parcel-receptions.controller';
import { ParcelReceptionsService } from './parcel-receptions.service';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [NotificationsModule],
  controllers: [ParcelReceptionsController],
  providers: [ParcelReceptionsService],
  exports: [ParcelReceptionsService],
})
export class ParcelReceptionsModule {}
