import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RATE_LIMIT_KEY, RateLimitOptions } from './rate-limit.decorator.js';

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

interface RateLimitRequest {
  ip?: string;
  headers?: Record<string, string | string[] | undefined>;
}

/**
 * In-memory, per-instance rate limiter.
 *
 * `@nestjs/throttler` ships CommonJS that requires ESM-only Nest packages,
 * which fails on Vercel's Node runtime. This guard keeps the same behaviour
 * with ESM-native code. For distributed limits, use Vercel Firewall instead.
 */
@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly buckets = new Map<string, RateLimitBucket>();
  private readonly defaultLimit = 60;
  private readonly defaultTtlMs = 60_000;

  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const options =
      this.reflector.getAllAndOverride<RateLimitOptions | undefined>(
        RATE_LIMIT_KEY,
        [context.getHandler(), context.getClass()],
      ) ?? { limit: this.defaultLimit, ttlMs: this.defaultTtlMs };

    const request = context.switchToHttp().getRequest<RateLimitRequest>();
    const now = Date.now();
    const key = `${this.getClientId(request)}:${context.getClass().name}.${context.getHandler().name}`;

    if (this.buckets.size > 1_000) {
      for (const [bucketKey, bucket] of this.buckets) {
        if (bucket.resetAt <= now) this.buckets.delete(bucketKey);
      }
    }

    const bucket = this.buckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      this.buckets.set(key, { count: 1, resetAt: now + options.ttlMs });
      return true;
    }

    if (bucket.count >= options.limit) {
      throw new HttpException('Too Many Requests', HttpStatus.TOO_MANY_REQUESTS);
    }

    bucket.count += 1;
    return true;
  }

  private getClientId(request: RateLimitRequest): string {
    const forwarded = request.headers?.['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.trim()) {
      return forwarded.split(',')[0].trim();
    }
    if (Array.isArray(forwarded) && forwarded.length > 0) {
      return forwarded[0].split(',')[0].trim();
    }
    return request.ip ?? 'unknown';
  }
}
