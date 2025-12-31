import { Module } from '@nestjs/common';
import { ComplaintsService } from './complaints.service';
import { ComplaintsController } from './complaints.controller';
import { DatabaseModule } from 'src/database/database.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Complaint } from './entities/complaint.entity';
import { User } from 'src/users/entities/user.entity';
import { Unit } from 'src/units/entities/unit.entity';
import { Property } from 'src/properties/entities/property.entity';
import { RolesGuard } from 'src/auth/guards';
import { NotificationsService } from 'src/notifications/notifications.service';
import { Notification } from 'src/notifications/entities/notification.entity';

@Module({
  imports:[DatabaseModule,TypeOrmModule.forFeature([Complaint,User,Unit,Property,Notification])],  
  controllers: [ComplaintsController],
  providers: [ComplaintsService,RolesGuard,NotificationsService],
})
export class ComplaintsModule {}
