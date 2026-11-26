import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';
import { AppController } from './app.controller.js';
import { RateLimitGuard } from './common/rate-limit.guard.js';
import { DatabaseModule } from './database/database.module.js';
import { NewsletterModule } from './newsletter/newsletter.module.js';
import { ReservationsModule } from './reservations/reservations.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['../../.env', '.env'],
      validationSchema: Joi.object({
        DATABASE_URL: Joi.string().required(),
        WEB_ORIGIN: Joi.string().uri({ scheme: ['http', 'https'] }).default('http://localhost:3000'),
        PORT: Joi.number().port().default(3001),
        NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
      }),
    }),
    DatabaseModule,
    ReservationsModule,
    NewsletterModule,
  ],
  controllers: [AppController],
  providers: [{ provide: APP_GUARD, useClass: RateLimitGuard }],
})
export class AppModule {}
