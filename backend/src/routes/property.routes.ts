import { Router } from 'express';
import { PropertyController } from '../controllers/property.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import { enquiryLimiter } from '../middleware/rateLimiter';
import {
  createPropertySchema,
  publicSubmitPropertySchema,
  updatePropertySchema,
} from '../validators/property.validator';

const router = Router();

// Public routes
router.get('/', PropertyController.getProperties);
router.get('/:slug', PropertyController.getPropertyBySlug);
router.post(
  '/submit',
  enquiryLimiter,
  validateRequest({ body: publicSubmitPropertySchema }),
  PropertyController.submitProperty
);

// Admin routes
router.get('/admin/all', authenticateJWT, authorizeRole('SUPER_ADMIN', 'ADMIN'), PropertyController.adminGetProperties);
router.post(
  '/',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createPropertySchema }),
  PropertyController.createProperty
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updatePropertySchema }),
  PropertyController.updateProperty
);
router.patch(
  '/:id/status',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  PropertyController.updateStatus
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  PropertyController.deleteProperty
);

export default router;

