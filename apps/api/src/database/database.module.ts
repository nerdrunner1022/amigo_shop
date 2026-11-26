import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Newsletter } from '../newsletter/newsletter.entity.js';
import { Reservation } from '../reservations/reservation.entity.js';
import { CreateRestaurantTables1764000000000 } from './migrations/1764000000000-create-restaurant-tables.js';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        url: config.getOrThrow<string>('DATABASE_URL'),
        entities: [Reservation, Newsletter],
        migrations: [CreateRestaurantTables1764000000000],
        migrationsRun: false,
        synchronize: false,
        extra: {
          max: 3,
          idleTimeoutMillis: 10_000,
          connectionTimeoutMillis: 5_000,
        },
      }),
    }),
  ],
})
export class DatabaseModule {}
