import { Body, Controller, Post } from '@nestjs/common';
import { SetRateLimit } from '../common/rate-limit.decorator.js';
import { SubscribeDto } from './dto/subscribe.dto.js';
import { NewsletterService } from './newsletter.service.js';

@Controller('newsletter')
export class NewsletterController {
  constructor(private readonly newsletterService: NewsletterService) {}

  @Post()
  @SetRateLimit(3, 60_000)
  subscribe(@Body() dto: SubscribeDto): Promise<{ status: 'subscribed' }> {
    return this.newsletterService.subscribe(dto);
  }
}
