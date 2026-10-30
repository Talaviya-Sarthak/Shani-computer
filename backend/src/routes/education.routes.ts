import { Router } from 'express';
import { EducationController } from '../controllers/education.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import {
  createEduResourceSchema,
  updateEduResourceSchema,
  createUniversitySchema,
  updateUniversitySchema,
  createNewspaperSchema,
  updateNewspaperSchema,
} from '../validators/education.validator';

const router = Router();

// Resources
router.get('/resources', EducationController.getResources);
router.get('/resources/:slug', EducationController.getResourceBySlug);
router.post(
  '/resources',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createEduResourceSchema }),
  EducationController.createResource
);
router.put(
  '/resources/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateEduResourceSchema }),
  EducationController.updateResource
);
router.delete(
  '/resources/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  EducationController.deleteResource
);

// Universities
router.get('/universities', EducationController.getUniversities);
router.post(
  '/universities',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createUniversitySchema }),
  EducationController.createUniversity
);
router.put(
  '/universities/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateUniversitySchema }),
  EducationController.updateUniversity
);
router.delete(
  '/universities/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  EducationController.deleteUniversity
);

// Newspapers
router.get('/newspapers', EducationController.getNewspapers);
router.post(
  '/newspapers',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createNewspaperSchema }),
  EducationController.createNewspaper
);
router.put(
  '/newspapers/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateNewspaperSchema }),
  EducationController.updateNewspaper
);
router.delete(
  '/newspapers/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  EducationController.deleteNewspaper
);

export default router;

