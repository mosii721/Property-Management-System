import { Module } from '@nestjs/common';
import { UnitsService } from './units.service';
import { UnitsController } from './units.controller';
import { DatabaseModule } from 'src/database/database.module';
import { RolesGuard } from 'src/auth/guards';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Unit } from './entities/unit.entity';
import { Property } from 'src/properties/entities/property.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { Notification } from 'src/notifications/entities/notification.entity';

@Module({
  imports:[DatabaseModule,TypeOrmModule.forFeature([User,Unit,Property,Notification])],
  controllers: [UnitsController],
  providers: [UnitsService,RolesGuard,NotificationsService],
})
export class UnitsModule {}
