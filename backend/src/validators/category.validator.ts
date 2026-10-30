import { z } from 'zod';

export const createCategorySchema = z.object({
  type: z.enum([
    'GOVT_JOB',
    'PRIVATE_JOB',
    'CAREER_UPDATE',
    'GOVT_SERVICE',
    'GOVT_SCHEME',
    'EDUCATION',
    'BUSINESS_SERVICE',
    'PRODUCT',
    'ARTICLE',
    'PROPERTY',
  ]),
  nameEn: z.string().min(2, 'English name is required'),
  nameGu: z.string().min(2, 'Gujarati name is required'),
  slug: z.string().optional(),
  descriptionEn: z.string().optional(),
  descriptionGu: z.string().optional(),
  icon: z.string().optional(),
  sortOrder: z.number().int().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const updateCategorySchema = createCategorySchema.partial();

