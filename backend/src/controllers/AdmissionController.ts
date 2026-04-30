import { Request, Response } from "express";
import { AdmissionService } from "../services/AdmissionService";
import { sendResponse, sendError } from "../utils/response";
import { InquiryStatus } from "../entities/Inquiry";

const admissionService = new AdmissionService();

export const getInquiries = async (req: Request, res: Response) => {
  try {
    const result = await admissionService.getInquiries(req.query);
    return sendResponse(res, 200, true, "Inquiries fetched", result.inquiries, {
      total: result.total,
      page: result.page,
      limit: result.limit
    });
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createInquiry = async (req: Request, res: Response) => {
  try {
    const inquiry = await admissionService.createInquiry(req.body);
    return sendResponse(res, 201, true, "Inquiry submitted successfully", inquiry);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const updateInquiryStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, remarks, followUpDateBS } = req.body;
  try {
    const inquiry = await admissionService.updateInquiryStatus(id as string, status as InquiryStatus, remarks, followUpDateBS);
    return sendResponse(res, 200, true, "Inquiry status updated", inquiry);
  } catch (error: any) {
    return sendError(res, 404, "NOT_FOUND", error.message);
  }
};

export const getApplications = async (req: Request, res: Response) => {
  try {
    const result = await admissionService.getApplications(req.query);
    return sendResponse(res, 200, true, "Applications fetched", result.applications, {
      total: result.total,
      page: result.page,
      limit: result.limit
    });
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createApplication = async (req: Request, res: Response) => {
  try {
    const application = await admissionService.createApplication(req.body);
    return sendResponse(res, 201, true, "Application submitted", application);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const generateMeritList = async (req: Request, res: Response) => {
  const { programId, totalSeats } = req.body;
  try {
    const meritList = await admissionService.generateMeritList(programId, totalSeats || 60);
    return sendResponse(res, 200, true, "Merit list generated", {
      selectedCount: meritList.length,
      meritList
    });
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const admitStudent = async (req: Request, res: Response) => {
  const { applicationId, classId, scholarshipType, scholarshipAmount } = req.body;
  try {
    const student = await admissionService.admitStudent(applicationId, classId, { scholarshipType, scholarshipAmount });
    return sendResponse(res, 201, true, "Student admitted successfully", student);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
