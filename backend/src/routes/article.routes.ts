import { Router } from 'express';
import { ArticleController } from '../controllers/article.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import { createArticleSchema, updateArticleSchema } from '../validators/article.validator';

const router = Router();

router.get('/', ArticleController.getArticles);
router.get('/:slug', ArticleController.getArticleBySlug);
router.post(
  '/',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: createArticleSchema }),
  ArticleController.createArticle
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateArticleSchema }),
  ArticleController.updateArticle
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  ArticleController.deleteArticle
);

export default router;

