import { Router } from "express";
import {
  getStudents,
  getStudentProfile,
  updateStudentProfile,
} from "../controllers/StudentController";
import { authenticate } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);

router.get("/", authorize(["super-admin", "admin", "teacher"]), getStudents);
router.get("/:id", getStudentProfile);
router.put("/:id", authorize(["super-admin", "admin"]), updateStudentProfile);

export default router;
