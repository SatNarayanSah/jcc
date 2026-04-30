import { Request, Response } from "express";
import { LibraryService } from "../services/LibraryService";
import { sendResponse, sendError } from "../utils/response";

const libraryService = new LibraryService();

export const getBooks = async (req: Request, res: Response) => {
  try {
    const books = await libraryService.getBooks(req.query);
    return sendResponse(res, 200, true, "Books fetched", books);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createBook = async (req: Request, res: Response) => {
  try {
    const book = await libraryService.addBook(req.body);
    return sendResponse(res, 201, true, "Book added", book);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const updateBook = async (req: Request, res: Response) => {
  try {
    const book = await libraryService.updateBook(req.params.id as string, req.body);
    return sendResponse(res, 200, true, "Book updated", book);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const deleteBook = async (req: Request, res: Response) => {
  try {
    await libraryService.deleteBook(req.params.id as string);
    return sendResponse(res, 200, true, "Book deleted successfully");
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const issueBook = async (req: Request, res: Response) => {
  try {
    const issue = await libraryService.issueBook(req.body);
    return sendResponse(res, 201, true, "Book issued successfully", issue);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const returnBook = async (req: Request, res: Response) => {
  try {
    const record = await libraryService.returnBook(req.params.id as string, req.body);
    return sendResponse(res, 200, true, "Book returned successfully", record);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};
