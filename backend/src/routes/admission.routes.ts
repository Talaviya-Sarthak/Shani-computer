import { Router } from 'express';
import { AdmissionController } from '../controllers/admission.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

// Public
router.get('/', AdmissionController.getAdmissions);
router.get('/:slug', AdmissionController.getAdmissionBySlug);

// Admin
router.post(
  '/',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  AdmissionController.createAdmission
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  AdmissionController.updateAdmission
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  AdmissionController.deleteAdmission
);

export default router;

