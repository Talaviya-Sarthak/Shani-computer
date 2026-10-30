import { z } from 'zod';

export const createIpoSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  symbol: z.string().optional(),
  logoUrl: z.string().optional(),
  ipoType: z.enum(['MAINBOARD', 'SME']).default('MAINBOARD'),
  status: z.enum(['UPCOMING', 'OPEN', 'CLOSED', 'LISTED']).default('UPCOMING'),
  priceBand: z.string().optional(),
  issueSize: z.string().optional(),
  lotSize: z.string().optional(),
  gmp: z.string().optional(),
  openDate: z.string().optional().nullable(),
  closeDate: z.string().optional().nullable(),
  allotmentDate: z.string().optional().nullable(),
  listingDate: z.string().optional().nullable(),
  listingExchange: z.string().optional().default('BSE, NSE'),
  subscriptionInfo: z.string().optional(),
  overviewEn: z.string().min(10, 'English overview is required'),
  overviewGu: z.string().min(10, 'Gujarati overview is required'),
  officialLink: z.string().optional(),
  sourceName: z.string().optional().default('NSE / BSE Official Filings'),
});

export const updateIpoSchema = createIpoSchema.partial();

