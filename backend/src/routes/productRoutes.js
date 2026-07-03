import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct
} from '../controllers/productController.js';
import { adminOnly, auth } from '../middleware/auth.js';

export const productRoutes = Router();

productRoutes.get('/', getProducts);
productRoutes.post('/', auth, adminOnly, createProduct);
productRoutes.patch('/:id', auth, adminOnly, updateProduct);
productRoutes.delete('/:id', auth, adminOnly, deleteProduct);
