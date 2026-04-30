import { Router } from "express";
import {
  getDepartments,
  createDepartment,
  getPrograms,
  createProgram,
  getCourses,
  createCourse,
} from "../controllers/ProgramController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);
router.use(requirePasswordChangeCompleted);

router.get("/departments", getDepartments);
router.post("/departments", authorize(["super_admin", "admin"]), createDepartment);

router.get("/programs", getPrograms);
router.post("/programs", authorize(["super_admin", "admin"]), createProgram);

router.get("/courses", getCourses);
router.post("/courses", authorize(["super_admin", "admin"]), createCourse);

export default router;
