import { Router } from "express";
import {
  getRooms,
  createRoom,
  getVehicles,
  createVehicle,
  getAssets,
  createAsset,
} from "../controllers/FacilitiesController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/facilities/rooms:
 *   get:
 *     summary: Get all rooms
 *     description: Retrieve list of all classrooms/rooms
 *     tags: [Facilities]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [classroom, lab, office]
 *     responses:
 *       200:
 *         description: Rooms retrieved successfully
 *   post:
 *     summary: Create room
 *     description: Add a new room/classroom (admin/super_admin only)
 *     tags: [Facilities]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - roomNumber
 *               - type
 *               - capacity
 *             properties:
 *               roomNumber:
 *                 type: string
 *               type:
 *                 type: string
 *                 enum: [classroom, lab, office]
 *               capacity:
 *                 type: number
 *               building:
 *                 type: string
 *               features:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Room created successfully
 */
router.get("/rooms", getRooms);
router.post("/rooms", authorize(["super_admin", "admin"]), createRoom);

/**
 * @swagger
 * /api/v1/facilities/vehicles:
 *   get:
 *     summary: Get all vehicles
 *     description: Retrieve list of all vehicles
 *     tags: [Facilities]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Vehicles retrieved successfully
 *   post:
 *     summary: Add vehicle
 *     description: Add a new vehicle (admin/super_admin only)
 *     tags: [Facilities]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - registrationNumber
 *               - type
 *             properties:
 *               registrationNumber:
 *                 type: string
 *               type:
 *                 type: string
 *                 enum: [bus, van, car]
 *               model:
 *                 type: string
 *               capacity:
 *                 type: number
 *               fuelType:
 *                 type: string
 *               purchaseDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Vehicle added successfully
 */
router.get("/vehicles", getVehicles);
router.post("/vehicles", authorize(["super_admin", "admin"]), createVehicle);

/**
 * @swagger
 * /api/v1/facilities/assets:
 *   get:
 *     summary: Get all assets
 *     description: Retrieve list of all college assets
 *     tags: [Facilities]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Assets retrieved successfully
 *   post:
 *     summary: Create asset
 *     description: Add a new asset (admin/super_admin only)
 *     tags: [Facilities]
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
 *               - category
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               quantity:
 *                 type: number
 *               location:
 *                 type: string
 *               purchaseDate:
 *                 type: string
 *                 format: date
 *               cost:
 *                 type: number
 *               condition:
 *                 type: string
 *                 enum: [good, fair, poor]
 *     responses:
 *       201:
 *         description: Asset created successfully
 */
router.get("/assets", getAssets);
router.post("/assets", authorize(["super_admin", "admin"]), createAsset);

export default router;
