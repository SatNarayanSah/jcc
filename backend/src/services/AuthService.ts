import { AppDataSource } from "../config/database";
import { User } from "../entities/User";
import { generateAccessToken, generateRefreshToken } from "../utils/auth";
import { Repository } from "typeorm";
import * as bcrypt from "bcryptjs";
import crypto from "crypto";
import { sendVerificationEmail, sendPasswordResetEmail } from "../utils/email";

export class AuthService {
  private userRepository: Repository<User>;

  constructor() {
    this.userRepository = AppDataSource.getRepository(User);
  }

  async login(username: string, password: string) {
    if (!username || !password) {
      throw new Error("Username and password are required");
    }

    // Use QueryBuilder to explicitly include the password field
    const user = await this.userRepository.createQueryBuilder("user")
      .where("user.username = :username OR user.email = :username OR user.mobile = :username", { username })
      .addSelect("user.password")
      .getOne();

    if (!user) {
      throw new Error("Invalid credentials");
    }

    if (!user.isActive) {
      throw new Error("Account deactivated");
    }

    if (!user.isEmailVerified) {
      throw new Error("Please verify your email address before logging in");
    }

    if (!user.password) {
      console.error("[AuthService] Password hash is missing for user:", user.username);
      throw new Error("Invalid credentials"); // Keep generic for security
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    if (user.twoFactorEnabled) {
      return { requiresTwoFactor: true, userId: user.id };
    }

    const payload = { id: user.id, role: user.role, mustChangePassword: user.mustChangePassword };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    user.refreshToken = refreshToken;
    user.lastLogin = new Date();
    await this.userRepository.save(user);

    return {
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        email: user.email,
        mobile: user.mobile,
        profilePhoto: user.profilePhoto,
        mustChangePassword: user.mustChangePassword,
      },
      accessToken,
      refreshToken,
      expiresIn: 3600,
    };
  }

  async refreshToken(token: string) {
    const user = await this.userRepository.findOne({ where: { refreshToken: token } });
    if (!user) throw new Error("Invalid refresh token");

    const accessToken = generateAccessToken({
      id: user.id,
      role: user.role,
      mustChangePassword: user.mustChangePassword,
    });
    return { accessToken, expiresIn: 3600 };
  }

  async logout(userId: string) {
    await this.userRepository.update(userId, { refreshToken: "" });
  }

  async verifyOTP(mobile: string, otp: string) {
    const user = await this.userRepository.findOne({ where: { mobile } });
    if (!user || user.otp !== otp || (user.otpExpiresAt && user.otpExpiresAt < new Date())) {
      throw new Error("Invalid or expired OTP");
    }

    user.otp = "";
    user.otpExpiresAt = undefined as any;
    
    const payload = { id: user.id, role: user.role };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    user.refreshToken = refreshToken;
    await this.userRepository.save(user);

    return {
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  }

  async sendOTP(mobile: string) {
    const user = await this.userRepository.findOne({ where: { mobile } });
    if (!user) throw new Error("User with this mobile number not found");

    const otp = Math.floor(100000 + Math.random() * 1000000).toString().padStart(6, '0');
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    user.otp = otp;
    user.otpExpiresAt = otpExpiresAt;
    await this.userRepository.save(user);

    return otp;
  }

  async getUserProfile(userId: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) throw new Error("User not found");
    return user;
  }

  async verifyEmail(token: string) {
    const user = await this.userRepository.findOne({ where: { emailVerificationToken: token } });
    if (!user) {
      throw new Error("Invalid or expired verification token");
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = "";
    await this.userRepository.save(user);

    return { message: "Email verified successfully" };
  }

  async resendVerification(email: string) {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new Error("User not found");
    }

    if (user.isEmailVerified) {
      throw new Error("Email is already verified");
    }

    const token = crypto.randomBytes(32).toString("hex");
    user.emailVerificationToken = token;
    await this.userRepository.save(user);

    await sendVerificationEmail(user.email, token);
    return { message: "Verification email resent" };
  }

  async forgotPassword(email: string) {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      // For security, don't reveal if user exists
      if (process.env.NODE_ENV !== "production") {
        console.log(`[AuthService] forgotPassword: no user found for email=${email}`);
      }
      return { message: "If an account with that email exists, we have sent a reset link." };
    }

    const token = crypto.randomBytes(32).toString("hex");
    user.passwordResetToken = token;
    user.passwordResetExpires = new Date(Date.now() + 3600000); // 1 hour
    await this.userRepository.save(user);

    try {
      await sendPasswordResetEmail(user.email, token);
    } catch (err) {
      // Keep the response generic to avoid account enumeration, but log the real failure.
      console.error(
        "[AuthService] forgotPassword: failed to send reset email:",
        (err as Error).message
      );
    }
    return { message: "If an account with that email exists, we have sent a reset link." };
  }

  async resetUserPassword(token: string, newPassword: string) {
    const user = await this.userRepository.createQueryBuilder("user")
      .where("user.passwordResetToken = :token", { token })
      .andWhere("user.passwordResetExpires > :now", { now: new Date() })
      .getOne();

    if (!user) {
      throw new Error("Invalid or expired reset token");
    }

    user.password = await bcrypt.hash(newPassword, 12);
    user.mustChangePassword = false;
    user.passwordResetToken = "";
    user.passwordResetExpires = undefined as any;
    await this.userRepository.save(user);

    return { message: "Password has been reset successfully" };
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await this.userRepository
      .createQueryBuilder("user")
      .where("user.id = :id", { id: userId })
      .addSelect("user.password")
      .getOne();

    if (!user || !user.password) {
      throw new Error("User not found");
    }

    const ok = await bcrypt.compare(currentPassword, user.password);
    if (!ok) {
      throw new Error("Current password is incorrect");
    }

    user.password = await bcrypt.hash(newPassword, 12);
    user.mustChangePassword = false;

    const payload = { id: user.id, role: user.role, mustChangePassword: false };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);
    user.refreshToken = refreshToken;

    await this.userRepository.save(user);

    return {
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        email: user.email,
        mobile: user.mobile,
        profilePhoto: user.profilePhoto,
        mustChangePassword: false,
      },
      accessToken,
      refreshToken,
      expiresIn: 3600,
    };
  }
}
