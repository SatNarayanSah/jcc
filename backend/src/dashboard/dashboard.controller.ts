import { Controller, Get, UseGuards } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { AdminGuard } from '../auth/auth.http.js';
import { GalleryPhoto, Inquiry, Notice } from '../entities.js';
import { inquirySummary } from '../inquiries/inquiries.dto.js';

@Controller('admin/dashboard')
@UseGuards(AdminGuard)
export class DashboardController {
  constructor(private readonly db: DataSource) {}

  @Get()
  async summary() {
    const [newInquiries, publishedNotices, visiblePhotos, recent] = await Promise.all([
      this.db.getRepository(Inquiry).countBy({ status: 'new' }),
      this.db.getRepository(Notice).countBy({ status: 'published' }),
      this.db.getRepository(GalleryPhoto).countBy({ visible: true }),
      this.db.getRepository(Inquiry).find({ order: { createdAt: 'DESC', id: 'DESC' }, take: 5 }),
    ]);
    return {
      counts: { newInquiries, publishedNotices, visiblePhotos },
      recentInquiries: recent.map(inquirySummary),
    };
  }
}
