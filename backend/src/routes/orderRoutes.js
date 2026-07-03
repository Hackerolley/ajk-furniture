import { Router } from 'express';
import { createOrder, getMyOrders, getOrders, updateOrder } from '../controllers/orderController.js';
import { adminOnly, auth } from '../middleware/auth.js';

export const orderRoutes = Router();

orderRoutes.get('/', auth, adminOnly, getOrders);
orderRoutes.get('/my', auth, getMyOrders);
orderRoutes.post('/', auth, createOrder);
orderRoutes.patch('/:id', auth, adminOnly, updateOrder);
