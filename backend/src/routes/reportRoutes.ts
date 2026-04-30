import { Router } from "express";
import { getDashboardStats } from "../controllers/ReportsController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/reports/dashboard-stats:
 *   get:
 *     summary: Get dashboard statistics
 *     description: Retrieve dashboard statistics and key metrics (admin/super_admin only)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalStudents:
 *                   type: number
 *                 totalStaff:
 *                   type: number
 *                 totalClasses:
 *                   type: number
 *                 totalPrograms:
 *                   type: number
 *                 averageAttendance:
 *                   type: number
 *                 totalRevenue:
 *                   type: number
 *                 pendingPayments:
 *                   type: number
 *       403:
 *         description: Forbidden - insufficient permissions
 */
router.get("/dashboard-stats", authorize(["super_admin", "admin"]), getDashboardStats);

export default router;
