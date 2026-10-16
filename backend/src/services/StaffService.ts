import { AppDataSource } from "../config/database";
import { Staff } from "../entities/Staff";
import { User, UserRole } from "../entities/User";
import { Repository } from "typeorm";

export class StaffService {
  private staffRepo: Repository<Staff>;
  private userRepo: Repository<User>;

  constructor() {
    this.staffRepo = AppDataSource.getRepository(Staff);
    this.userRepo = AppDataSource.getRepository(User);
  }

  async getAllStaff(filters: any) {
    const limit = filters?.limit ? parseInt(filters.limit as string) : undefined;
    const skip = filters?.skip ? parseInt(filters.skip as string) : undefined;

    const where = { ...filters };
    delete where.limit;
    delete where.skip;

    return await this.staffRepo.find({ 
      where: Object.keys(where).length > 0 ? where : undefined, 
      relations: ["user"],
      take: limit,
      skip: skip
    });
  }

  async getStaffById(id: string) {
    return await this.staffRepo.findOne({ where: { id }, relations: ["user"] });
  }

  async createStaff(staffData: any, userData: any) {
    const user = this.userRepo.create({
      ...userData,
      role: userData.role || UserRole.TEACHER,
    });
    const savedUser = await this.userRepo.save(user);

    const staff = this.staffRepo.create({
      ...staffData,
      user: savedUser,
    });
    return await this.staffRepo.save(staff);
  }

  async updateStaff(id: string, data: any) {
    await this.staffRepo.update(id, data);
    return await this.getStaffById(id);
  }
}
