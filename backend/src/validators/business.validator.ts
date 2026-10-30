import { z } from 'zod';

export const createBusinessServiceSchema = z.object({
  titleEn: z.string().min(2, 'English title is required'),
  titleGu: z.string().min(2, 'Gujarati title is required'),
  slug: z.string().optional(),
  shortDescEn: z.string().min(5),
  shortDescGu: z.string().min(5),
  descriptionEn: z.string().min(10),
  descriptionGu: z.string().min(10),
  icon: z.string().optional(),
  imageUrl: z.string().optional(),
  featuresJson: z.string().optional(), // JSON array of features
  estimatedTime: z.string().optional(),
  isActive: z.boolean().optional().default(true),
});

export const updateBusinessServiceSchema = createBusinessServiceSchema.partial();

export const createProductSchema = z.object({
  nameEn: z.string().min(2, 'English name is required'),
  nameGu: z.string().min(2, 'Gujarati name is required'),
  slug: z.string().optional(),
  categoryId: z.string().optional().nullable(),
  price: z.number().optional().nullable(),
  originalPrice: z.number().optional().nullable(),
  shortDescEn: z.string().optional(),
  shortDescGu: z.string().optional(),
  descriptionEn: z.string().min(10),
  descriptionGu: z.string().min(10),
  specificationsJson: z.string().optional(), // key-value specs
  imagesJson: z.string().optional(), // array of image URLs
  availability: z.enum(['IN_STOCK', 'OUT_OF_STOCK', 'ON_DEMAND']).default('IN_STOCK'),
  isFeatured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

export const updateProductSchema = createProductSchema.partial();

