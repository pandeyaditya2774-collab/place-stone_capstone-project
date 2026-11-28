import { Router } from 'express';
import { getProfile, updateProfile } from '../controllers/studentController.js';
import { protect, allowRoles } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/profile', protect, allowRoles('student'), getProfile);
router.put('/profile', protect, allowRoles('student'), updateProfile);
export default router;
