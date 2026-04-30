import { Router } from "express";
import {
  getInquiries,
  createInquiry,
  updateInquiryStatus,
  getApplications,
  createApplication,
  generateMeritList,
  admitStudent,
} from "../controllers/AdmissionController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

// Public routes
/**
 * @swagger
 * /api/v1/admission/apply:
 *   post:
 *     summary: Submit admission application
 *     description: Submit a new admission application (public endpoint)
 *     tags: [Admission]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - email
 *               - phone
 *               - program
 *             properties:
 *               fullName:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               program:
 *                 type: string
 *               qualifications:
 *                 type: string
 *     responses:
 *       201:
 *         description: Application submitted successfully
 *       400:
 *         description: Invalid input
 */
router.post("/apply", createApplication);

/**
 * @swagger
 * /api/v1/admission/inquire:
 *   post:
 *     summary: Submit inquiry
 *     description: Submit an inquiry about the college (public endpoint)
 *     tags: [Admission]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - phone
 *               - message
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Inquiry submitted successfully
 */
router.post("/inquire", createInquiry);

// Protected routes
router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/admission/inquiries:
 *   get:
 *     summary: Get all inquiries
 *     description: Retrieve all customer inquiries (admin/super_admin only)
 *     tags: [Admission]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Inquiries retrieved successfully
 *       403:
 *         description: Forbidden - insufficient permissions
 */
router.get("/inquiries", authorize(["super_admin", "admin"]), getInquiries);

/**
 * @swagger
 * /api/v1/admission/inquiries/{id}/status:
 *   put:
 *     summary: Update inquiry status
 *     description: Update the status of an inquiry (admin/super_admin only)
 *     tags: [Admission]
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
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [new, contacted, processing, closed]
 *     responses:
 *       200:
 *         description: Status updated successfully
 */
router.put("/inquiries/:id/status", authorize(["super_admin", "admin"]), updateInquiryStatus);

/**
 * @swagger
 * /api/v1/admission/applications:
 *   get:
 *     summary: Get all applications
 *     description: Retrieve all admission applications (admin/super_admin only)
 *     tags: [Admission]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Applications retrieved successfully
 */
router.get("/applications", authorize(["super_admin", "admin"]), getApplications);

/**
 * @swagger
 * /api/v1/admission/applications/merit-list:
 *   post:
 *     summary: Generate merit list
 *     description: Generate merit list from applications (admin/super_admin only)
 *     tags: [Admission]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - program
 *             properties:
 *               program:
 *                 type: string
 *               academicYear:
 *                 type: string
 *     responses:
 *       200:
 *         description: Merit list generated successfully
 */
router.post("/applications/merit-list", authorize(["super_admin", "admin"]), generateMeritList);

/**
 * @swagger
 * /api/v1/admission/applications/admit:
 *   post:
 *     summary: Admit student
 *     description: Admit a student from applications (admin/super_admin only)
 *     tags: [Admission]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - applicationId
 *             properties:
 *               applicationId:
 *                 type: string
 *               rollNumber:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student admitted successfully
 */
router.post("/applications/admit", authorize(["super_admin", "admin"]), admitStudent);

export default router;
