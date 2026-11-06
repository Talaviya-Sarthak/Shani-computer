import { z } from 'zod';

export const createGovServiceSchema = z.object({
  titleEn: z.string().min(2, 'English title is required'),
  titleGu: z.string().min(2, 'Gujarati title is required'),
  slug: z.string().optional(),
  categoryId: z.string().optional().nullable(),
  descriptionEn: z.string().min(1, 'English description is required'),
  descriptionGu: z.string().min(1, 'Gujarati description is required'),
  eligibilityEn: z.string().optional(),
  eligibilityGu: z.string().optional(),
  documentsEn: z.string().optional(),
  documentsGu: z.string().optional(),
  processEn: z.string().optional(),
  processGu: z.string().optional(),
  feesEn: z.string().optional(),
  feesGu: z.string().optional(),
  officialPortalUrl: z.string().optional(),
  applyUrl: z.string().optional(),
  faqJson: z.string().optional(), // JSON string array of { qEn, qGu, aEn, aGu }
  imageUrl: z.string().optional(),
  isFeatured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

export const updateGovServiceSchema = createGovServiceSchema.partial();

export const createGovSchemeSchema = z.object({
  titleEn: z.string().min(2),
  titleGu: z.string().min(2),
  slug: z.string().optional(),
  categoryId: z.string().optional().nullable(),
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
  officialPortalUrl: z.string().optional(),
  applyUrl: z.string().optional(),
  faqJson: z.string().optional(),
  imageUrl: z.string().optional(),
  shortDescriptionGu: z.string().optional().nullable(),
  detailedDescriptionGu: z.string().optional().nullable(),
  publicationDate: z.string().optional().nullable(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
  isFeatured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

export const updateGovSchemeSchema = createGovSchemeSchema.partial();
