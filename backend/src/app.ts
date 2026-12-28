import 'reflect-metadata';
import { Controller, Get, type LogLevel, Module, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { TypeOrmModule } from '@nestjs/typeorm';
import type { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import { DataSource } from 'typeorm';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { ErrorFilter, fromValidation } from './common/errors.js';
import { RateLimiter } from './common/rate-limit.js';
import { config } from './config.js';
import { DashboardController } from './dashboard/dashboard.controller.js';
import { AdminContentController, ContentController } from './content/content.controller.js';
import { ContentService } from './content/content.service.js';
import { dataSourceOptions } from './data-source.js';
import { AdminDocumentsController, DocumentsController } from './documents/documents.controller.js';
import { DocumentsService } from './documents/documents.service.js';
import { AdminGalleryController, GalleryController } from './gallery/gallery.controller.js';
import { GalleryService } from './gallery/gallery.service.js';
import { AdminInquiriesController, InquiriesController } from './inquiries/inquiries.controller.js';
import { InquiriesService } from './inquiries/inquiries.service.js';
import { AdminMediaController, MediaController } from './media/media.controller.js';
import { MediaService } from './media/media.service.js';
import { DatabaseStorage, MediaStorage } from './media/storage.js';
import { AdminNoticesController, NoticesController } from './notices/notices.controller.js';
import { NoticesService } from './notices/notices.service.js';

@Controller('health')
class HealthController {
  constructor(private readonly db: DataSource) {}

  @Get()
  async check() {
    await this.db.query('SELECT 1');
    return { ok: true };
  }

  /** For the keep-awake request. Stays away from the database, so that one can still sleep. */
  @Get('awake')
  awake() {
    return { ok: true };
  }
}

@Module({
  imports: [TypeOrmModule.forRoot(dataSourceOptions)],
  controllers: [
    HealthController, AuthController, DashboardController, NoticesController, AdminNoticesController,
    MediaController, AdminMediaController, DocumentsController, AdminDocumentsController, GalleryController, AdminGalleryController,
    InquiriesController, AdminInquiriesController, ContentController, AdminContentController,
  ],
  providers: [
    RateLimiter, AuthService, MediaService, DocumentsService, NoticesService, GalleryService, InquiriesService, ContentService,
    { provide: MediaStorage, useClass: DatabaseStorage },
  ],
})
class AppModule {}

export async function createApp(logger: LogLevel[] = ['log', 'warn', 'error']): Promise<NestExpressApplication> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { logger });
  app.set('trust proxy', config.trustProxyHops);
  app.setGlobalPrefix('api/v1');
  app.use(helmet());
  app.use((request: Request, response: Response, next: NextFunction) => {
    response.setHeader('Cache-Control', 'no-store');
    // Browsers always name the origin on writes. Anything from another site stops here.
    const { origin } = request.headers;
    const safe = ['GET', 'HEAD', 'OPTIONS'].includes(request.method);
    if (!safe && origin && !config.allowedOrigins.includes(origin)) {
      return void response.status(403).json({ code: 'origin_rejected', message: 'This request came from an unknown site.' });
    }
    next();
  });
  app.useGlobalPipes(new ValidationPipe({
    transform: true, whitelist: true, forbidNonWhitelisted: true, stopAtFirstError: true,
    exceptionFactory: fromValidation,
  }));
  app.useGlobalFilters(new ErrorFilter());
  app.enableShutdownHooks();
  return app;
}
