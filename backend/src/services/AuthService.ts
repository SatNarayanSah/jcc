import { AppDataSource } from "../config/database";
import { User } from "../entities/User";
import { generateAccessToken, generateRefreshToken } from "../utils/auth";
import { Repository } from "typeorm";

export class AuthService {
  private userRepository: Repository<User>;

  constructor() {
    this.userRepository = AppDataSource.getRepository(User);
  }

  async login(username: string, password: string) {
    const user = await this.userRepository.findOne({
      where: [
        { username },
        { email: username },
        { mobile: username },
      ]
    });

    if (!user || !user.isActive) {
      throw new Error("Invalid credentials or account deactivated");
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    if (user.twoFactorEnabled) {
      return { requiresTwoFactor: true, userId: user.id };
    }

    const payload = { id: user.id, role: user.role };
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
      },
      accessToken,
      refreshToken,
      expiresIn: 3600,
    };
  }

  async refreshToken(token: string) {
    const user = await this.userRepository.findOne({ where: { refreshToken: token } });
    if (!user) throw new Error("Invalid refresh token");

    const accessToken = generateAccessToken({ id: user.id, role: user.role });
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

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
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
}
