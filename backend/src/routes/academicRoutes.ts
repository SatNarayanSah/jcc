import { Router } from "express";
import {
  getAcademicYears,
  createAcademicYear,
  setCurrentAcademicYear,
  getSemesters,
  createSemester,
} from "../controllers/AcademicController";
import { authenticate } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);

router.get("/academic-years", getAcademicYears);
router.post("/academic-years", authorize(["super-admin", "admin"]), createAcademicYear);
router.patch("/academic-years/:id/set-current", authorize(["super-admin", "admin"]), setCurrentAcademicYear);

router.get("/semesters", getSemesters);
router.post("/semesters", authorize(["super-admin", "admin"]), createSemester);

export default router;
