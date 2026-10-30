import { Router } from 'express';
import { CategoryController } from '../controllers/category.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import { createCategorySchema, updateCategorySchema } from '../validators/category.validator';

const router = Router();

// Public routes
router.get('/', CategoryController.getAll);
router.get('/:id', CategoryController.getById);

// Protected Admin routes
router.post(
  '/',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createCategorySchema }),
  CategoryController.create
);

router.put(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateCategorySchema }),
  CategoryController.update
);

router.delete(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  CategoryController.delete
);

export default router;

