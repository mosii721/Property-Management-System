import { Module } from '@nestjs/common';
import { LeasesService } from './leases.service';
import { LeasesController } from './leases.controller';
import { DatabaseModule } from 'src/database/database.module';
import { RolesGuard } from 'src/auth/guards';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Lease } from './entities/lease.entity';
import { Unit } from 'src/units/entities/unit.entity';
import { Property } from 'src/properties/entities/property.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { Notification } from 'src/notifications/entities/notification.entity';

@Module({
  imports:[DatabaseModule,TypeOrmModule.forFeature([Lease,User,Unit,Property,Notification])],
  controllers: [LeasesController],
  providers: [LeasesService,RolesGuard,NotificationsService],
})
export class LeasesModule {}
