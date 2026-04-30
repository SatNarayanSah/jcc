import { Request, Response } from "express";
import { SettingsService } from "../services/SettingsService";
import { sendResponse, sendError } from "../utils/response";

const settingsService = new SettingsService();

export const getSettings = async (req: Request, res: Response) => {
  try {
    const settings = await settingsService.getSettings();
    return sendResponse(res, 200, true, "Settings fetched", settings);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const updateSettings = async (req: Request, res: Response) => {
  try {
    const settings = await settingsService.updateSettings(req.body);
    return sendResponse(res, 200, true, "Settings updated", settings);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
