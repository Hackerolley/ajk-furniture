import { Router } from 'express';
import { createCategory, getCategories } from '../controllers/categoryController.js';
import { adminOnly, auth } from '../middleware/auth.js';

export const categoryRoutes = Router();

categoryRoutes.get('/', getCategories);
categoryRoutes.post('/', auth, adminOnly, createCategory);
