import { Router } from "express";
import {
  getFeeStructures,
  createFeeStructure,
  getPayments,
  collectPayment,
  getStudentDue,
  getPaymentById,
} from "../controllers/FinanceController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/finance/fee-structures:
 *   get:
 *     summary: Get fee structures
 *     description: Retrieve all fee structures
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Fee structures retrieved successfully
 *   post:
 *     summary: Create fee structure
 *     description: Create a new fee structure (admin/super_admin only)
 *     tags: [Finance]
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
 *               - totalFee
 *             properties:
 *               classId:
 *                 type: string
 *               totalFee:
 *                 type: number
 *               tuitionFee:
 *                 type: number
 *               otherFee:
 *                 type: number
 *     responses:
 *       201:
 *         description: Fee structure created successfully
 */
router.get("/fee-structures", getFeeStructures);
router.post("/fee-structures", authorize(["super_admin", "admin"]), createFeeStructure);

/**
 * @swagger
 * /api/v1/finance/payments:
 *   get:
 *     summary: Get payments
 *     description: Retrieve payment records (admin/super_admin/student)
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: studentId
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, completed, cancelled]
 *     responses:
 *       200:
 *         description: Payments retrieved successfully
 *   post:
 *     summary: Collect payment
 *     description: Record a new payment (admin/super_admin only)
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - amount
 *             properties:
 *               studentId:
 *                 type: string
 *               amount:
 *                 type: number
 *               paymentDate:
 *                 type: string
 *                 format: date
 *               paymentMethod:
 *                 type: string
 *                 enum: [cash, cheque, bank_transfer, card]
 *               remarks:
 *                 type: string
 *     responses:
 *       201:
 *         description: Payment recorded successfully
 */
router.get("/payments", authorize(["super_admin", "admin", "student"]), getPayments);
router.post("/payments", authorize(["super_admin", "admin"]), collectPayment);

/**
 * @swagger
 * /api/v1/finance/payments/{id}:
 *   get:
 *     summary: Get payment by ID
 *     description: Retrieve a specific payment record (admin/super_admin/student)
 *     tags: [Finance]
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
 *         description: Payment retrieved successfully
 *       404:
 *         description: Payment not found
 */
router.get("/payments/:id", authorize(["super_admin", "admin", "student"]), getPaymentById);

/**
 * @swagger
 * /api/v1/finance/students/{studentId}/due:
 *   get:
 *     summary: Get student due amount
 *     description: Get total due amount for a student
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Due amount retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalFee:
 *                   type: number
 *                 totalPaid:
 *                   type: number
 *                 dueAmount:
 *                   type: number
 */
router.get("/students/:studentId/due", getStudentDue);

export default router;
