import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  getCart,
  addToCart,
  updateCart,
  removeFromCart,
  clearCart,
} from '../controllers/cartController.js';

const router = express.Router();

router.get('/', authMiddleware, getCart);
router.post('/', authMiddleware, addToCart);
router.put('/:itemId', authMiddleware, updateCart);
router.delete('/:itemId', authMiddleware, removeFromCart);
router.delete('/', authMiddleware, clearCart);

export default router;
