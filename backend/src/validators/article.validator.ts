import { z } from 'zod';

export const createArticleSchema = z.object({
  titleEn: z.string().min(3, 'English title is required'),
  titleGu: z.string().min(3, 'Gujarati title is required'),
  slug: z.string().optional(),
  categoryId: z.string().optional().nullable(),
  summaryEn: z.string().min(10),
  summaryGu: z.string().min(10),
  contentEn: z.string().min(20),
  contentGu: z.string().min(20),
  thumbnailUrl: z.string().optional(),
  authorName: z.string().optional().default('Shani Computer Editorial'),
  tags: z.string().optional(),
  isFeatured: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  publishedAt: z.string().optional(),
});

export const updateArticleSchema = createArticleSchema.partial();

