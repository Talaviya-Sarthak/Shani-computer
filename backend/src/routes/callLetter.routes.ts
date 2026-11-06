import { Router } from 'express';
import { CallLetterController } from '../controllers/callLetter.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

// Public
router.get('/', CallLetterController.getCallLetters);

// Admin
router.post(
  '/',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  CallLetterController.createCallLetter
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  CallLetterController.updateCallLetter
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  CallLetterController.deleteCallLetter
);

export default router;

