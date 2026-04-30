import { Request, Response } from "express";
import { ReportService } from "../services/ReportService";
import { sendResponse, sendError } from "../utils/response";

const reportService = new ReportService();

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const stats = await reportService.getDashboardStats();
    return sendResponse(res, 200, true, "Dashboard stats fetched", stats);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
