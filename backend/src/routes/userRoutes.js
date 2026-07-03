import { Router } from 'express';
import { getUsers } from '../controllers/userController.js';
import { adminOnly, auth } from '../middleware/auth.js';

export const userRoutes = Router();

userRoutes.get('/', auth, adminOnly, getUsers);
