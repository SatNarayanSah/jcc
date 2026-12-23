import {
  Body, Controller, Delete, Get, HttpCode, Param, Post, Req, Res, UploadedFile, UseGuards, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import type { Request, Response } from 'express';
import { AdminGuard, readToken } from '../auth/auth.http.js';
import { AuthService } from '../auth/auth.service.js';
import { Trim } from '../common/dto.js';
import { ApiError, invalid, notFound } from '../common/errors.js';
import { imageView, MAX_UPLOAD_BYTES, MediaService } from './media.service.js';
import { MediaStorage } from './storage.js';

class UploadDto {
  @Trim()
  @IsString({ message: 'Describe the image.' })
  @IsNotEmpty({ message: 'Describe the image for people who cannot see it.' })
  @MaxLength(300, { message: 'The description can be at most 300 characters.' })
  altText: string;
}

@Controller('admin/media')
@UseGuards(AdminGuard)
export class AdminMediaController {
  constructor(private readonly media: MediaService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_UPLOAD_BYTES, files: 1, fields: 5 } }))
  async upload(@UploadedFile() file: Express.Multer.File | undefined, @Body() dto: UploadDto) {
    if (!file) throw invalid({ file: 'Choose an image to upload.' });
    return imageView(await this.media.create(file.buffer, dto.altText));
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id') id: string) {
    if (!(await this.media.removeIfUnused(id))) {
      throw new ApiError(409, 'media_unavailable', 'This image is in use or has already been removed.');
    }
  }
}

@Controller('media')
export class MediaController {
  constructor(
    private readonly media: MediaService,
    private readonly storage: MediaStorage,
    private readonly auth: AuthService,
  ) {}

  @Get(':id/:variant')
  async serve(
    @Param('id') id: string, @Param('variant') variant: string,
    @Req() request: Request, @Res() response: Response,
  ) {
    if (variant !== 'image' && variant !== 'thumbnail') throw notFound('This image');
    const media = await this.media.findServable(id, async () => !!(await this.auth.findAdmin(readToken(request))));
    // Browsers may keep a copy but must check back every time, so hidden images disappear at once.
    response.setHeader('Cache-Control', 'private, no-cache');
    response.setHeader('ETag', `"${media.id}-${variant}"`);
    if (request.headers['if-none-match'] === `"${media.id}-${variant}"`) return void response.status(304).end();

    const file = await this.storage.open(variant === 'image' ? media.storageKey : media.thumbnailKey);
    if (!file) throw notFound('This image');
    response.setHeader('Content-Type', media.mimeType);
    response.setHeader('Content-Length', file.size);
    file.stream.on('error', () => response.destroy()).pipe(response);
  }
}
