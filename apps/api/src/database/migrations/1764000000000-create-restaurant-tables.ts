import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateRestaurantTables1764000000000 implements MigrationInterface {
  name = 'CreateRestaurantTables1764000000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "reservations" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "name" varchar(100) NOT NULL,
        "email" varchar(254) NOT NULL,
        "reservation_date" date NOT NULL,
        "reservation_time" varchar(5) NOT NULL,
        "guests" smallint NOT NULL,
        "special_requests" varchar(500),
        "created_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_reservations_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_reservations_guests" CHECK ("guests" BETWEEN 1 AND 8)
      )
    `);
    await queryRunner.query(`
      CREATE INDEX "IDX_reservations_date_time"
      ON "reservations" ("reservation_date", "reservation_time")
    `);
    await queryRunner.query(`
      CREATE TABLE "newsletter_subscribers" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "email" varchar(254) NOT NULL,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_newsletter_subscribers_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_newsletter_subscribers_email" UNIQUE ("email")
      )
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE "newsletter_subscribers"');
    await queryRunner.query('DROP INDEX "IDX_reservations_date_time"');
    await queryRunner.query('DROP TABLE "reservations"');
  }
}
