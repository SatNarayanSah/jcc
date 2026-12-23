import { Body, Controller, Get, HttpCode, Post, Req, Res, UseGuards } from '@nestjs/common';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import type { Request, Response } from 'express';
import { RateLimiter } from '../common/rate-limit.js';
import { config } from '../config.js';
import type { Admin } from '../entities.js';
import { AdminGuard, type AdminRequest, COOKIE, cookieOptions, readToken } from './auth.http.js';
import { AuthService, csrfTokenFor, normalizeEmail } from './auth.service.js';

class LoginDto {
  @IsString({ message: 'Enter your email.' })
  @IsNotEmpty({ message: 'Enter your email.' })
  @MaxLength(254, { message: 'This email is too long.' })
  email: string;

  @IsString({ message: 'Enter your password.' })
  @IsNotEmpty({ message: 'Enter your password.' })
  @MaxLength(200, { message: 'This password is too long.' })
  password: string;
}

const identity = (admin: Admin, token: string) => ({
  admin: { id: String(admin.id), email: admin.email },
  csrfToken: csrfTokenFor(token),
});

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService, private readonly limiter: RateLimiter) {}

  @Post('login')
  @HttpCode(200)
  async login(@Body() dto: LoginDto, @Req() request: Request, @Res({ passthrough: true }) response: Response) {
    // One limit per account and address, and a wider one per address.
    const accountKey = `login:${request.ip}:${normalizeEmail(dto.email)}`;
    this.limiter.hit(`login:${request.ip}`, config.loginLimit * 5, config.loginWindowMs);
    this.limiter.hit(accountKey, config.loginLimit, config.loginWindowMs);
    const { admin, token, expiresAt } = await this.auth.login(dto.email, dto.password, readToken(request));
    this.limiter.clear(accountKey);
    response.cookie(COOKIE, token, { ...cookieOptions, expires: expiresAt });
    return identity(admin, token);
  }

  @Post('logout')
  @HttpCode(204)
  @UseGuards(AdminGuard)
  async logout(@Req() request: AdminRequest, @Res({ passthrough: true }) response: Response) {
    await this.auth.revoke(request.sessionToken);
    response.clearCookie(COOKIE, cookieOptions);
  }

  @Get('me')
  @UseGuards(AdminGuard)
  me(@Req() request: AdminRequest) {
    return identity(request.admin, request.sessionToken);
  }
}
