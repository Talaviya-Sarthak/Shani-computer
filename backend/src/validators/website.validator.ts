import { z } from 'zod';

export const createWorkingHoursSchema = z.object({
  dayOfWeek: z.number().min(0).max(6),
  isOpen: z.boolean().default(true),
  openTime: z.string().optional(),
  closeTime: z.string().optional(),
  breakStart: z.string().optional(),
  breakEnd: z.string().optional(),
});

export const updateWorkingHoursSchema = createWorkingHoursSchema.partial();

export const createHolidaySchema = z.object({
  date: z.string().transform((s) => new Date(s)),
  nameEn: z.string().min(1),
  nameGu: z.string().min(1),
  isRecurring: z.boolean().default(false),
});

export const updateHolidaySchema = createHolidaySchema.partial();

export const createSocialPageSchema = z.object({
  platform: z.enum(['FACEBOOK', 'INSTAGRAM', 'YOUTUBE', 'WHATSAPP', 'TELEGRAM', 'LINKEDIN', 'X', 'OTHER']),
  nameEn: z.string().min(1),
  nameGu: z.string().min(1),
  url: z.string().url().min(1),
  icon: z.string().optional(),
  descriptionEn: z.string().optional(),
  descriptionGu: z.string().optional(),
  sortOrder: z.number().int().default(0),
  isEnabled: z.boolean().default(true),
  openInNewTab: z.boolean().default(true),
});

export const updateSocialPageSchema = createSocialPageSchema.partial();

export const createTeamMemberSchema = z.object({
  nameEn: z.string().min(1),
  nameGu: z.string().min(1),
  positionEn: z.string().min(1),
  positionGu: z.string().min(1),
  bioEn: z.string().optional(),
  bioGu: z.string().optional(),
  imageUrl: z.string().optional(),
  shortDescriptionGu: z.string().optional().nullable(),
  detailedDescriptionGu: z.string().optional().nullable(),
  publicationDate: z.string().optional().nullable(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  sortOrder: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export const updateTeamMemberSchema = createTeamMemberSchema.partial();

export const createScholarshipSchema = z.object({
  titleEn: z.string().min(1),
  titleGu: z.string().min(1),
  slug: z.string().optional(),
  providerEn: z.string().min(1),
  providerGu: z.string().min(1),
  descriptionEn: z.string().min(1),
  descriptionGu: z.string().min(1),
  eligibilityEn: z.string().optional(),
  eligibilityGu: z.string().optional(),
  benefitsEn: z.string().optional(),
  benefitsGu: z.string().optional(),
  documentsEn: z.string().optional(),
  documentsGu: z.string().optional(),
  processEn: z.string().optional(),
  processGu: z.string().optional(),
  amountEn: z.string().optional(),
  amountGu: z.string().optional(),
  deadlineDate: z.string().optional().nullable(),
  applyUrl: z.string().optional(),
  officialUrl: z.string().optional(),
  imageUrl: z.string().optional(),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export const updateScholarshipSchema = createScholarshipSchema.partial();

export const createHomeSlideSchema = z.object({
  titleEn: z.string().optional(),
  titleGu: z.string().optional(),
  subtitleEn: z.string().optional(),
  subtitleGu: z.string().optional(),
  imageUrl: z.string().min(1),
  linkUrl: z.string().optional(),
  linkTextEn: z.string().optional(),
  linkTextGu: z.string().optional(),
  sortOrder: z.number().int().default(0),
  isActive: z.boolean().default(true),
  startDate: z.string().optional().nullable(),
  endDate: z.string().optional().nullable(),
});

export const updateHomeSlideSchema = createHomeSlideSchema.partial();

export const updateShopStatusSchema = z.object({
  manualStatus: z.enum(['OPEN', 'CLOSED', 'TEMPORARILY_CLOSED', 'HOLIDAY']).optional(),
  isManualOverride: z.boolean().optional(),
  announcementEn: z.string().optional(),
  announcementGu: z.string().optional(),
});

export const updateGoogleReviewConfigSchema = z.object({
  businessNameEn: z.string().optional(),
  businessNameGu: z.string().optional(),
  businessUrl: z.string().url().optional().or(z.literal('')),
  mapsUrl: z.string().url().optional().or(z.literal('')),
  reviewUrl: z.string().url().optional().or(z.literal('')),
  headingEn: z.string().optional(),
  headingGu: z.string().optional(),
  promoMessageEn: z.string().optional(),
  promoMessageGu: z.string().optional(),
  isEnabled: z.boolean().optional(),
  displayOrder: z.number().int().optional(),
});