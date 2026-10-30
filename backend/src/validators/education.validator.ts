import { z } from 'zod';

export const createEduResourceSchema = z.object({
  titleEn: z.string().min(2, 'English title is required'),
  titleGu: z.string().min(2, 'Gujarati title is required'),
  slug: z.string().optional(),
  categoryId: z.string().optional().nullable(),
  subcategory: z.enum(['CCC', 'COMPUTER_LEARNING', 'COMPETITIVE_EXAM', 'GENERAL']).default('GENERAL'),
  descriptionEn: z.string().optional(),
  descriptionGu: z.string().optional(),
  fileUrl: z.string().optional(),
  externalDownloadUrl: z.string().optional(),
  thumbnailUrl: z.string().optional(),
  fileSize: z.string().optional(),
  language: z.enum(['GUJARATI', 'ENGLISH', 'BOTH']).default('BOTH'),
  isFeatured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

export const updateEduResourceSchema = createEduResourceSchema.partial();

export const createUniversitySchema = z.object({
  nameEn: z.string().min(2),
  nameGu: z.string().min(2),
  slug: z.string().optional(),
  logoUrl: z.string().optional(),
  locationEn: z.string().min(2),
  locationGu: z.string().min(2),
  websiteUrl: z.string().url('Invalid website URL'),
  admissionUrl: z.string().optional(),
  examUrl: z.string().optional(),
  resultsUrl: z.string().optional(),
  descriptionEn: z.string().optional(),
  descriptionGu: z.string().optional(),
  isActive: z.boolean().optional().default(true),
});

export const updateUniversitySchema = createUniversitySchema.partial();

export const createNewspaperSchema = z.object({
  nameEn: z.string().min(2),
  nameGu: z.string().min(2),
  logoUrl: z.string().optional(),
  websiteUrl: z.string().url(),
  ePaperUrl: z.string().optional(),
  descriptionEn: z.string().optional(),
  descriptionGu: z.string().optional(),
  category: z.string().default('Daily'),
  sortOrder: z.number().int().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const updateNewspaperSchema = createNewspaperSchema.partial();

