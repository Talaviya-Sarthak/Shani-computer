import { Router } from 'express';
import { WebsiteController } from '../controllers/website.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import {
  updateShopStatusSchema,
  updateWorkingHoursSchema,
  createHolidaySchema,
  updateSocialPageSchema,
  createSocialPageSchema,
  createTeamMemberSchema,
  updateTeamMemberSchema,
  createScholarshipSchema,
  updateScholarshipSchema,
  createHomeSlideSchema,
  updateHomeSlideSchema,
  updateGoogleReviewConfigSchema,
} from '../validators/website.validator';

const router = Router();

// Public routes
router.get('/shop-status', WebsiteController.getShopStatus);
router.get('/working-hours', WebsiteController.getWorkingHours);
router.get('/holidays', WebsiteController.getHolidays);
router.get('/google-reviews', WebsiteController.getGoogleReviewConfig);
router.get('/social-pages', WebsiteController.getSocialPages);
router.get('/team-members', WebsiteController.getTeamMembers);
router.get('/scholarships', WebsiteController.getScholarships);
router.get('/home-slides', WebsiteController.getHomeSlides);

// Admin routes - Shop Status
router.put(
  '/shop-status',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: updateShopStatusSchema }),
  WebsiteController.updateShopStatus
);

router.put(
  '/working-hours',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: updateWorkingHoursSchema }),
  WebsiteController.updateWorkingHours
);

router.post(
  '/holidays',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: createHolidaySchema }),
  WebsiteController.createHoliday
);
router.delete(
  '/holidays/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  WebsiteController.deleteHoliday
);

// Admin routes - Google Reviews
router.get('/admin/google-reviews', authenticateJWT, authorizeRole('SUPER_ADMIN'), WebsiteController.getGoogleReviewConfig);
router.put(
  '/admin/google-reviews',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: updateGoogleReviewConfigSchema }),
  WebsiteController.updateGoogleReviewConfig
);

// Admin routes - Social Pages
router.get('/admin/social-pages', authenticateJWT, authorizeRole('SUPER_ADMIN'), WebsiteController.getAllSocialPages);
router.post(
  '/admin/social-pages',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: createSocialPageSchema }),
  WebsiteController.createSocialPage
);
router.put(
  '/admin/social-pages/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: updateSocialPageSchema }),
  WebsiteController.updateSocialPage
);
router.delete(
  '/admin/social-pages/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  WebsiteController.deleteSocialPage
);

// Admin routes - Team Members
router.get('/admin/team-members', authenticateJWT, authorizeRole('SUPER_ADMIN'), WebsiteController.getAllTeamMembers);
router.post(
  '/admin/team-members',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: createTeamMemberSchema }),
  WebsiteController.createTeamMember
);
router.put(
  '/admin/team-members/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: updateTeamMemberSchema }),
  WebsiteController.updateTeamMember
);
router.delete(
  '/admin/team-members/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  WebsiteController.deleteTeamMember
);

// Admin routes - Scholarships
router.get('/admin/scholarships', authenticateJWT, authorizeRole('SUPER_ADMIN'), WebsiteController.getAllScholarships);
router.post(
  '/admin/scholarships',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: createScholarshipSchema }),
  WebsiteController.createScholarship
);
router.put(
  '/admin/scholarships/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: updateScholarshipSchema }),
  WebsiteController.updateScholarship
);
router.delete(
  '/admin/scholarships/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  WebsiteController.deleteScholarship
);

// Admin routes - Home Slides
router.get('/admin/home-slides', authenticateJWT, authorizeRole('SUPER_ADMIN'), WebsiteController.getAllHomeSlides);
router.post(
  '/admin/home-slides',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: createHomeSlideSchema }),
  WebsiteController.createHomeSlide
);
router.put(
  '/admin/home-slides/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  validateRequest({ body: updateHomeSlideSchema }),
  WebsiteController.updateHomeSlide
);
router.delete(
  '/admin/home-slides/:id',
  authenticateJWT,
  authorizeRole('SUPER_ADMIN'),
  WebsiteController.deleteHomeSlide
);

export default router;