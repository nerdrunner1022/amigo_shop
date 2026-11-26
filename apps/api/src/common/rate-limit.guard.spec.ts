import { ExecutionContext, HttpException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { describe, expect, it, vi } from 'vitest';
import { RateLimitGuard } from './rate-limit.guard.js';

function createContext(ip = '127.0.0.1'): ExecutionContext {
  const request = { ip, headers: {} };
  return {
    getClass: () => class TestController {},
    getHandler: () => () => undefined,
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
}

describe('RateLimitGuard', () => {
  it('allows requests under the limit and rejects requests over it', () => {
    const reflector = {
      getAllAndOverride: vi.fn().mockReturnValue({ limit: 2, ttlMs: 60_000 }),
    } as unknown as Reflector;
    const guard = new RateLimitGuard(reflector);
    const context = createContext();

    expect(guard.canActivate(context)).toBe(true);
    expect(guard.canActivate(context)).toBe(true);
    expect(() => guard.canActivate(context)).toThrow(HttpException);
  });

  it('uses the default limit when a route has no metadata', () => {
    const reflector = {
      getAllAndOverride: vi.fn().mockReturnValue(undefined),
    } as unknown as Reflector;
    const guard = new RateLimitGuard(reflector);
    const context = createContext('192.0.2.1');

    for (let i = 0; i < 60; i += 1) {
      expect(guard.canActivate(context)).toBe(true);
    }
    expect(() => guard.canActivate(context)).toThrow(HttpException);
  });
});
