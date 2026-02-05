import { Router } from 'express';
import { verifyToken, authorizeRoles } from '../utils/authMiddleware.js';

const router = Router();

// All user routes will be protected
router.use(verifyToken);

/**
 * @route   GET /api/users/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get('/profile', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'User profile endpoint - to be implemented',
    data: { user: (req as any).user?.getProfile() }
  });
});

/**
 * @route   PUT /api/users/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put('/profile', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Update profile endpoint - to be implemented'
  });
});

/**
 * @route   GET /api/users
 * @desc    Get all users (Admin only)
 * @access  Private/Admin
 */
router.get('/', authorizeRoles('admin'), (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Get all users endpoint - to be implemented (Admin only)'
  });
});

export default router;
