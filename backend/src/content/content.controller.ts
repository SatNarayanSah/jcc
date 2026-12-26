import { Body, Controller, Get, Param, Put, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/auth.http.js';
import { ContentService } from './content.service.js';

@Controller('content')
export class ContentController {
  constructor(private readonly content: ContentService) {}

  @Get()
  read() {
    return this.content.readAll();
  }
}

@Controller('admin/content')
@UseGuards(AdminGuard)
export class AdminContentController {
  constructor(private readonly content: ContentService) {}

  @Get()
  list() {
    return this.content.listForStaff();
  }

  @Get(':key')
  read(@Param('key') key: string) {
    return this.content.readForStaff(key);
  }

  /** The service checks the values against the section's own description. */
  @Put(':key')
  save(@Param('key') key: string, @Body() body: Record<string, unknown>) {
    return this.content.save(key, body?.version, body?.data);
  }
}
