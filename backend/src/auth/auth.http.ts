import { type CanActivate, type ExecutionContext, Injectable } from '@nestjs/common';
import type { CookieOptions, Request } from 'express';
import { ApiError } from '../common/errors.js';
import { config } from '../config.js';
import type { Admin } from '../entities.js';
import { AuthService, csrfMatches } from './auth.service.js';

// The __Host- prefix makes browsers insist on Secure, Path=/ and no Domain.
export const COOKIE = config.production ? '__Host-jcc_session' : 'jcc_session';
export const cookieOptions: CookieOptions = {
  httpOnly: true, secure: config.production, sameSite: 'lax', path: '/',
};

export type AdminRequest = Request & { admin: Admin; sessionToken: string };

export function readToken(request: Request): string | undefined {
  for (const part of (request.headers.cookie ?? '').split(';')) {
    const at = part.indexOf('=');
    if (at > 0 && part.slice(0, at).trim() === COOKIE) return part.slice(at + 1).trim();
  }
  return undefined;
}

/** Requires a live ADMIN session, plus the CSRF token on anything that changes data. */
@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AdminRequest>();
    const token = readToken(request);
    const admin = await this.auth.findAdmin(token);
    if (!admin || !token) throw new ApiError(401, 'unauthenticated', 'Your session has ended. Please sign in again.');
    if (request.method !== 'GET' && request.method !== 'HEAD' && !csrfMatches(token, request.headers['x-csrf-token'])) {
      throw new ApiError(403, 'csrf_failed', 'The request could not be verified. Refresh the page and try again.');
    }
    request.admin = admin;
    request.sessionToken = token;
    return true;
  }
}
