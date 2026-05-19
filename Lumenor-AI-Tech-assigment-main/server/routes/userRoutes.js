import express from 'express';
import adminMiddleware from '../middleware/adminMiddleware.js';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getDashboardStats,
} from '../controllers/userController.js';

const router = express.Router();

router.get('/', adminMiddleware, getAllUsers);
router.get('/stats', adminMiddleware, getDashboardStats);
router.get('/:userId', adminMiddleware, getUserById);
router.put('/:userId', adminMiddleware, updateUser);
router.delete('/:userId', adminMiddleware, deleteUser);

export default router;
