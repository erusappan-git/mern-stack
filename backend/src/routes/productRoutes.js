import express from 'express';
import { createProduct } from '../controllers/productController';
import { admin, protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', protect, admin, createProduct);

export default router;