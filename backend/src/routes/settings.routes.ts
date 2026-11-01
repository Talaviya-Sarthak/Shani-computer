import { Router } from 'express';
import { SettingsController } from '../controllers/settings.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

router.get('/', SettingsController.getAll);
router.get('/:key', SettingsController.getByKey);
router.put('/:key', authenticateJWT, authorizeRole('SUPER_ADMIN', 'ADMIN'), SettingsController.upsert);

export default router;
