import {
  Controller, Delete, Get, HttpCode, Param, Post, Req, Res, UploadedFile, UseGuards, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Request, Response } from 'express';
import { AdminGuard, readToken } from '../auth/auth.http.js';
import { AuthService } from '../auth/auth.service.js';
import { ApiError, invalid, notFound } from '../common/errors.js';
import { MAX_UPLOAD_BYTES } from '../media/media.service.js';
import { MediaStorage } from '../media/storage.js';
import { DOCUMENT_FILES, type DocumentVariant } from './document-files.js';
import { DocumentsService, documentView } from './documents.service.js';

@Controller('admin/documents')
@UseGuards(AdminGuard)
export class AdminDocumentsController {
  constructor(private readonly documents: DocumentsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_UPLOAD_BYTES, files: 1, fields: 5 } }))
  async upload(@UploadedFile() file: Express.Multer.File | undefined) {
    if (!file) throw invalid({ file: 'Choose a PDF to upload.' });
    return documentView(await this.documents.create(file.buffer, file.originalname));
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id') id: string) {
    if (!(await this.documents.removeIfUnused(id))) {
      throw new ApiError(409, 'media_unavailable', 'This PDF is in use or has already been removed.');
    }
  }
}

@Controller('documents')
export class DocumentsController {
  constructor(
    private readonly documents: DocumentsService,
    private readonly storage: MediaStorage,
    private readonly auth: AuthService,
  ) {}

  @Get(':id/:variant')
  async serve(
    @Param('id') id: string, @Param('variant') variant: string,
    @Req() request: Request, @Res() response: Response,
  ) {
    if (!Object.hasOwn(DOCUMENT_FILES, variant)) throw notFound('This PDF');
    const document = await this.documents.findServable(id, async () => !!(await this.auth.findAdmin(readToken(request))));
    const { key, type } = DOCUMENT_FILES[variant as DocumentVariant];
    // As for images: browsers check back every time, so an archived notice takes its PDF with it.
    const etag = `"${document.id}-${variant}"`;
    response.setHeader('Cache-Control', 'private, no-cache');
    response.setHeader('ETag', etag);
    if (request.headers['if-none-match'] === etag) return void response.status(304).end();

    const file = await this.storage.open(key(document.id));
    if (!file) throw notFound('This PDF');
    response.setHeader('Content-Type', type);
    response.setHeader('Content-Length', file.size);
    if (variant === 'file') {
      response.setHeader('Content-Disposition', `inline; filename="notice.pdf"; filename*=UTF-8''${encodeURIComponent(document.name).replace(/['()]/g, escape)}`);
    }
    file.stream.on('error', () => response.destroy()).pipe(response);
  }
}
