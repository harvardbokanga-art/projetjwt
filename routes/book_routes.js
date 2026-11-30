import express from 'express';
import { getAllBooks, getBookById, addBook, deleteBook, updateBook } from '../controllers/book_controller.js';

const router = express.Router();

router.route("/").get(getAllBooks).post(addBook);
router.route("/:id").get(getBookById).put(updateBook).delete(deleteBook);

export default router;

