import { Request, Response } from "express";
import { StudentService } from "../services/StudentService";
import { sendResponse, sendError } from "../utils/response";

const studentService = new StudentService();

export const getStudents = async (req: Request, res: Response) => {
  try {
    const result = await studentService.getAllStudents(req.query);
    return sendResponse(res, 200, true, "Students fetched", result.students, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    });
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getStudentById = async (req: Request, res: Response) => {
  try {
    const student = await studentService.getStudentById(req.params.id as string);
    return sendResponse(res, 200, true, "Student fetched", student);
  } catch (error: any) {
    return sendError(res, 404, "NOT_FOUND", error.message);
  }
};

export const createStudent = async (req: Request, res: Response) => {
  try {
    const { studentData, userData } = req.body;
    const student = await studentService.createStudent(studentData, userData);
    return sendResponse(res, 201, true, "Student created successfully", student);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const updateStudent = async (req: Request, res: Response) => {
  try {
    const student = await studentService.updateStudent(req.params.id as string, req.body);
    return sendResponse(res, 200, true, "Student updated successfully", student);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const getStudentIdCard = async (req: Request, res: Response) => {
  try {
    const data = await studentService.getStudentIdCard(req.params.id as string);
    return sendResponse(res, 200, true, "ID card fetched", data);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const getStudentResults = async (req: Request, res: Response) => {
  try {
    const data = await studentService.getStudentResults(req.params.id as string);
    return sendResponse(res, 200, true, "Results fetched", data);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const getStudentAttendance = async (req: Request, res: Response) => {
  try {
    const data = await studentService.getStudentAttendance(req.params.id as string);
    return sendResponse(res, 200, true, "Attendance fetched", data);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const promoteStudent = async (req: Request, res: Response) => {
  try {
    const data = await studentService.promoteStudent(req.params.id as string, req.body);
    return sendResponse(res, 200, true, "Student promoted", data);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};
