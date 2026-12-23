import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { contains, paginate } from '../common/dto.js';
import { isDbError, notFound } from '../common/errors.js';
import { Inquiry } from '../entities.js';
import { type CreateInquiryDto, type InquirySearchDto, inquirySummary, type UpdateInquiryDto } from './inquiries.dto.js';

@Injectable()
export class InquiriesService {
  constructor(private readonly db: DataSource) {}

  private get repo() {
    return this.db.getRepository(Inquiry);
  }

  isStored(submissionId: string): Promise<boolean> {
    return this.repo.existsBy({ submissionId });
  }

  async create(dto: CreateInquiryDto): Promise<void> {
    try {
      await this.repo.insert(this.repo.create({
        submissionId: dto.submissionId,
        fullName: dto.fullName,
        phone: dto.phone,
        email: dto.email ?? null,
        programInterest: dto.programInterest ?? null,
        message: dto.message ?? null,
        consentAt: new Date(),
        status: 'new',
        privateNotes: '',
      }));
    } catch (error) {
      // Two copies of one submission raced. The unique key kept a single record, which is the goal.
      if (!isDbError(error, 'ER_DUP_ENTRY')) throw error;
    }
  }

  list(query: InquirySearchDto) {
    const builder = this.repo.createQueryBuilder('i').where('1 = 1')
      .orderBy('i.createdAt', 'DESC').addOrderBy('i.id', 'DESC');
    if (query.status) builder.andWhere('i.status = :status', { status: query.status });
    if (query.q) {
      const digits = query.q.replace(/\D/g, '');
      const phoneLike = digits.length >= 3 && /^[\d\s()+.-]+$/.test(query.q);
      // Compare digits only, so 9800000001 also finds "980-000-0001".
      builder.andWhere(
        phoneLike
          ? "(i.fullName LIKE :q OR REGEXP_REPLACE(i.phone, '[^0-9]', '') LIKE :digits)"
          : '(i.fullName LIKE :q OR i.phone LIKE :q)',
        { q: contains(query.q), digits: `%${digits}%` },
      );
    }
    return paginate(builder, query, inquirySummary);
  }

  async find(id: string): Promise<Inquiry> {
    const inquiry = await this.repo.findOneBy({ id });
    if (!inquiry) throw notFound('This inquiry');
    return inquiry;
  }

  async update(id: string, dto: UpdateInquiryDto): Promise<Inquiry> {
    const inquiry = await this.find(id);
    if (dto.status !== undefined) inquiry.status = dto.status;
    if (dto.privateNotes !== undefined) inquiry.privateNotes = dto.privateNotes;
    return this.repo.save(inquiry);
  }

  async remove(id: string): Promise<void> {
    await this.find(id);
    await this.repo.delete({ id });
  }
}
