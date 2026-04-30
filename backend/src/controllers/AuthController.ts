import { Request, Response } from "express";
import { AuthService } from "../services/AuthService";
import { sendResponse, sendError } from "../utils/response";
import { sendSMS } from "../utils/sms";

const authService = new AuthService();

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  try {
    const result = await authService.login(username, password) as any;
    
    if (result.requiresTwoFactor) {
      return sendResponse(res, 200, true, "OTP required", result);
    }
    res.cookie("accessToken", result.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return sendResponse(res, 200, true, "Login successful", result);
  } catch (error: any) {
    return sendError(res, 401, "UNAUTHORIZED", error.message);
  }
};

export const logout = async (req: Request, res: Response) => {
  const userId = (req as any).user?.id;
  try {
    if (userId) {
      await authService.logout(userId);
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
    const result = await authService.refreshToken(refreshToken);
    res.cookie("accessToken", result.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 15 * 60 * 1000,
    });
    return sendResponse(res, 200, true, "Token refreshed", result);
  } catch (error: any) {
    return sendError(res, 401, "UNAUTHORIZED", error.message);
  }
};

export const verifyOtp = async (req: Request, res: Response) => {
  const { mobile, otp } = req.body;
  try {
    const result = await authService.verifyOTP(mobile, otp);
    return sendResponse(res, 200, true, "OTP verified successfully", result);
  } catch (error: any) {
    return sendError(res, 401, "UNAUTHORIZED", error.message);
  }
};

export const sendOtp = async (req: Request, res: Response) => {
  const { mobile } = req.body;
  try {
    const otp = await authService.sendOTP(mobile);
    await sendSMS(mobile, `Your Nepal CMS OTP is: ${otp}. Valid for 5 minutes.`);
    return sendResponse(res, 200, true, `OTP sent to ${mobile.slice(0, 3)}****${mobile.slice(-3)}`, {
      expiresIn: 300
    });
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getMe = async (req: any, res: Response) => {
  try {
    const user = await authService.getUserProfile(req.user.id);
    return sendResponse(res, 200, true, "User profile fetched", user);
  } catch (error: any) {
    return sendError(res, 404, "NOT_FOUND", error.message);
  }
};

export const verifyEmail = async (req: Request, res: Response) => {
  const { token } = req.query;
  try {
    const result = await authService.verifyEmail(token as string);
    return sendResponse(res, 200, true, result.message);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const resendVerification = async (req: Request, res: Response) => {
  const { email } = req.body;
  try {
    const result = await authService.resendVerification(email);
    return sendResponse(res, 200, true, result.message);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;
  console.log(`[DEBUG] forgotPassword controller called with email: ${email}`);
  try {
    const result = await authService.forgotPassword(email);
    return sendResponse(res, 200, true, result.message);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  const { token, newPassword } = req.body;
  try {
    const result = await authService.resetUserPassword(token, newPassword);
    return sendResponse(res, 200, true, result.message);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const changePassword = async (req: any, res: Response) => {
  const userId = req.user?.id;
  const { currentPassword, newPassword } = req.body;

  if (!userId) {
    return sendError(res, 401, "UNAUTHORIZED", "Not authenticated");
  }

  if (!currentPassword || !newPassword) {
    return sendError(res, 400, "BAD_REQUEST", "currentPassword and newPassword are required");
  }

  try {
    const result = await authService.changePassword(userId, currentPassword, newPassword);

    res.cookie("accessToken", result.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return sendResponse(res, 200, true, "Password changed successfully", result);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};
