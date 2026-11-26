import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { SubscribeDto } from './dto/subscribe.dto.js';
import { Newsletter } from './newsletter.entity.js';

function isUniqueViolation(error: unknown): boolean {
  if (!(error instanceof QueryFailedError)) {
    return false;
  }
  const driverError: unknown = error.driverError;
  return (
    typeof driverError === 'object' &&
    driverError !== null &&
    'code' in driverError &&
    driverError.code === '23505'
  );
}

@Injectable()
export class NewsletterService {
  constructor(
    @InjectRepository(Newsletter)
    private readonly subscribers: Repository<Newsletter>,
  ) {}

  async subscribe(dto: SubscribeDto): Promise<{ status: 'subscribed' }> {
    try {
      await this.subscribers.insert(dto);
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflictException('This email is already subscribed.');
      }
      throw error;
    }

    return { status: 'subscribed' };
  }
}
