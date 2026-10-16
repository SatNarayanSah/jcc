import { Router } from "express";
import {
  getAcademicYears,
  createAcademicYear,
  setCurrentAcademicYear,
  getPrograms,
  createProgram,
  getCourses,
  createCourse,
  getClasses,
  createClass,
  getDepartments,
  createDepartment,
} from "../controllers/AcademicController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/academic/academic-years:
 *   get:
 *     summary: Get all academic years
 *     description: Retrieve list of all academic years
 *     tags: [Academic]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Academic years retrieved successfully
 *   post:
 *     summary: Create academic year
 *     description: Create a new academic year (admin/super_admin only)
 *     tags: [Academic]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - startYear
 *               - endYear
 *             properties:
 *               startYear:
 *                 type: number
 *               endYear:
 *                 type: number
 *     responses:
 *       201:
 *         description: Academic year created successfully
 */
router.get("/academic-years", getAcademicYears);
router.post("/academic-years", authorize(["super_admin", "admin"]), createAcademicYear);

/**
 * @swagger
 * /api/v1/academic/academic-years/{id}/set-current:
 *   patch:
 *     summary: Set current academic year
 *     description: Set the current active academic year (admin/super_admin only)
 *     tags: [Academic]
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
 *         description: Academic year set successfully
 */
router.patch("/academic-years/:id/set-current", authorize(["super_admin", "admin"]), setCurrentAcademicYear);

/**
 * @swagger
 * /api/v1/academic/programs:
 *   get:
 *     summary: Get all programs
 *     description: Retrieve list of all academic programs
 *     tags: [Academic]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Programs retrieved successfully
 *   post:
 *     summary: Create program
 *     description: Create a new academic program (admin/super_admin only)
 *     tags: [Academic]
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
 *               - duration
 *             properties:
 *               name:
 *                 type: string
 *               duration:
 *                 type: number
 *     responses:
 *       201:
 *         description: Program created successfully
 */
router.get("/programs", getPrograms);
router.post("/programs", authorize(["super_admin", "admin"]), createProgram);

/**
 * @swagger
 * /api/v1/academic/courses:
 *   get:
 *     summary: Get all courses
 *     description: Retrieve list of all courses
 *     tags: [Academic]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Courses retrieved successfully
 *   post:
 *     summary: Create course
 *     description: Create a new course (admin/super_admin only)
 *     tags: [Academic]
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
 *               - code
 *             properties:
 *               name:
 *                 type: string
 *               code:
 *                 type: string
 *     responses:
 *       201:
 *         description: Course created successfully
 */
router.get("/courses", getCourses);
router.post("/courses", authorize(["super_admin", "admin"]), createCourse);

/**
 * @swagger
 * /api/v1/academic/classes:
 *   get:
 *     summary: Get all classes
 *     description: Retrieve list of all classes
 *     tags: [Academic]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Classes retrieved successfully
 *   post:
 *     summary: Create class
 *     description: Create a new class (admin/super_admin only)
 *     tags: [Academic]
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
 *               - program
 *             properties:
 *               name:
 *                 type: string
 *               program:
 *                 type: string
 *     responses:
 *       201:
 *         description: Class created successfully
 */
router.get("/classes", getClasses);
router.post("/classes", authorize(["super_admin", "admin"]), createClass);

// Departments
router.get("/departments", getDepartments);
router.post("/departments", authorize(["super_admin", "admin"]), createDepartment);

export default router;
