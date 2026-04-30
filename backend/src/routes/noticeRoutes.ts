import { Router } from "express";
import {
  getNotices,
  createNotice,
  deleteNotice,
} from "../controllers/NoticeController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

/**
 * @swagger
 * /api/v1/notices:
 *   get:
 *     summary: Get all notices
 *     description: Retrieve list of all notices (public endpoint)
 *     tags: [Notices]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *           default: 10
 *       - in: query
 *         name: skip
 *         schema:
 *           type: number
 *           default: 0
 *     responses:
 *       200:
 *         description: Notices retrieved successfully
 */
router.get("/", getNotices);

// Protected routes
router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/notices:
 *   post:
 *     summary: Create notice
 *     description: Create a new notice (admin/super_admin only)
 *     tags: [Notices]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               category:
 *                 type: string
 *               publishDate:
 *                 type: string
 *                 format: date
 *               expiryDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Notice created successfully
 */
router.post("/", authorize(["super_admin", "admin"]), createNotice);

/**
 * @swagger
 * /api/v1/notices/{id}:
 *   delete:
 *     summary: Delete notice
 *     description: Delete a notice (admin/super_admin only)
 *     tags: [Notices]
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
 *         description: Notice deleted successfully
 *       404:
 *         description: Notice not found
 */
router.delete("/:id", authorize(["super_admin", "admin"]), deleteNotice);

export default router;
