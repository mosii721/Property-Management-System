import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { UnitsModule } from './units/units.module';
import { PropertiesModule } from './properties/properties.module';
import { LeasesModule } from './leases/leases.module';
import { PaymentsModule } from './payments/payments.module';
import { ComplaintsModule } from './complaints/complaints.module';
import { MaintainanceRequestsModule } from './maintainance_requests/maintainance_requests.module';
import { AnnouncmentsModule } from './announcments/announcments.module';
import { NotificationsModule } from './notifications/notifications.module';
import { MessagesModule } from './messages/messages.module';
import { RentalInquiriesModule } from './rental_inquiries/rental_inquiries.module';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { MailModule } from './mail/mail.module';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { AtGuard } from './auth/guards';
import { GarbageModule } from './garbage/garbage.module';

@Module({
  imports: [UsersModule, UnitsModule, PropertiesModule, LeasesModule, PaymentsModule, ComplaintsModule, MaintainanceRequestsModule, AnnouncmentsModule, NotificationsModule, MessagesModule, RentalInquiriesModule, DatabaseModule, AuthModule, MailModule,
    ConfigModule.forRoot({
      isGlobal:true, // makes ConfigModule available everywhere
      envFilePath: '.env', // path to the .env file
    }),
    GarbageModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AtGuard, // global guard to protect all routes with access token
    }
  ],
})
export class AppModule {}
