import { Router } from 'express';
import { PageController } from '../controllers/page.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

router.get('/', PageController.getPages);
router.get('/:slug', PageController.getPageBySlug);

router.post('/', authenticateJWT, authorizeRole('SUPER_ADMIN', 'ADMIN'), PageController.createPage);
router.put('/:id', authenticateJWT, authorizeRole('SUPER_ADMIN', 'ADMIN'), PageController.updatePage);
router.delete('/:id', authenticateJWT, authorizeRole('SUPER_ADMIN'), PageController.deletePage);

export default router;

