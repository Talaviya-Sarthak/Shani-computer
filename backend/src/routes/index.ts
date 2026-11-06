import { Router } from 'express';
import authRoutes from './auth.routes';
import categoryRoutes from './category.routes';
import jobRoutes from './job.routes';
import govServiceRoutes from './govService.routes';
import admissionRoutes from './admission.routes';
import resultRoutes from './result.routes';
import callLetterRoutes from './callLetter.routes';
import businessRoutes from './business.routes';
import propertyRoutes from './property.routes';
import enquiryRoutes from './enquiry.routes';
import pageRoutes from './page.routes';
import dashboardRoutes from './dashboard.routes';
import searchRoutes from './search.routes';
import settingsRoutes from './settings.routes';
import websiteRoutes from './website.routes';
import uploadRoutes from './upload.routes';
import translateRoutes from './translate.routes';

const router = Router();

// Auth & Dashboard
router.use('/auth', authRoutes);
router.use('/dashboard', dashboardRoutes);

// Main 7 Service Categories & Related
router.use('/jobs', jobRoutes);
router.use('/government', govServiceRoutes);
router.use('/admissions', admissionRoutes);
router.use('/results', resultRoutes);
router.use('/call-letters', callLetterRoutes);
router.use('/website', websiteRoutes); // Handles Scholarships, Home Slides, Shop Status, Team Members, Reviews, Social

// Direct File Upload & Auto-Translation
router.use('/upload', uploadRoutes);
router.use('/translate', translateRoutes);

// Auxiliary / Supporting Features
router.use('/categories', categoryRoutes);
router.use('/enquiries', enquiryRoutes);
router.use('/pages', pageRoutes);
router.use('/settings', settingsRoutes);
router.use('/search', searchRoutes);
router.use('/properties', propertyRoutes);
router.use('/business', businessRoutes);

export default router;
