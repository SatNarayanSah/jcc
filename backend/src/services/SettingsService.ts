import { AppDataSource } from "../config/database";
import { CollegeSettings } from "../entities/CollegeSettings";
import { Repository } from "typeorm";

export class SettingsService {
  private settingsRepo: Repository<CollegeSettings>;

  constructor() {
    this.settingsRepo = AppDataSource.getRepository(CollegeSettings);
  }

  async getSettings() {
    const settings = await this.settingsRepo.find();
    return settings[0] || null;
  }

  async updateSettings(data: Partial<CollegeSettings>) {
    const settings = await this.getSettings();
    if (settings) {
      this.settingsRepo.merge(settings, data);
      return await this.settingsRepo.save(settings);
    } else {
      const newSettings = this.settingsRepo.create(data);
      return await this.settingsRepo.save(newSettings);
    }
  }
}
