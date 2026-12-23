import { Injectable } from '@nestjs/common';
import { ApiError } from './errors.js';

/** Fixed-window limits held in memory. Suits the single API process this project runs. */
@Injectable()
export class RateLimiter {
  private readonly windows = new Map<string, { count: number; resetAt: number }>();

  hit(key: string, limit: number, windowMs: number): void {
    const now = Date.now();
    if (this.windows.size > 10_000) {
      for (const [name, entry] of this.windows) if (entry.resetAt <= now) this.windows.delete(name);
    }
    let entry = this.windows.get(key);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      this.windows.set(key, entry);
    }
    entry.count += 1;
    if (entry.count > limit) {
      const seconds = Math.ceil((entry.resetAt - now) / 1000);
      const minutes = Math.ceil(seconds / 60);
      throw new ApiError(
        429, 'rate_limited',
        `Too many attempts. Please try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`,
        undefined, seconds,
      );
    }
  }

  clear(key: string): void {
    this.windows.delete(key);
  }
}
