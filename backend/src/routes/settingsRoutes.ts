import { Router } from "express";
import { getSettings, updateSettings } from "../controllers/SettingsController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/settings:
 *   get:
 *     summary: Get college settings
 *     description: Retrieve college configuration settings
 *     tags: [Settings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Settings retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 collegeName:
 *                   type: string
 *                 collegeCode:
 *                   type: string
 *                 address:
 *                   type: string
 *                 phone:
 *                   type: string
 *                 email:
 *                   type: string
 *                 website:
 *                   type: string
 *                 principalName:
 *                   type: string
 *                 logo:
 *                   type: string
 *   put:
 *     summary: Update college settings
 *     description: Update college configuration settings (admin/super_admin only)
 *     tags: [Settings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               collegeName:
 *                 type: string
 *               collegeCode:
 *                 type: string
 *               address:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               website:
 *                 type: string
 *               principalName:
 *                 type: string
 *               logo:
 *                 type: string
 *               academicSessionStart:
 *                 type: number
 *               academicSessionEnd:
 *                 type: number
 *     responses:
 *       200:
 *         description: Settings updated successfully
 *       403:
 *         description: Forbidden - insufficient permissions
 */
router.get("/", getSettings);
router.put("/", authorize(["super_admin", "admin"]), updateSettings);

export default router;
