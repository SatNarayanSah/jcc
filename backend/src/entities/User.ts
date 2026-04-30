import { Entity, Column } from "typeorm";
import { BaseEntity } from "./BaseEntity";

export enum UserRole {
  SUPER_ADMIN = "super-admin",
  ADMIN = "admin",
  ACCOUNTANT = "accountant",
  LIBRARIAN = "librarian",
  TEACHER = "teacher",
  CLASS_TEACHER = "class-teacher",
  STUDENT = "student",
  PARENT = "parent",
}

@Entity("users")
export class User extends BaseEntity {
  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  username: string;

  @Column({ select: false })
  passwordHash: string;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.STUDENT,
  })
  role: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  profilePhoto: string;

  @Column({ default: false })
  twoFactorEnabled: boolean;

  @Column({ nullable: true, select: false })
  twoFactorSecret: string;

  @Column({ nullable: true })
  lastLoginAt: Date;
}
