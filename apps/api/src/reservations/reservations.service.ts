import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateReservationDto } from './dto/create-reservation.dto.js';
import { Reservation } from './reservation.entity.js';

@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation)
    private readonly reservations: Repository<Reservation>,
  ) {}

  async create(dto: CreateReservationDto): Promise<{ id: string; status: 'received' }> {
    const today = new Date();
    const todayLocal = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0'),
    ].join('-');

    if (dto.reservationDate < todayLocal) {
      throw new BadRequestException('Choose a date that is today or later.');
    }

    const reservation = await this.reservations.save(
      this.reservations.create({
        name: dto.name,
        email: dto.email,
        reservationDate: dto.reservationDate,
        reservationTime: dto.reservationTime,
        guests: dto.guests,
        specialRequests: dto.specialRequests || null,
      }),
    );

    return { id: reservation.id, status: 'received' };
  }
}
