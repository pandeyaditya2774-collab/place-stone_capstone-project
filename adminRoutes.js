import { Router } from 'express';
import { listUsers, changeRole } from '../controllers/adminController.js';
import { protect, allowRoles } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/users', protect, allowRoles('admin'), listUsers);
router.patch('/users/:id/role', protect, allowRoles('admin'), changeRole);
export default router;
