import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { DatabaseModule } from 'src/database/database.module';
import { RolesGuard } from 'src/auth/guards';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Payment } from './entities/payment.entity';
import { Property } from 'src/properties/entities/property.entity';
import { Lease } from 'src/leases/entities/lease.entity';
import { Notification } from 'src/notifications/entities/notification.entity';
import { NotificationsService } from 'src/notifications/notifications.service';

@Module({
  imports:[DatabaseModule,TypeOrmModule.forFeature([Payment,User,Lease,Property,Notification])],
  controllers: [PaymentsController],
  providers: [PaymentsService,RolesGuard,NotificationsService],
})
export class PaymentsModule {}
