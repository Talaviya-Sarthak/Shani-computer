import { Router } from 'express';
import { ResultController } from '../controllers/result.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

// Public
router.get('/', ResultController.getResults);

// Admin
router.post(
  '/',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  ResultController.createResult
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  ResultController.updateResult
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  ResultController.deleteResult
);

export default router;

