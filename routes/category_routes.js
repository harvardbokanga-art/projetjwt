import express from 'express';
import { getAllCategory, getCategoryById, addCategory, deleteCategory, updateCategory } from '../controllers/category_controller.js';

const router = express.Router();

router.route("/").get(getAllCategory).post(addCategory);
router.route("/:id").get(getCategoryById).put(updateCategory).delete(deleteCategory);

export default router;