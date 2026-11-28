import { Router } from 'express';
import { branchStats } from '../controllers/analyticsController.js';
import { protect, allowRoles } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/branches', protect, allowRoles('officer', 'admin'), branchStats);
export default router;
