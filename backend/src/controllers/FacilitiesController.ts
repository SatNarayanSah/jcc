import { Request, Response } from "express";
import { FacilityService } from "../services/FacilityService";
import { sendResponse, sendError } from "../utils/response";

const facilityService = new FacilityService();

export const getRooms = async (req: Request, res: Response) => {
  try {
    const rooms = await facilityService.getRooms();
    return sendResponse(res, 200, true, "Rooms fetched", rooms);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createRoom = async (req: Request, res: Response) => {
  try {
    const room = await facilityService.createRoom(req.body);
    return sendResponse(res, 201, true, "Room created", room);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getVehicles = async (req: Request, res: Response) => {
  try {
    const vehicles = await facilityService.getVehicles();
    return sendResponse(res, 200, true, "Vehicles fetched", vehicles);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createVehicle = async (req: Request, res: Response) => {
  try {
    const vehicle = await facilityService.createVehicle(req.body);
    return sendResponse(res, 201, true, "Vehicle created", vehicle);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getAssets = async (req: Request, res: Response) => {
  try {
    const assets = await facilityService.getAssets();
    return sendResponse(res, 200, true, "Assets fetched", assets);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createAsset = async (req: Request, res: Response) => {
  try {
    const asset = await facilityService.createAsset(req.body);
    return sendResponse(res, 201, true, "Asset added", asset);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
