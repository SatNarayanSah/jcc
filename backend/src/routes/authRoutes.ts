import { Router } from "express";
import { login, logout, refresh, getMe, sendOtp, verifyOtp, verifyEmail, resendVerification, forgotPassword, resetPassword, changePassword } from "../controllers/AuthController";
import { authenticate } from "../middlewares/authMiddleware";

const router = Router();

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: User login
 *     tags: [Authentication]
 */
router.post("/login", login);

/**
 * @swagger
 * /api/v1/auth/logout:
 *   post:
 *     summary: User logout
 *     tags: [Authentication]
 */
router.post("/logout", authenticate, logout);

/**
 * @swagger
 * /api/v1/auth/refresh:
 *   post:
 *     summary: Refresh access token
 *     tags: [Authentication]
 */
router.post("/refresh", refresh);

/**
 * @swagger
 * /api/v1/auth/otp/send:
 *   post:
 *     summary: Send OTP
 *     tags: [Authentication]
 */
router.post("/otp/send", sendOtp);

/**
 * @swagger
 * /api/v1/auth/otp/verify:
 *   post:
 *     summary: Verify OTP
 *     tags: [Authentication]
 */
router.post("/otp/verify", verifyOtp);

/**
 * @swagger
 * /api/v1/auth/verify-email:
 *   get:
 *     summary: Verify email address
 *     tags: [Authentication]
 */
router.get("/verify-email", verifyEmail);

/**
 * @swagger
 * /api/v1/auth/resend-verification:
 *   post:
 *     summary: Resend verification email
 *     tags: [Authentication]
 */
router.post("/resend-verification", resendVerification);

/**
 * @swagger
 * /api/v1/auth/forgot-password:
 *   post:
 *     summary: Request password reset
 *     tags: [Authentication]
 */
router.post("/forgot-password", (req, res, next) => {
  console.log("[DEBUG] Hit forgot-password route");
  next();
}, forgotPassword);

/**
 * @swagger
 * /api/v1/auth/reset-password:
 *   post:
 *     summary: Reset password
 *     tags: [Authentication]
 */
router.post("/reset-password", resetPassword);

router.post("/change-password", authenticate, changePassword);

/**
 * @swagger
 * /api/v1/auth/me:
 *   get:
 *     summary: Get current user profile
 *     tags: [Authentication]
 */
router.get("/me", authenticate, getMe);

export default router;
