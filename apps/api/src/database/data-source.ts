import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Newsletter } from '../newsletter/newsletter.entity.js';
import { Reservation } from '../reservations/reservation.entity.js';
import { CreateRestaurantTables1764000000000 } from './migrations/1764000000000-create-restaurant-tables.js';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL must be set before running database migrations.');
}

export default new DataSource({
  type: 'postgres',
  url: databaseUrl,
  entities: [Reservation, Newsletter],
  migrations: [CreateRestaurantTables1764000000000],
  synchronize: false,
});
