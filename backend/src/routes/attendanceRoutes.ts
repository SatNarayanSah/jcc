import { Router } from "express";
import {
  getAttendance,
  markAttendance,
  getAttendanceReport,
} from "../controllers/AttendanceController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/attendance:
 *   get:
 *     summary: Get attendance records
 *     description: Retrieve attendance records (admin/super_admin/teacher/student)
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: classId
 *         schema:
 *           type: string
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Attendance records retrieved successfully
 *   post:
 *     summary: Mark attendance
 *     description: Mark attendance for students (admin/super_admin/teacher only)
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - classId
 *               - date
 *               - records
 *             properties:
 *               classId:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               records:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     studentId:
 *                       type: string
 *                     status:
 *                       type: string
 *                       enum: [present, absent, late]
 *     responses:
 *       201:
 *         description: Attendance marked successfully
 */
router.get("/", authorize(["super_admin", "admin", "teacher", "student"]), getAttendance);
router.post("/", authorize(["super_admin", "admin", "teacher"]), markAttendance);

/**
 * @swagger
 * /api/v1/attendance/report:
 *   get:
 *     summary: Get attendance report
 *     description: Get attendance statistics and reports
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: classId
 *         schema:
 *           type: string
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Attendance report retrieved successfully
 */
router.get("/report", getAttendanceReport);

export default router;
