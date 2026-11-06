export type Language = 'gu' | 'en';

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR';
  lastLoginAt?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  type: string;
  nameEn: string;
  nameGu: string;
  slug: string;
  descriptionEn?: string;
  descriptionGu?: string;
  icon?: string;
  sortOrder: number;
  isActive: boolean;
}

export interface GovernmentJob {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  organizationEn: string;
  organizationGu: string;
  departmentEn?: string;
  departmentGu?: string;
  advtNumber?: string;
  totalVacancies?: number;
  qualificationEn: string;
  qualificationGu: string;
  ageLimit?: string;
  applicationFeesEn?: string;
  applicationFeesGu?: string;
  salaryEn?: string;
  salaryGu?: string;
  selectionProcessEn?: string;
  selectionProcessGu?: string;
  startDate?: string;
  endDate?: string;
  officialPdfUrl?: string;
  applyUrl?: string;
  descriptionEn: string;
  descriptionGu: string;
  imageUrl?: string;
  shortDescriptionGu?: string;
  detailedDescriptionGu?: string;
  publicationDate: string;
  status: 'DRAFT' | 'PUBLISHED';
  locationEn: string;
  locationGu: string;
  categoryId?: string;
  category?: Category;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PrivateJob {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  companyName: string;
  companyLogo?: string;
  locationEn: string;
  locationGu: string;
  salaryRange?: string;
  experience?: string;
  qualificationEn: string;
  qualificationGu: string;
  skills?: string;
  employmentType: string;
  descriptionEn: string;
  descriptionGu: string;
  imageUrl?: string;
  shortDescriptionGu?: string;
  detailedDescriptionGu?: string;
  publicationDate: string;
  status: 'DRAFT' | 'PUBLISHED';
  applyLink?: string;
  contactInfo?: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface CareerUpdate {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  type: 'RESULT' | 'ADMIT_CARD' | 'ANSWER_KEY' | 'EXAM_SCHEDULE';
  organization: string;
  fileUrl?: string;
  externalLink?: string;
  descriptionEn?: string;
  descriptionGu?: string;
  publishDate: string;
  isActive: boolean;
}

export interface GovernmentService {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  categoryId?: string;
  category?: Category;
  descriptionEn: string;
  descriptionGu: string;
  eligibilityEn?: string;
  eligibilityGu?: string;
  documentsEn?: string;
  documentsGu?: string;
  processEn?: string;
  processGu?: string;
  feesEn?: string;
  feesGu?: string;
  officialPortalUrl?: string;
  applyUrl?: string;
  faqJson?: string;
  imageUrl?: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface GovernmentScheme {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  categoryId?: string;
  category?: Category;
  descriptionEn: string;
  descriptionGu: string;
  shortDescriptionGu?: string;
  detailedDescriptionGu?: string;
  publicationDate: string;
  status: 'DRAFT' | 'PUBLISHED';
  eligibilityEn?: string;
  eligibilityGu?: string;
  benefitsEn?: string;
  benefitsGu?: string;
  documentsEn?: string;
  documentsGu?: string;
  processEn?: string;
  processGu?: string;
  officialPortalUrl?: string;
  applyUrl?: string;
  faqJson?: string;
  imageUrl?: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface EducationalResource {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  categoryId?: string;
  category?: Category;
  subcategory: 'CCC' | 'COMPUTER_LEARNING' | 'COMPETITIVE_EXAM' | 'GENERAL';
  descriptionEn?: string;
  descriptionGu?: string;
  fileUrl?: string;
  externalDownloadUrl?: string;
  thumbnailUrl?: string;
  fileSize?: string;
  language: 'GUJARATI' | 'ENGLISH' | 'BOTH';
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface University {
  id: string;
  nameEn: string;
  nameGu: string;
  slug: string;
  logoUrl?: string;
  locationEn: string;
  locationGu: string;
  websiteUrl: string;
  admissionUrl?: string;
  examUrl?: string;
  resultsUrl?: string;
  descriptionEn?: string;
  descriptionGu?: string;
  isActive: boolean;
}

export interface Newspaper {
  id: string;
  nameEn: string;
  nameGu: string;
  logoUrl?: string;
  websiteUrl: string;
  ePaperUrl?: string;
  descriptionEn?: string;
  descriptionGu?: string;
  category: string;
  sortOrder: number;
  isActive: boolean;
}

export interface BusinessService {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  shortDescEn: string;
  shortDescGu: string;
  descriptionEn: string;
  descriptionGu: string;
  icon?: string;
  imageUrl?: string;
  featuresJson?: string;
  estimatedTime?: string;
  isActive: boolean;
}

export interface Product {
  id: string;
  nameEn: string;
  nameGu: string;
  slug: string;
  categoryId?: string;
  category?: Category;
  price?: number;
  originalPrice?: number;
  shortDescEn?: string;
  shortDescGu?: string;
  descriptionEn: string;
  descriptionGu: string;
  specificationsJson?: string;
  imagesJson?: string;
  availability: 'IN_STOCK' | 'OUT_OF_STOCK' | 'ON_DEMAND';
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface Article {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  categoryId?: string;
  category?: Category;
  summaryEn: string;
  summaryGu: string;
  contentEn: string;
  contentGu: string;
  thumbnailUrl?: string;
  authorName: string;
  tags?: string;
  viewCount: number;
  isFeatured: boolean;
  isPublished: boolean;
  publishedAt: string;
}

export interface IpoRecord {
  id: string;
  companyName: string;
  symbol?: string;
  logoUrl?: string;
  ipoType: 'MAINBOARD' | 'SME';
  status: 'UPCOMING' | 'OPEN' | 'CLOSED' | 'LISTED';
  priceBand?: string;
  issueSize?: string;
  lotSize?: string;
  gmp?: string;
  openDate?: string;
  closeDate?: string;
  allotmentDate?: string;
  listingDate?: string;
  listingExchange?: string;
  subscriptionInfo?: string;
  overviewEn: string;
  overviewGu: string;
  officialLink?: string;
  sourceName: string;
  createdAt: string;
  updatedAt: string;
}

export interface Property {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  listingType: 'FOR_SALE' | 'FOR_RENT' | 'FOR_LEASE';
  category: 'RESIDENTIAL' | 'COMMERCIAL' | 'APARTMENT' | 'INDEPENDENT_HOUSE' | 'PLOT' | 'SHOP' | 'OFFICE' | 'AGRICULTURAL';
  price: number;
  priceDisplay: string;
  city: string;
  area: string;
  addressEn: string;
  addressGu: string;
  bhk?: string;
  bedrooms?: number;
  bathrooms?: number;
  areaSqft?: number;
  ownerName: string;
  ownerPhone: string;
  imagesJson?: string;
  isFeatured: boolean;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  email?: string;
  phone: string;
  category: 'COMPUTER_SERVICES' | 'PRODUCTS' | 'GOVT_SERVICES' | 'JOBS' | 'PROPERTY' | 'GENERAL';
  subject: string;
  message: string;
  status: 'PENDING' | 'CONTACTED' | 'RESOLVED' | 'SPAM';
  adminNotes?: string;
  createdAt: string;
}

export interface WebsiteSetting {
  business_profile: {
    businessName: string;
    businessNameGu: string;
    taglineEn: string;
    taglineGu: string;
    phone: string;
    whatsapp: string;
    email: string;
    addressEn: string;
    addressGu: string;
    googleMapsUrl: string;
    businessHoursEn: string;
    businessHoursGu: string;
  };
  announcement_banner?: {
    active: boolean;
    textEn: string;
    textGu: string;
    link: string;
    bgColor: 'blue' | 'amber' | 'emerald' | 'rose';
  };
}

export interface DynamicPage {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  contentEn: string;
  contentGu: string;
  metaTitle?: string;
  metaDescription?: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}
