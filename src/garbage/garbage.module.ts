import { Module } from '@nestjs/common';
import { GarbageService } from './garbage.service';
import { GarbageController } from './garbage.controller';
import { DatabaseModule } from 'src/database/database.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Garbage } from './entities/garbage.entity';
import { User } from 'src/users/entities/user.entity';
import { Property } from 'src/properties/entities/property.entity';
import { Notification } from 'src/notifications/entities/notification.entity';
import { RolesGuard } from 'src/auth/guards';
import { NotificationsService } from 'src/notifications/notifications.service';

@Module({
  imports:[DatabaseModule,TypeOrmModule.forFeature([Garbage,User,Property,Notification])],
  controllers: [GarbageController],
  providers: [GarbageService,RolesGuard,NotificationsService],
})
export class GarbageModule {}
