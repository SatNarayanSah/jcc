import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { AdminGuard } from '../auth/auth.http.js';
import { IdPipe } from '../common/dto.js';
import { ApiError } from '../common/errors.js';
import { RateLimiter } from '../common/rate-limit.js';
import { config } from '../config.js';
import { CreateInquiryDto, inquiryDetail, InquiryQuery, InquirySearchDto, UpdateInquiryDto } from './inquiries.dto.js';
import { InquiriesService } from './inquiries.service.js';

@Controller('inquiries')
export class InquiriesController {
  constructor(private readonly inquiries: InquiriesService, private readonly limiter: RateLimiter) {}

  @Post()
  async create(@Body() dto: CreateInquiryDto, @Req() request: Request) {
    if (dto.website) {
      // Say so plainly: an over-eager autofill must never look like a stored inquiry.
      throw new ApiError(400, 'not_accepted', 'Your inquiry could not be sent. Reload the page and try again.');
    }
    // A retry of something already stored is confirmed without using up the limit.
    if (!(await this.inquiries.isStored(dto.submissionId))) {
      this.limiter.hit(`inquiry:${request.ip}`, config.inquiryLimit, config.inquiryWindowMs);
      await this.inquiries.create(dto);
    }
    return { received: true };
  }
}

@Controller('admin/inquiries')
@UseGuards(AdminGuard)
export class AdminInquiriesController {
  constructor(private readonly inquiries: InquiriesService) {}

  @Get()
  list(@Query() query: InquiryQuery) {
    return this.inquiries.list(query);
  }

  /** Search text is personal data, so it travels in the body rather than the address. */
  @Post('search')
  @HttpCode(200)
  search(@Body() dto: InquirySearchDto) {
    return this.inquiries.list(dto);
  }

  @Get(':id')
  async find(@Param('id', IdPipe) id: string) {
    return inquiryDetail(await this.inquiries.find(id));
  }

  @Patch(':id')
  async update(@Param('id', IdPipe) id: string, @Body() dto: UpdateInquiryDto) {
    return inquiryDetail(await this.inquiries.update(id, dto));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', IdPipe) id: string) {
    return this.inquiries.remove(id);
  }
}
