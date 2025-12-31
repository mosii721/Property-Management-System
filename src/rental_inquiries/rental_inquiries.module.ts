import { Module } from '@nestjs/common';
import { RentalInquiriesService } from './rental_inquiries.service';
import { RentalInquiriesController } from './rental_inquiries.controller';
import { DatabaseModule } from 'src/database/database.module';
import { RolesGuard } from 'src/auth/guards';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Unit } from 'src/units/entities/unit.entity';
import { Property } from 'src/properties/entities/property.entity';
import { RentalInquiry } from './entities/rental_inquiry.entity';
import { User } from 'src/users/entities/user.entity';
import { Notification } from 'src/notifications/entities/notification.entity';
import { NotificationsService } from 'src/notifications/notifications.service';

@Module({
  imports:[DatabaseModule,TypeOrmModule.forFeature([RentalInquiry,User,Unit,Property,Notification])],
  controllers: [RentalInquiriesController],
  providers: [RentalInquiriesService,RolesGuard,NotificationsService],
})
export class RentalInquiriesModule {}
