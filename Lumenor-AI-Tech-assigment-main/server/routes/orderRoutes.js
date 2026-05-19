import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import adminMiddleware from '../middleware/adminMiddleware.js';
import {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} from '../controllers/orderController.js';

const router = express.Router();

router.post('/', authMiddleware, createOrder);
router.get('/my-orders', authMiddleware, getMyOrders);
router.get('/:orderId', authMiddleware, getOrderById);

// Admin routes
router.get('/admin/all-orders', adminMiddleware, getAllOrders);
router.put('/:orderId/status', adminMiddleware, updateOrderStatus);
router.delete('/:orderId', adminMiddleware, deleteOrder);

export default router;
