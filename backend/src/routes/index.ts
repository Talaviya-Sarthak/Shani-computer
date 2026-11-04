import { Router } from 'express';
import authRoutes from './auth.routes';
import categoryRoutes from './category.routes';
import jobRoutes from './job.routes';
import govServiceRoutes from './govService.routes';
import educationRoutes from './education.routes';
import businessRoutes from './business.routes';
import articleRoutes from './article.routes';
import ipoRoutes from './ipo.routes';
import propertyRoutes from './property.routes';
import enquiryRoutes from './enquiry.routes';
import pageRoutes from './page.routes';
import mediaRoutes from './media.routes';
import dashboardRoutes from './dashboard.routes';
import searchRoutes from './search.routes';
import settingsRoutes from './settings.routes';
import websiteRoutes from './website.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/categories', categoryRoutes);
router.use('/jobs', jobRoutes);
router.use('/government', govServiceRoutes);
router.use('/education', educationRoutes);
router.use('/business', businessRoutes);
router.use('/articles', articleRoutes);
router.use('/ipo', ipoRoutes);
router.use('/properties', propertyRoutes);
router.use('/enquiries', enquiryRoutes);
router.use('/pages', pageRoutes);
router.use('/media', mediaRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/search', searchRoutes);
router.use('/settings', settingsRoutes);
router.use('/website', websiteRoutes);

export default router;

