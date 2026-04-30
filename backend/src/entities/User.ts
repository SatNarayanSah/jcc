import { Entity, Column, BeforeInsert } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import * as bcrypt from "bcryptjs";

export enum UserRole {
  SUPER_ADMIN = "super_admin",
  ADMIN = "admin",
  FACULTY = "faculty",
  STAFF = "staff",
  ACCOUNTANT = "accountant",
  LIBRARIAN = "librarian",
  TEACHER = "teacher",
  CLASS_TEACHER = "class_teacher",
  STUDENT = "student",
  PARENT = "parent",
  HOSTEL_WARDEN = "hostel_warden",
  TRANSPORT_MANAGER = "transport_manager",
}

@Entity("users")
export class User extends BaseEntity {
  @Column({ unique: true })
  username: string;

  @Column({ select: false })
  password: string;

  @Column({ nullable: true, unique: true })
  email: string;

  @Column({ nullable: true, unique: true })
  mobile: string;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.STUDENT,
  })
  role: UserRole;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isEmailVerified: boolean;

  // Enforced for admin-created accounts: user must change password before using the system.
  @Column({ default: false })
  mustChangePassword: boolean;

  @Column({ nullable: true })
  emailVerificationToken: string;

  @Column({ nullable: true })
  passwordResetToken: string;

  @Column({ type: "timestamp", nullable: true })
  passwordResetExpires: Date;

  @Column({ default: false })
  twoFactorEnabled: boolean;

  @Column({ nullable: true, select: false })
  twoFactorSecret: string;

  @Column({ nullable: true })
  otp: string;

  @Column({ type: "timestamp", nullable: true })
  otpExpiresAt: Date;

  @Column({ nullable: true, select: false })
  refreshToken: string;

  @Column({ nullable: true })
  lastLogin: Date;

  @Column({ nullable: true })
  profilePhoto: string;

  @Column({ type: "jsonb", nullable: true })
  loginHistory: object[];

  async comparePassword(plainText: string): Promise<boolean> {
    return bcrypt.compare(plainText, this.password);
  }
}
