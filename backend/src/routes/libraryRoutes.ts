import { Router } from "express";
import {
  getBooks,
  createBook,
  issueBook,
  returnBook,
} from "../controllers/LibraryController";
import { authenticate, requirePasswordChangeCompleted } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = Router();

router.use(authenticate);
router.use(requirePasswordChangeCompleted);

/**
 * @swagger
 * /api/v1/library/books:
 *   get:
 *     summary: Get library books
 *     description: Retrieve list of all books in library
 *     tags: [Library]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Books retrieved successfully
 *   post:
 *     summary: Add book to library
 *     description: Add a new book to library (admin/super_admin/librarian only)
 *     tags: [Library]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - isbn
 *               - author
 *             properties:
 *               title:
 *                 type: string
 *               isbn:
 *                 type: string
 *               author:
 *                 type: string
 *               publisher:
 *                 type: string
 *               category:
 *                 type: string
 *               quantity:
 *                 type: number
 *               price:
 *                 type: number
 *     responses:
 *       201:
 *         description: Book added successfully
 */
router.get("/books", getBooks);
router.post("/books", authorize(["super_admin", "admin", "librarian"]), createBook);

/**
 * @swagger
 * /api/v1/library/books/issue:
 *   post:
 *     summary: Issue book to student
 *     description: Issue a book to a student (admin/super_admin/librarian only)
 *     tags: [Library]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - bookId
 *               - studentId
 *             properties:
 *               bookId:
 *                 type: string
 *               studentId:
 *                 type: string
 *               issueDate:
 *                 type: string
 *                 format: date
 *               dueDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Book issued successfully
 */
router.post("/books/issue", authorize(["super_admin", "admin", "librarian"]), issueBook);

/**
 * @swagger
 * /api/v1/library/books/return/{id}:
 *   patch:
 *     summary: Return book
 *     description: Record return of issued book (admin/super_admin/librarian only)
 *     tags: [Library]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - returnDate
 *             properties:
 *               returnDate:
 *                 type: string
 *                 format: date
 *               remarks:
 *                 type: string
 *     responses:
 *       200:
 *         description: Book return recorded successfully
 */
router.patch("/books/return/:id", authorize(["super_admin", "admin", "librarian"]), returnBook);

export default router;
