import {
  Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Put, Query, UseGuards,
} from '@nestjs/common';
import {
  ArrayMaxSize, ArrayMinSize, ArrayUnique, IsArray, IsBoolean, IsIn, IsNotEmpty, IsOptional, IsString, IsUUID,
  Matches, MaxLength,
} from 'class-validator';
import { AdminGuard } from '../auth/auth.http.js';
import { IdPipe, Omittable, PageQuery, Trim } from '../common/dto.js';
import { adminPhoto, GalleryService } from './gallery.service.js';

class AdminGalleryQuery extends PageQuery {
  @IsOptional()
  @IsIn(['true', 'false'], { message: 'Visible must be true or false.' })
  visible?: 'true' | 'false';
}

class PhotoFields {
  @Omittable() @Trim()
  @IsString({ message: 'The caption must be text.' })
  @MaxLength(300, { message: 'The caption can be at most 300 characters.' })
  caption?: string;

  @Omittable()
  @IsBoolean({ message: 'Visible must be true or false.' })
  visible?: boolean;
}

class CreatePhotoDto extends PhotoFields {
  @IsUUID('4', { message: 'Upload an image first.' })
  mediaId: string;
}

class UpdatePhotoDto extends PhotoFields {
  @Omittable() @Trim()
  @IsString({ message: 'Describe the image.' })
  @IsNotEmpty({ message: 'Describe the image for people who cannot see it.' })
  @MaxLength(300, { message: 'The description can be at most 300 characters.' })
  altText?: string;
}

class ReorderDto {
  @IsArray({ message: 'Send the photo IDs in order.' })
  @ArrayMinSize(1, { message: 'Send at least one photo.' })
  @ArrayMaxSize(500, { message: 'Send at most 500 photos.' })
  @ArrayUnique({ message: 'Each photo can appear once.' })
  @Matches(/^[1-9]\d{0,17}$/, { each: true, message: 'A photo ID is not valid.' })
  ids: string[];
}

@Controller('gallery')
export class GalleryController {
  constructor(private readonly gallery: GalleryService) {}

  @Get()
  list(@Query() query: PageQuery) {
    return this.gallery.listPublic(query);
  }
}

@Controller('admin/gallery')
@UseGuards(AdminGuard)
export class AdminGalleryController {
  constructor(private readonly gallery: GalleryService) {}

  @Get()
  list(@Query() query: AdminGalleryQuery) {
    return this.gallery.listAdmin(query);
  }

  @Post()
  async create(@Body() dto: CreatePhotoDto) {
    return adminPhoto(await this.gallery.create(dto));
  }

  @Put('order')
  @HttpCode(204)
  reorder(@Body() dto: ReorderDto) {
    return this.gallery.reorder(dto.ids);
  }

  @Patch(':id')
  async update(@Param('id', IdPipe) id: string, @Body() dto: UpdatePhotoDto) {
    return adminPhoto(await this.gallery.update(id, dto));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', IdPipe) id: string) {
    return this.gallery.remove(id);
  }
}
