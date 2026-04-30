import { Router } from "express";
import {
  getExams,
  createExam,
  enterMarks,
  getResults,
  publishResult,
} from "../controllers/ExamController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/exams:
 *   get:
 *     summary: Get all exams
 *     description: Retrieve list of all exams
 *     tags: [Exams]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: classId
 *         schema:
 *           type: string
 *       - in: query
 *         name: semesterId
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Exams retrieved successfully
 *   post:
 *     summary: Create exam
 *     description: Create a new exam (admin/super_admin only)
 *     tags: [Exams]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - classId
 *               - courseId
 *             properties:
 *               name:
 *                 type: string
 *               classId:
 *                 type: string
 *               courseId:
 *                 type: string
 *               examDate:
 *                 type: string
 *                 format: date
 *               totalMarks:
 *                 type: number
 *     responses:
 *       201:
 *         description: Exam created successfully
 */
router.get("/", getExams);
router.post("/", authorize(["super_admin", "admin"]), createExam);

/**
 * @swagger
 * /api/v1/exams/marks:
 *   post:
 *     summary: Enter exam marks
 *     description: Enter marks for multiple students in an exam (admin/super_admin/teacher only)
 *     tags: [Exams]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               required:
 *                 - studentId
 *                 - examId
 *                 - marks
 *               properties:
 *                 studentId:
 *                   type: string
 *                 examId:
 *                   type: string
 *                 marks:
 *                   type: number
 *                 comments:
 *                   type: string
 *     responses:
 *       201:
 *         description: Marks entered successfully
 */
router.post("/marks", authorize(["super_admin", "admin", "teacher"]), enterMarks);

/**
 * @swagger
 * /api/v1/exams/results:
 *   get:
 *     summary: Get exam results
 *     description: Retrieve exam results for a student
 *     tags: [Exams]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: studentId
 *         schema:
 *           type: string
 *         required: true
 *       - in: query
 *         name: examId
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Results retrieved successfully
 */
router.get("/results", getResults);

/**
 * @swagger
 * /api/v1/exams/{id}/publish:
 *   patch:
 *     summary: Publish exam results
 *     description: Publish results for an exam (admin/super_admin only)
 *     tags: [Exams]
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
 *         description: Results published successfully
 */
router.patch("/:id/publish", authorize(["super_admin", "admin"]), publishResult);

export default router;
