import { z } from 'zod';

export const createPropertySchema = z.object({
  titleEn: z.string().min(3, 'English title is required'),
  titleGu: z.string().min(3, 'Gujarati title is required'),
  slug: z.string().optional(),
  listingType: z.enum(['FOR_SALE', 'FOR_RENT', 'FOR_LEASE']).default('FOR_SALE'),
  category: z.enum([
    'RESIDENTIAL',
    'COMMERCIAL',
    'APARTMENT',
    'INDEPENDENT_HOUSE',
    'PLOT',
    'SHOP',
    'OFFICE',
    'AGRICULTURAL',
  ]).default('RESIDENTIAL'),
  price: z.number().positive('Price must be greater than 0'),
  priceDisplay: z.string().min(1, 'Display price is required (e.g. ₹ 45 Lakh)'),
  city: z.string().min(2, 'City is required').default('Ahmedabad'),
  area: z.string().min(2, 'Area / Locality is required'),
  addressEn: z.string().min(1),
  addressGu: z.string().min(1),
  bhk: z.string().optional(),
  bedrooms: z.number().int().optional().nullable(),
  bathrooms: z.number().int().optional().nullable(),
  areaSqft: z.number().optional().nullable(),
  ownerName: z.string().min(2, 'Contact person name is required'),
  ownerPhone: z.string().min(10, 'Valid 10-digit phone number is required'),
  imagesJson: z.string().optional(),
  isFeatured: z.boolean().optional().default(false),
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']).optional().default('APPROVED'),
});

export const publicSubmitPropertySchema = z.object({
  titleEn: z.string().min(3),
  titleGu: z.string().optional(),
  listingType: z.enum(['FOR_SALE', 'FOR_RENT', 'FOR_LEASE']).default('FOR_SALE'),
  category: z.enum([
    'RESIDENTIAL',
    'COMMERCIAL',
    'APARTMENT',
    'INDEPENDENT_HOUSE',
    'PLOT',
    'SHOP',
    'OFFICE',
    'AGRICULTURAL',
  ]).default('RESIDENTIAL'),
  price: z.number().positive(),
  priceDisplay: z.string().min(1),
  city: z.string().min(2),
  area: z.string().min(2),
  addressEn: z.string().min(1),
  addressGu: z.string().optional(),
  bhk: z.string().optional(),
  areaSqft: z.number().optional().nullable(),
  ownerName: z.string().min(2),
  ownerPhone: z.string().min(10),
  imagesJson: z.string().optional(),
});

export const updatePropertySchema = createPropertySchema.partial();

