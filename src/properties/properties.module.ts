import { Module } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { PropertiesController } from './properties.controller';
import { DatabaseModule } from 'src/database/database.module';
import { RolesGuard } from 'src/auth/guards';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Property } from './entities/property.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { Notification } from 'src/notifications/entities/notification.entity';

@Module({
  imports:[DatabaseModule,TypeOrmModule.forFeature([User,Property,Notification])],
  controllers: [PropertiesController],
  providers: [PropertiesService,RolesGuard,NotificationsService],
})
export class PropertiesModule {}
