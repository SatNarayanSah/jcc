import { AppDataSource } from "../config/database";
import { Notice } from "../entities/Notice";
import { Repository } from "typeorm";

export class NoticeService {
  private noticeRepo: Repository<Notice>;

  constructor() {
    this.noticeRepo = AppDataSource.getRepository(Notice);
  }

  async getNotices(filters: any) {
    return await this.noticeRepo.find({
      where: filters,
      order: { createdAt: "DESC" }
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
