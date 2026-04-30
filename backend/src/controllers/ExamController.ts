import { Request, Response } from "express";
import { ExamService } from "../services/ExamService";
import { sendResponse, sendError } from "../utils/response";

const examService = new ExamService();

export const getExams = async (req: Request, res: Response) => {
  try {
    const exams = await examService.getExams(req.query);
    return sendResponse(res, 200, true, "Exams fetched", exams);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createExam = async (req: Request, res: Response) => {
  try {
    const exam = await examService.createExam(req.body);
    return sendResponse(res, 201, true, "Exam created", exam);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getMarks = async (req: Request, res: Response) => {
  try {
    const marks = await examService.getMarks(req.query);
    return sendResponse(res, 200, true, "Marks fetched", marks);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const enterMarks = async (req: Request, res: Response) => {
  try {
    const marks = await examService.enterMarks(req.body);
    return sendResponse(res, 201, true, "Marks entered successfully", marks);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getResults = async (req: Request, res: Response) => {
  const { studentId, examId } = req.query;
  try {
    const results = await examService.getResults(studentId as string, examId as string);
    return sendResponse(res, 200, true, "Results fetched", results);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const publishResult = async (req: Request, res: Response) => {
  try {
    const exam = await examService.publishResult(req.params.id as string);
    return sendResponse(res, 200, true, "Result published successfully", exam);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
