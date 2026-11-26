import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'reservations' })
@Index('IDX_reservations_date_time', ['reservationDate', 'reservationTime'])
export class Reservation {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @Column({ type: 'varchar', length: 254 })
  email!: string;

  @Column({ name: 'reservation_date', type: 'date' })
  reservationDate!: string;

  @Column({ name: 'reservation_time', type: 'varchar', length: 5 })
  reservationTime!: string;

  @Column({ type: 'smallint' })
  guests!: number;

  @Column({ name: 'special_requests', type: 'varchar', length: 500, nullable: true })
  specialRequests!: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
