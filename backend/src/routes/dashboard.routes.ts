import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

router.get('/overview', authenticateJWT, authorizeRole('SUPER_ADMIN', 'ADMIN'), DashboardController.getOverview);

export default router;

