import { Router } from "express";
import { getPrograms } from "../controllers/AcademicController";

const router = Router();

// Public read endpoint for website pages (courses/admissions)
router.get("/programs", getPrograms);

export default router;

