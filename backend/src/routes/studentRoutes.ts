import { Router } from "express";
import {
  getStudents,
  getStudentById,
  updateStudent,
  getStudentIdCard,
  getStudentResults,
  getStudentAttendance,
  promoteStudent,
} from "../controllers/StudentController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/students:
 *   get:
 *     summary: Get all students
 *     description: Retrieve list of all students (admin/super_admin/teacher only)
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Students retrieved successfully
 *       403:
 *         description: Forbidden - insufficient permissions
 */
router.get("/", authorize(["super_admin", "admin", "teacher"]), getStudents);

/**
 * @swagger
 * /api/v1/students/{id}:
 *   get:
 *     summary: Get student by ID
 *     description: Retrieve a specific student's information
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Student ID
 *     responses:
 *       200:
 *         description: Student retrieved successfully
 *       404:
 *         description: Student not found
 *   put:
 *     summary: Update student information
 *     description: Update student details (admin/super_admin only)
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       404:
 *         description: Student not found
 */
router.get("/:id", getStudentById);
router.put("/:id", authorize(["super_admin", "admin"]), updateStudent);

/**
 * @swagger
 * /api/v1/students/{id}/id-card:
 *   get:
 *     summary: Get student ID card
 *     description: Retrieve student ID card information (admin/super_admin/student only)
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: ID card retrieved successfully
 *       404:
 *         description: Student not found
 */
router.get("/:id/id-card", authorize(["super_admin", "admin", "student"]), getStudentIdCard);

/**
 * @swagger
 * /api/v1/students/{id}/results:
 *   get:
 *     summary: Get student exam results
 *     description: Retrieve all exam results for a student
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Results retrieved successfully
 *       404:
 *         description: Student not found
 */
router.get("/:id/results", getStudentResults);

/**
 * @swagger
 * /api/v1/students/{id}/attendance:
 *   get:
 *     summary: Get student attendance
 *     description: Retrieve student's attendance records
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Attendance retrieved successfully
 *       404:
 *         description: Student not found
 */
router.get("/:id/attendance", getStudentAttendance);

/**
 * @swagger
 * /api/v1/students/{id}/promote:
 *   post:
 *     summary: Promote student to next class
 *     description: Promote a student to the next academic level (admin/super_admin only)
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Student promoted successfully
 *       404:
 *         description: Student not found
 */
router.post("/:id/promote", authorize(["super_admin", "admin"]), promoteStudent);

export default router;
