import { AppDataSource } from "../config/database";
import { Notice } from "../entities/Notice";
import { Repository } from "typeorm";

export class NoticeService {
  private noticeRepo: Repository<Notice>;

  constructor() {
    this.noticeRepo = AppDataSource.getRepository(Notice);
  }

  async getNotices(filters: any) {
    const limit = filters?.limit ? parseInt(filters.limit as string) : undefined;
    const skip = filters?.skip ? parseInt(filters.skip as string) : undefined;

    // Create a clean where object by removing pagination params
    const where = { ...filters };
    delete where.limit;
    delete where.skip;

    return await this.noticeRepo.find({
      where: Object.keys(where).length > 0 ? where : undefined,
      order: { createdAt: "DESC" },
      take: limit,
      skip: skip
    });
  }

  async createNotice(data: Partial<Notice>) {
    const notice = this.noticeRepo.create(data);
    return await this.noticeRepo.save(notice);
  }

  async updateNotice(id: string, data: Partial<Notice>) {
    await this.noticeRepo.update(id, data);
    return await this.noticeRepo.findOne({ where: { id } });
  }

  async deleteNotice(id: string) {
    return await this.noticeRepo.delete(id);
  }
}
