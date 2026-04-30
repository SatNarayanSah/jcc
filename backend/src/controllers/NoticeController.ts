import { Request, Response } from "express";
import { NoticeService } from "../services/NoticeService";
import { sendResponse, sendError } from "../utils/response";

const noticeService = new NoticeService();

export const getNotices = async (req: Request, res: Response) => {
  try {
    const notices = await noticeService.getNotices(req.query);
    return sendResponse(res, 200, true, "Notices fetched", notices);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createNotice = async (req: Request, res: Response) => {
  try {
    const notice = await noticeService.createNotice(req.body);
    return sendResponse(res, 201, true, "Notice created", notice);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const updateNotice = async (req: Request, res: Response) => {
  try {
    const notice = await noticeService.updateNotice(req.params.id as string, req.body);
    return sendResponse(res, 200, true, "Notice updated", notice);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const deleteNotice = async (req: Request, res: Response) => {
  try {
    await noticeService.deleteNotice(req.params.id as string);
    return sendResponse(res, 200, true, "Notice deleted successfully");
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};
