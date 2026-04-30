import { Request, Response } from "express";
import { FinanceService } from "../services/FinanceService";
import { sendResponse, sendError } from "../utils/response";

const financeService = new FinanceService();

export const getFeeStructures = async (req: Request, res: Response) => {
  try {
    const fees = await financeService.getFeeStructures(req.query);
    return sendResponse(res, 200, true, "Fee structures fetched", fees);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createFeeStructure = async (req: Request, res: Response) => {
  try {
    const fee = await financeService.createFeeStructure(req.body);
    return sendResponse(res, 201, true, "Fee structure created", fee);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const collectPayment = async (req: Request, res: Response) => {
  try {
    const payment = await financeService.collectPayment(req.body);
    return sendResponse(res, 201, true, "Payment collected", payment);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getPayments = async (req: Request, res: Response) => {
  try {
    const payments = await financeService.getPayments(req.query);
    return sendResponse(res, 200, true, "Payments fetched", payments);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getPaymentById = async (req: Request, res: Response) => {
  try {
    const payment = await financeService.getPaymentById(req.params.id as string);
    return sendResponse(res, 200, true, "Payment fetched", payment);
  } catch (error: any) {
    return sendError(res, 404, "NOT_FOUND", error.message);
  }
};

export const getStudentDue = async (req: Request, res: Response) => {
  try {
    const due = await financeService.getStudentDue(req.params.studentId as string);
    return sendResponse(res, 200, true, "Student due fetched", due);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
