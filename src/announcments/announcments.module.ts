import { Module } from '@nestjs/common';
import { AnnouncmentsService } from './announcments.service';
import { AnnouncmentsController } from './announcments.controller';
import { DatabaseModule } from 'src/database/database.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Announcment } from './entities/announcment.entity';
import { User } from 'src/users/entities/user.entity';
import { Property } from 'src/properties/entities/property.entity';
import { RolesGuard } from 'src/auth/guards';
import { NotificationsService } from 'src/notifications/notifications.service';
import { Notification } from 'src/notifications/entities/notification.entity';

@Module({
  imports:[DatabaseModule,TypeOrmModule.forFeature([Announcment,User,Property,Notification])],
  controllers: [AnnouncmentsController],
  providers: [AnnouncmentsService,RolesGuard,NotificationsService],
})
export class AnnouncmentsModule {}
