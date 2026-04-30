import { AppDataSource } from "../config/database";
import { User, UserRole } from "../entities/User";
import { Like, Repository } from "typeorm";
import * as bcrypt from "bcryptjs";
import * as crypto from "crypto";
import { sendVerificationEmail } from "../utils/email";

export class UserService {
  private userRepository: Repository<User>;

  constructor() {
    this.userRepository = AppDataSource.getRepository(User);
  }

  // Role-based creation rules
  private readonly roleCreationRules: Record<UserRole, UserRole[]> = {
    [UserRole.SUPER_ADMIN]: [UserRole.TENANT_ADMIN, UserRole.ADMIN],
    [UserRole.TENANT_ADMIN]: [UserRole.ADMIN],
    [UserRole.ADMIN]: [
      UserRole.FACULTY,
      UserRole.STAFF,
      UserRole.ACCOUNTANT,
      UserRole.LIBRARIAN,
      UserRole.TEACHER,
      UserRole.CLASS_TEACHER,
      UserRole.HOSTEL_WARDEN,
      UserRole.TRANSPORT_MANAGER,
      UserRole.STUDENT,
      UserRole.PARENT,
    ],
    [UserRole.FACULTY]: [],
    [UserRole.STAFF]: [],
    [UserRole.ACCOUNTANT]: [],
    [UserRole.LIBRARIAN]: [],
    [UserRole.TEACHER]: [],
    [UserRole.CLASS_TEACHER]: [],
    [UserRole.STUDENT]: [],
    [UserRole.PARENT]: [],
    [UserRole.HOSTEL_WARDEN]: [],
    [UserRole.TRANSPORT_MANAGER]: [],
  };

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

  /**
   * Create user with role-based authorization
   * - SUPER_ADMIN can create ADMIN
   * - ADMIN can create ACCOUNTANT, LIBRARIAN, TEACHER, etc.
   */
  async createUser(userData: Partial<User>, creatorId?: string, creatorRole?: UserRole) {
    const { email, username, mobile, role, password } = userData;
    
    // Check for duplicate
    const existingUser = await this.userRepository.findOne({
      where: [{ email }, { username }, { mobile }],
    });

    if (existingUser) {
      throw new Error("Email, username, or mobile already exists");
    }

    // Check role-based permissions if creatorRole is provided
    if (creatorRole) {
      const allowedRoles = this.roleCreationRules[creatorRole];
      if (!allowedRoles.includes(role as UserRole)) {
        throw new Error(
          `${creatorRole} can only create users with roles: ${allowedRoles.join(", ") || "none"}`
        );
      }
    }

    // Hash password if provided
    if (password) {
      userData.password = await bcrypt.hash(password, 12);
    }

    // Generate verification token
    const verificationToken = crypto.randomBytes(32).toString("hex");
    userData.emailVerificationToken = verificationToken;
    userData.isEmailVerified = false;
    userData.mustChangePassword = true;

    const user = this.userRepository.create(userData);
    const savedUser = await this.userRepository.save(user);

    // Send verification email
    if (savedUser.email) {
      try {
        await sendVerificationEmail(savedUser.email, verificationToken);
      } catch (err) {
        console.error("Failed to send verification email:", (err as Error).message);
        // We don't throw error here to allow user creation to succeed
      }
    }

    return savedUser;
  }

  async createUserAsAdmin(userData: Partial<User>, creatorRole: UserRole) {
    return this.createUser(userData, undefined, creatorRole);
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
    user.password = await bcrypt.hash(newPassword, 12);
    user.mustChangePassword = true;
    return await this.userRepository.save(user);
  }
}
