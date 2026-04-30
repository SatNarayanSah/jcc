import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/database";
import { User } from "../entities/User";
import { RefreshToken } from "../entities/RefreshToken";
import { generateAccessToken, generateRefreshToken } from "../utils/auth";
import { sendResponse, sendError } from "../utils/response";

const userRepository = AppDataSource.getRepository(User);
const refreshTokenRepository = AppDataSource.getRepository(RefreshToken);

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  try {
    const user = await userRepository.findOne({
      where: [{ email: username }, { username: username }],
      select: ["id", "email", "username", "passwordHash", "role", "isActive"],
    });

    if (!user || !user.isActive) {
      return sendError(res, 401, "UNAUTHORIZED", "Invalid credentials or inactive account");
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return sendError(res, 401, "UNAUTHORIZED", "Invalid credentials");
    }

    const accessToken = generateAccessToken({ id: user.id, role: user.role });
    const refreshTokenValue = generateRefreshToken({ id: user.id });

    // Save refresh token
    const refreshToken = new RefreshToken();
    refreshToken.token = refreshTokenValue;
    refreshToken.user = user;
    refreshToken.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    await refreshTokenRepository.save(refreshToken);

    const userResponse = {
      id: user.id,
      email: user.email,
      username: user.username,
      role: user.role,
    };

    // Set Cookies
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 15 * 60 * 1000, // 15 mins
    });

    res.cookie("refreshToken", refreshTokenValue, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return sendResponse(res, 200, true, "Login successful", {
      accessToken,
      refreshToken: refreshTokenValue,
      user: userResponse,
      expiresIn: 900, // 15 mins
    });
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const logout = async (req: Request, res: Response) => {
  const refreshToken = req.body.refreshToken || req.cookies.refreshToken;

  try {
    const token = await refreshTokenRepository.findOne({ where: { token: refreshToken } });
    if (token) {
      token.isRevoked = true;
      await refreshTokenRepository.save(token);
    }

    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    return sendResponse(res, 200, true, "Logged out successfully");
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const refresh = async (req: Request, res: Response) => {
  const refreshToken = req.body.refreshToken || req.cookies.refreshToken;

  if (!refreshToken) {
    return sendError(res, 400, "BAD_REQUEST", "Refresh token is required");
  }

  try {
    const storedToken = await refreshTokenRepository.findOne({
      where: { token: refreshToken, isRevoked: false },
      relations: ["user"],
    });

    if (!storedToken || storedToken.expiresAt < new Date()) {
      return sendError(res, 401, "UNAUTHORIZED", "Invalid or expired refresh token");
    }

    const accessToken = generateAccessToken({ id: storedToken.user.id, role: storedToken.user.role });

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 15 * 60 * 1000,
    });

    return sendResponse(res, 200, true, "Token refreshed", {
      accessToken,
      expiresIn: 900,
    });
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getMe = async (req: any, res: Response) => {
  try {
    const user = await userRepository.findOne({ where: { id: req.user.id } });
    if (!user) {
      return sendError(res, 404, "NOT_FOUND", "User not found");
    }
    return sendResponse(res, 200, true, "User profile fetched", user);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
