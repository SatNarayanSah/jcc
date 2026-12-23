import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/auth.http.js';
import { IdPipe } from '../common/dto.js';
import {
  adminNoticeDetail, AdminNoticeQuery, noticeDetail, PublicNoticeQuery, UpdateNoticeDto,
} from './notices.dto.js';
import { NoticesService } from './notices.service.js';

@Controller('notices')
export class NoticesController {
  constructor(private readonly notices: NoticesService) {}

  @Get()
  list(@Query() query: PublicNoticeQuery) {
    return this.notices.listPublic(query);
  }

  @Get(':slug')
  async find(@Param('slug') slug: string) {
    return noticeDetail(await this.notices.findPublic(slug));
  }
}

@Controller('admin/notices')
@UseGuards(AdminGuard)
export class AdminNoticesController {
  constructor(private readonly notices: NoticesService) {}

  @Get()
  list(@Query() query: AdminNoticeQuery) {
    return this.notices.listAdmin(query);
  }

  @Post()
  async create(@Body() dto: UpdateNoticeDto) {
    return adminNoticeDetail(await this.notices.create(dto));
  }

  @Get(':id')
  async find(@Param('id', IdPipe) id: string) {
    return adminNoticeDetail(await this.notices.find(id));
  }

  @Patch(':id')
  async update(@Param('id', IdPipe) id: string, @Body() dto: UpdateNoticeDto) {
    return adminNoticeDetail(await this.notices.update(id, dto));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', IdPipe) id: string) {
    return this.notices.remove(id);
  }
}
