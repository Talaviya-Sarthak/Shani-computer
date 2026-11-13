import { z } from 'zod';

export const createGovtJobSchema = z.object({
  titleEn: z.string().min(3, 'English title is required'),
  titleGu: z.string().min(3, 'Gujarati title is required'),
  slug: z.string().optional(),
  organizationEn: z.string().min(2, 'English organization name is required'),
  organizationGu: z.string().min(2, 'Gujarati organization name is required'),
  departmentEn: z.string().optional(),
  departmentGu: z.string().optional(),
  advtNumber: z.string().optional(),
  totalVacancies: z.number().int().optional().nullable(),
  qualificationEn: z.string().min(2, 'English qualification is required'),
  qualificationGu: z.string().min(2, 'Gujarati qualification is required'),
  ageLimit: z.string().optional(),
  applicationFeesEn: z.string().optional(),
  applicationFeesGu: z.string().optional(),
  salaryEn: z.string().optional(),
  salaryGu: z.string().optional(),
  selectionProcessEn: z.string().optional(),
  selectionProcessGu: z.string().optional(),
  startDate: z.string().optional().nullable(),
  endDate: z.string().optional().nullable(),
  applyUrl: z.string().optional().nullable(),
  descriptionEn: z.string().min(1, 'English description is required'),
  descriptionGu: z.string().min(1, 'Gujarati description is required'),
  imageUrl: z.string().optional().nullable(),
  shortDescriptionGu: z.string().optional().nullable(),
  detailedDescriptionGu: z.string().optional().nullable(),
  publicationDate: z.string().optional().nullable(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
  locationEn: z.string().optional().default('Gujarat'),
  locationGu: z.string().optional().default('ગુજરાત'),
  categoryId: z.string().optional().nullable(),
  isFeatured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

export const updateGovtJobSchema = createGovtJobSchema.partial();

export const createPrivateJobSchema = z.object({
  titleEn: z.string().min(3),
  titleGu: z.string().min(3),
  slug: z.string().optional(),
  companyName: z.string().min(2),
  companyLogo: z.string().optional(),
  locationEn: z.string().min(2),
  locationGu: z.string().min(2),
  salaryRange: z.string().optional(),
  experience: z.string().optional(),
  qualificationEn: z.string().min(2),
  qualificationGu: z.string().min(2),
  skills: z.string().optional(),
  employmentType: z.string().optional().default('Full Time'),
  descriptionEn: z.string().min(10),
  descriptionGu: z.string().min(10),
  imageUrl: z.string().optional().nullable(),
  shortDescriptionGu: z.string().optional().nullable(),
  detailedDescriptionGu: z.string().optional().nullable(),
  publicationDate: z.string().optional().nullable(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
  applyLink: z.string().optional(),
  contactInfo: z.string().optional(),
  isFeatured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

export const updatePrivateJobSchema = createPrivateJobSchema.partial();

export const createCareerUpdateSchema = z.object({
  titleEn: z.string().min(3),
  titleGu: z.string().min(3),
  slug: z.string().optional(),
  type: z.enum(['RESULT', 'ADMIT_CARD', 'ANSWER_KEY', 'EXAM_SCHEDULE']),
  organization: z.string().min(2),
  externalLink: z.string().optional(),
  descriptionEn: z.string().optional(),
  descriptionGu: z.string().optional(),
  publishDate: z.string().optional(),
  isActive: z.boolean().optional().default(true),
});

export const updateCareerUpdateSchema = createCareerUpdateSchema.partial();
