import { Router } from 'express';
import { JobController } from '../controllers/job.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import {
  createGovtJobSchema,
  updateGovtJobSchema,
  createPrivateJobSchema,
  updatePrivateJobSchema,
  createCareerUpdateSchema,
  updateCareerUpdateSchema,
} from '../validators/job.validator';

const router = Router();

// Public Government Jobs
router.get('/govt', JobController.getGovtJobs);
router.get('/govt/:slug', JobController.getGovtJobBySlug);

// Admin Government Jobs
router.post(
  '/govt',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createGovtJobSchema }),
  JobController.createGovtJob
);
router.put(
  '/govt/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateGovtJobSchema }),
  JobController.updateGovtJob
);
router.delete(
  '/govt/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  JobController.deleteGovtJob
);

// Public Private Jobs
router.get('/private', JobController.getPrivateJobs);
router.get('/private/:slug', JobController.getPrivateJobBySlug);

// Admin Private Jobs
router.post(
  '/private',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createPrivateJobSchema }),
  JobController.createPrivateJob
);
router.put(
  '/private/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updatePrivateJobSchema }),
  JobController.updatePrivateJob
);
router.delete(
  '/private/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  JobController.deletePrivateJob
);

// Career Updates (Admit cards, Results, Keys)
router.get('/updates', JobController.getCareerUpdates);
router.post(
  '/updates',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createCareerUpdateSchema }),
  JobController.createCareerUpdate
);
router.put(
  '/updates/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateCareerUpdateSchema }),
  JobController.updateCareerUpdate
);
router.delete(
  '/updates/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  JobController.deleteCareerUpdate
);

export default router;
