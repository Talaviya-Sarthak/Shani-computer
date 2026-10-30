import { Router } from 'express';
import { BusinessController } from '../controllers/business.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import {
  createBusinessServiceSchema,
  updateBusinessServiceSchema,
  createProductSchema,
  updateProductSchema,
} from '../validators/business.validator';

const router = Router();

// Services
router.get('/services', BusinessController.getServices);
router.get('/services/:slug', BusinessController.getServiceBySlug);
router.post(
  '/services',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createBusinessServiceSchema }),
  BusinessController.createService
);
router.put(
  '/services/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateBusinessServiceSchema }),
  BusinessController.updateService
);
router.delete(
  '/services/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  BusinessController.deleteService
);

// Products
router.get('/products', BusinessController.getProducts);
router.get('/products/:slug', BusinessController.getProductBySlug);
router.post(
  '/products',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createProductSchema }),
  BusinessController.createProduct
);
router.put(
  '/products/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateProductSchema }),
  BusinessController.updateProduct
);
router.delete(
  '/products/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  BusinessController.deleteProduct
);

export default router;

