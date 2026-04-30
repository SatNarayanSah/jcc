import { Router } from "express";
import {
  getInquiries,
  createInquiry,
  getApplications,
  createApplication,
  enrollStudent,
} from "../controllers/AdmissionController";
import { authenticate } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

// Public routes
router.post("/inquiries", createInquiry);
router.post("/applications", createApplication);

// Protected routes
router.use(authenticate);

router.get("/inquiries", authorize(["super-admin", "admin"]), getInquiries);
router.get("/applications", authorize(["super-admin", "admin"]), getApplications);
router.post("/enrollments", authorize(["super-admin", "admin"]), enrollStudent);

export default router;
