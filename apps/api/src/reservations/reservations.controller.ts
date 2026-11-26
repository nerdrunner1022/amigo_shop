import { Body, Controller, Post } from '@nestjs/common';
import { SetRateLimit } from '../common/rate-limit.decorator.js';
import { CreateReservationDto } from './dto/create-reservation.dto.js';
import { ReservationsService } from './reservations.service.js';

@Controller('reservations')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @Post()
  @SetRateLimit(5, 60_000)
  create(@Body() dto: CreateReservationDto): Promise<{ id: string; status: 'received' }> {
    return this.reservationsService.create(dto);
  }
}
