import { Module } from '@nestjs/common';
import { MaintainanceRequestsService } from './maintainance_requests.service';
import { MaintainanceRequestsController } from './maintainance_requests.controller';
import { DatabaseModule } from 'src/database/database.module';
import { RolesGuard } from 'src/auth/guards';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MaintainanceRequest } from './entities/maintainance_request.entity';
import { User } from 'src/users/entities/user.entity';
import { Unit } from 'src/units/entities/unit.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { Notification } from 'src/notifications/entities/notification.entity';

@Module({
  imports:[DatabaseModule,TypeOrmModule.forFeature([MaintainanceRequest,User,Unit,Notification])],
  controllers: [MaintainanceRequestsController],
  providers: [MaintainanceRequestsService,RolesGuard,NotificationsService],
})
export class MaintainanceRequestsModule {}
