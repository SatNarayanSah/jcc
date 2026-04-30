import { Router } from "express";
import {
  getUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
  toggleUserStatus,
} from "../controllers/UserController";
import { authenticate } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);

router.get("/", authorize(["super-admin", "admin"]), getUsers);
router.post("/", authorize(["super-admin", "admin"]), createUser);
router.get("/:id", authorize(["super-admin", "admin"]), getUserById);
router.put("/:id", authorize(["super-admin", "admin"]), updateUser);
router.delete("/:id", authorize(["super-admin"]), deleteUser);
router.patch("/:id/toggle-status", authorize(["super-admin", "admin"]), toggleUserStatus);

export default router;
