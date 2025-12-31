import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[ // Importing necessary modules
    ConfigModule,
    TypeOrmModule.forRootAsync({ // async configuration to use ConfigService for environment variables 
      imports: [ConfigModule],
      useFactory: async (configService : ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('DATABASE_URL'),
        ssl: { rejectUnauthorized: false}, // for secure connection, adjust as needed
        autoLoadEntities: true, // automatically load entities
        synchronize: configService.getOrThrow<boolean>('DB_SYNC', true),// helps in syncing the database with entities
        logging: configService.getOrThrow<boolean>('DB_LOGGING', true), // enable query logging for debugging
        migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
      }),
      inject: [ConfigService],
    })
  ],
  providers: [],
})
export class DatabaseModule {}
