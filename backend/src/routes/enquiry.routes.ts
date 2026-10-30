import { Router } from 'express';
import { EnquiryController } from '../controllers/enquiry.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import { enquiryLimiter } from '../middleware/rateLimiter';
import { createEnquirySchema, updateEnquiryStatusSchema } from '../validators/enquiry.validator';

const router = Router();

// Public: Contact submission with rate limiting
router.post('/', enquiryLimiter, validateRequest({ body: createEnquirySchema }), EnquiryController.submit);

// Admin: Enquiry management
router.get('/', authenticateJWT, authorizeRole('SUPER_ADMIN', 'ADMIN'), EnquiryController.getEnquiries);
router.patch(
  '/:id/status',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN', 'ADMIN'),
  validateRequest({ body: updateEnquiryStatusSchema }),
  EnquiryController.updateStatus
);
router.delete('/:id', authenticateJWT, authorizeRole('SUPER_ADMIN'), EnquiryController.deleteEnquiry);

export default router;

