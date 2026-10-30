import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validateRequest } from '../middleware/validation.middleware';
import { loginSchema, changePasswordSchema } from '../validators/auth.validator';
import { loginLimiter } from '../middleware/rateLimiter';
import { authenticateJWT } from '../middleware/auth.middleware';

const router = Router();

router.post('/login', loginLimiter, validateRequest({ body: loginSchema }), AuthController.login);
router.post('/refresh', AuthController.refresh);
router.post('/logout', authenticateJWT, AuthController.logout);
router.get('/me', authenticateJWT, AuthController.getProfile);
router.post('/change-password', authenticateJWT, validateRequest({ body: changePasswordSchema }), AuthController.changePassword);

export default router;

