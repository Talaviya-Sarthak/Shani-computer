import { Router } from 'express';
import { IpoController } from '../controllers/ipo.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import { createIpoSchema, updateIpoSchema } from '../validators/ipo.validator';

const router = Router();

router.get('/', IpoController.getIpos);
router.get('/:id', IpoController.getIpoById);
router.post(
  '/',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createIpoSchema }),
  IpoController.createIpo
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateIpoSchema }),
  IpoController.updateIpo
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  IpoController.deleteIpo
);

export default router;

