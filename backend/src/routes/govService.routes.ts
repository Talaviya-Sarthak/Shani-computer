import { Router } from 'express';
import { GovServiceController } from '../controllers/govService.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import {
  createGovServiceSchema,
  updateGovServiceSchema,
  createGovSchemeSchema,
  updateGovSchemeSchema,
} from '../validators/govService.validator';

const router = Router();

// Services
router.get('/services', GovServiceController.getServices);
router.get('/services/:slug', GovServiceController.getServiceBySlug);
router.post(
  '/services',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createGovServiceSchema }),
  GovServiceController.createService
);
router.put(
  '/services/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateGovServiceSchema }),
  GovServiceController.updateService
);
router.delete(
  '/services/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  GovServiceController.deleteService
);

// Schemes
router.get('/schemes', GovServiceController.getSchemes);
router.get('/schemes/:slug', GovServiceController.getSchemeBySlug);
router.post(
  '/schemes',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createGovSchemeSchema }),
  GovServiceController.createScheme
);
router.put(
  '/schemes/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateGovSchemeSchema }),
  GovServiceController.updateScheme
);
router.delete(
  '/schemes/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  GovServiceController.deleteScheme
);

export default router;

