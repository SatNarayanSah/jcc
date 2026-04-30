import { Request, Response } from "express";
import { AttendanceService } from "../services/AttendanceService";
import { sendResponse, sendError } from "../utils/response";

const attendanceService = new AttendanceService();

export const getAttendance = async (req: Request, res: Response) => {
  try {
    const attendance = await attendanceService.getAttendance(req.query);
    return sendResponse(res, 200, true, "Attendance fetched", attendance);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const markAttendance = async (req: Request, res: Response) => {
  const { classId, dateBS, dateAD, attendanceData } = req.body;
  const markedById = (req as any).user.id;
  try {
    await attendanceService.markAttendance(classId, dateBS, new Date(dateAD), markedById, attendanceData);
    return sendResponse(res, 201, true, "Attendance marked successfully");
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getAttendanceReport = async (req: Request, res: Response) => {
  const { studentId, startDateBS, endDateBS } = req.query;
  try {
    const report = await attendanceService.getAttendanceReport(studentId as string, startDateBS as string, endDateBS as string);
    return sendResponse(res, 200, true, "Attendance report fetched", report);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
