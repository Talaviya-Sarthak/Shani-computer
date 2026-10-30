import { z } from 'zod';

export const createEnquirySchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().min(10, 'Valid 10-digit mobile number is required'),
  category: z.enum([
    'COMPUTER_SERVICES',
    'PRODUCTS',
    'GOVT_SERVICES',
    'JOBS',
    'PROPERTY',
    'GENERAL',
  ]).default('GENERAL'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export const updateEnquiryStatusSchema = z.object({
  status: z.enum(['PENDING', 'CONTACTED', 'RESOLVED', 'SPAM']),
  adminNotes: z.string().optional(),
});

