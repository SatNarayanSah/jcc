import { AppDataSource } from "../config/database";
import { User, UserRole } from "../entities/User";
import { Like, Repository } from "typeorm";

export class UserService {
  private userRepository: Repository<User>;

  constructor() {
    this.userRepository = AppDataSource.getRepository(User);
  }

  async getAllUsers(filters: {
    page?: number;
    limit?: number;
    role?: UserRole;
    isActive?: boolean;
    search?: string;
  }) {
    const { page = 1, limit = 20, role, isActive, search } = filters;
    const queryBuilder = this.userRepository.createQueryBuilder("user");

    if (role) queryBuilder.andWhere("user.role = :role", { role });
    if (isActive !== undefined) queryBuilder.andWhere("user.isActive = :isActive", { isActive });
    if (search) {
      queryBuilder.andWhere(
        "(user.username ILIKE :search OR user.email ILIKE :search OR user.mobile ILIKE :search)",
        { search: `%${search}%` }
      );
    }

    const [users, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy("user.createdAt", "DESC")
      .getManyAndCount();

    return {
      users,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async createUser(userData: Partial<User>) {
    const { email, username, mobile } = userData;
    const existingUser = await this.userRepository.findOne({
      where: [{ email }, { username }, { mobile }],
    });

    if (existingUser) {
      throw new Error("Email, username, or mobile already exists");
    }

    const user = this.userRepository.create(userData);
    return await this.userRepository.save(user);
  }

  async getUserById(id: string) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) throw new Error("User not found");
    return user;
  }

  async updateUser(id: string, updateData: Partial<User>) {
    const user = await this.getUserById(id);
    const { password, ...data } = updateData;
    this.userRepository.merge(user, data);
    return await this.userRepository.save(user);
  }

  async deactivateUser(id: string) {
    const user = await this.getUserById(id);
    user.isActive = false;
    return await this.userRepository.save(user);
  }

  async resetPassword(id: string, newPassword: string) {
    const user = await this.getUserById(id);
    user.password = newPassword;
    return await this.userRepository.save(user);
  }
}
