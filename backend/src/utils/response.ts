import { Response } from "express";

export const sendResponse = (
  res: Response,
  statusCode: number,
  success: boolean,
  message: string,
  data: any = null,
  meta: any = null
) => {
  return res.status(statusCode).json({
    success,
    message,
    data,
    meta,
  });
};

export const sendError = (
  res: Response,
  statusCode: number,
  error: string,
  message: string
) => {
  return res.status(statusCode).json({
    success: false,
    error,
    message,
    statusCode,
  });
};
