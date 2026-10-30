-- ============================================================
-- Shani Computer — Supabase PostgreSQL Schema
-- Run this in Supabase SQL Editor to create all tables
-- ============================================================

-- ENUMS
CREATE TYPE "Role" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'EDITOR');
CREATE TYPE "CategoryType" AS ENUM ('GOVT_JOB','PRIVATE_JOB','CAREER_UPDATE','GOVT_SERVICE','GOVT_SCHEME','EDUCATION','BUSINESS_SERVICE','PRODUCT','ARTICLE','PROPERTY');
CREATE TYPE "CareerUpdateType" AS ENUM ('RESULT','ADMIT_CARD','ANSWER_KEY','EXAM_SCHEDULE');
CREATE TYPE "EducationSubCategory" AS ENUM ('CCC','COMPUTER_LEARNING','COMPETITIVE_EXAM','GENERAL');
CREATE TYPE "LanguageAvailability" AS ENUM ('GUJARATI','ENGLISH','BOTH');
CREATE TYPE "ProductAvailability" AS ENUM ('IN_STOCK','OUT_OF_STOCK','ON_DEMAND');
CREATE TYPE "IpoType" AS ENUM ('MAINBOARD','SME');
CREATE TYPE "IpoStatus" AS ENUM ('UPCOMING','OPEN','CLOSED','LISTED');
CREATE TYPE "PropertyListingType" AS ENUM ('FOR_SALE','FOR_RENT','FOR_LEASE');
CREATE TYPE "PropertyCategory" AS ENUM ('RESIDENTIAL','COMMERCIAL','APARTMENT','INDEPENDENT_HOUSE','PLOT','SHOP','OFFICE','AGRICULTURAL');
CREATE TYPE "PropertyStatus" AS ENUM ('PENDING','APPROVED','REJECTED');
CREATE TYPE "EnquiryCategory" AS ENUM ('COMPUTER_SERVICES','PRODUCTS','GOVT_SERVICES','JOBS','PROPERTY','GENERAL');
CREATE TYPE "EnquiryStatus" AS ENUM ('PENDING','CONTACTED','RESOLVED','SPAM');

-- ============================================================
-- 1. Auth & Admin
-- ============================================================
CREATE TABLE admins (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email         TEXT NOT NULL UNIQUE,
  "passwordHash" TEXT NOT NULL,
  "fullName"    TEXT NOT NULL,
  role          "Role" NOT NULL DEFAULT 'SUPER_ADMIN',
  "isActive"    BOOLEAN NOT NULL DEFAULT TRUE,
  "lastLoginAt" TIMESTAMPTZ,
  "createdAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE admin_refresh_tokens (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "adminId"   UUID NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  "tokenHash" TEXT NOT NULL UNIQUE,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  revoked     BOOLEAN NOT NULL DEFAULT FALSE,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON admin_refresh_tokens ("adminId");

CREATE TABLE admin_activity_logs (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "adminId"    UUID NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  action       TEXT NOT NULL,
  "entityType" TEXT NOT NULL,
  "entityId"   TEXT,
  details      TEXT,
  "ipAddress"  TEXT,
  "createdAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON admin_activity_logs ("adminId");
CREATE INDEX ON admin_activity_logs ("entityType");

-- ============================================================
-- 2. CMS & Dynamic Categories
-- ============================================================
CREATE TABLE categories (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type            "CategoryType" NOT NULL,
  "nameEn"        TEXT NOT NULL,
  "nameGu"        TEXT NOT NULL,
  slug            TEXT NOT NULL,
  "descriptionEn" TEXT,
  "descriptionGu" TEXT,
  icon            TEXT,
  "sortOrder"     INT NOT NULL DEFAULT 0,
  "isActive"      BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (type, slug)
);
CREATE INDEX ON categories (type);

CREATE TABLE dynamic_pages (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"         TEXT NOT NULL,
  "titleGu"         TEXT NOT NULL,
  slug              TEXT NOT NULL UNIQUE,
  "contentEn"       TEXT NOT NULL,
  "contentGu"       TEXT NOT NULL,
  "metaTitle"       TEXT,
  "metaDescription" TEXT,
  "isPublished"     BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE website_settings (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key         TEXT NOT NULL UNIQUE,
  "valueJson" TEXT NOT NULL,
  description TEXT,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE media_files (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  filename       TEXT NOT NULL,
  "originalName" TEXT NOT NULL,
  "mimeType"     TEXT NOT NULL,
  "fileSize"     INT NOT NULL,
  "fileUrl"      TEXT NOT NULL,
  "storagePath"  TEXT NOT NULL,
  "bucketName"   TEXT NOT NULL DEFAULT 'shani-computer',
  "uploadedBy"   TEXT,
  "createdAt"    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON media_files ("bucketName");

-- ============================================================
-- 3. Jobs & Career
-- ============================================================
CREATE TABLE government_jobs (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"            TEXT NOT NULL,
  "titleGu"            TEXT NOT NULL,
  slug                 TEXT NOT NULL UNIQUE,
  "organizationEn"     TEXT NOT NULL,
  "organizationGu"     TEXT NOT NULL,
  "departmentEn"       TEXT,
  "departmentGu"       TEXT,
  "advtNumber"         TEXT,
  "totalVacancies"     INT,
  "qualificationEn"    TEXT NOT NULL,
  "qualificationGu"    TEXT NOT NULL,
  "ageLimit"           TEXT,
  "applicationFeesEn"  TEXT,
  "applicationFeesGu"  TEXT,
  "salaryEn"           TEXT,
  "salaryGu"           TEXT,
  "selectionProcessEn" TEXT,
  "selectionProcessGu" TEXT,
  "startDate"          TIMESTAMPTZ,
  "endDate"            TIMESTAMPTZ,
  "officialPdfUrl"     TEXT,
  "applyUrl"           TEXT,
  "descriptionEn"      TEXT NOT NULL,
  "descriptionGu"      TEXT NOT NULL,
  "locationEn"         TEXT NOT NULL DEFAULT 'Gujarat',
  "locationGu"         TEXT NOT NULL DEFAULT 'ગુજરાત',
  "categoryId"         UUID REFERENCES categories(id) ON DELETE SET NULL,
  "isFeatured"         BOOLEAN NOT NULL DEFAULT FALSE,
  "isActive"           BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON government_jobs ("isActive", "isFeatured");
CREATE INDEX ON government_jobs ("endDate");

CREATE TABLE private_jobs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"       TEXT NOT NULL,
  "titleGu"       TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  "companyName"   TEXT NOT NULL,
  "companyLogo"   TEXT,
  "locationEn"    TEXT NOT NULL,
  "locationGu"    TEXT NOT NULL,
  "salaryRange"   TEXT,
  experience      TEXT,
  "qualificationEn" TEXT NOT NULL,
  "qualificationGu" TEXT NOT NULL,
  skills          TEXT,
  "employmentType" TEXT NOT NULL DEFAULT 'Full Time',
  "descriptionEn" TEXT NOT NULL,
  "descriptionGu" TEXT NOT NULL,
  "applyLink"     TEXT,
  "contactInfo"   TEXT,
  "isFeatured"    BOOLEAN NOT NULL DEFAULT FALSE,
  "isActive"      BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON private_jobs ("isActive", "isFeatured");

CREATE TABLE career_updates (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"     TEXT NOT NULL,
  "titleGu"     TEXT NOT NULL,
  slug          TEXT NOT NULL UNIQUE,
  type          "CareerUpdateType" NOT NULL,
  organization  TEXT NOT NULL,
  "fileUrl"     TEXT,
  "externalLink" TEXT,
  "descriptionEn" TEXT,
  "descriptionGu" TEXT,
  "publishDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "isActive"    BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON career_updates (type, "isActive");

-- ============================================================
-- 4. Government Services & Schemes
-- ============================================================
CREATE TABLE government_services (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"          TEXT NOT NULL,
  "titleGu"          TEXT NOT NULL,
  slug               TEXT NOT NULL UNIQUE,
  "categoryId"       UUID REFERENCES categories(id) ON DELETE SET NULL,
  "descriptionEn"    TEXT NOT NULL,
  "descriptionGu"    TEXT NOT NULL,
  "eligibilityEn"    TEXT,
  "eligibilityGu"    TEXT,
  "documentsEn"      TEXT,
  "documentsGu"      TEXT,
  "processEn"        TEXT,
  "processGu"        TEXT,
  "feesEn"           TEXT,
  "feesGu"           TEXT,
  "officialPortalUrl" TEXT,
  "applyUrl"         TEXT,
  "faqJson"          TEXT,
  "imageUrl"         TEXT,
  "isFeatured"       BOOLEAN NOT NULL DEFAULT FALSE,
  "isActive"         BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON government_services ("isActive", "isFeatured");

CREATE TABLE government_schemes (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"          TEXT NOT NULL,
  "titleGu"          TEXT NOT NULL,
  slug               TEXT NOT NULL UNIQUE,
  "categoryId"       UUID REFERENCES categories(id) ON DELETE SET NULL,
  "descriptionEn"    TEXT NOT NULL,
  "descriptionGu"    TEXT NOT NULL,
  "eligibilityEn"    TEXT,
  "eligibilityGu"    TEXT,
  "benefitsEn"       TEXT,
  "benefitsGu"       TEXT,
  "documentsEn"      TEXT,
  "documentsGu"      TEXT,
  "processEn"        TEXT,
  "processGu"        TEXT,
  "officialPortalUrl" TEXT,
  "applyUrl"         TEXT,
  "faqJson"          TEXT,
  "imageUrl"         TEXT,
  "isFeatured"       BOOLEAN NOT NULL DEFAULT FALSE,
  "isActive"         BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON government_schemes ("isActive", "isFeatured");

-- ============================================================
-- 5. Education & Student Resources
-- ============================================================
CREATE TABLE educational_resources (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"             TEXT NOT NULL,
  "titleGu"             TEXT NOT NULL,
  slug                  TEXT NOT NULL UNIQUE,
  "categoryId"          UUID REFERENCES categories(id) ON DELETE SET NULL,
  subcategory           "EducationSubCategory" NOT NULL DEFAULT 'GENERAL',
  "descriptionEn"       TEXT,
  "descriptionGu"       TEXT,
  "fileUrl"             TEXT,
  "externalDownloadUrl" TEXT,
  "thumbnailUrl"        TEXT,
  "fileSize"            TEXT,
  language              "LanguageAvailability" NOT NULL DEFAULT 'BOTH',
  "isFeatured"          BOOLEAN NOT NULL DEFAULT FALSE,
  "isActive"            BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON educational_resources (subcategory, "isActive");

CREATE TABLE universities (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "nameEn"       TEXT NOT NULL,
  "nameGu"       TEXT NOT NULL,
  slug           TEXT NOT NULL UNIQUE,
  "logoUrl"      TEXT,
  "locationEn"   TEXT NOT NULL,
  "locationGu"   TEXT NOT NULL,
  "websiteUrl"   TEXT NOT NULL,
  "admissionUrl" TEXT,
  "examUrl"      TEXT,
  "resultsUrl"   TEXT,
  "descriptionEn" TEXT,
  "descriptionGu" TEXT,
  "isActive"     BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON universities ("isActive");

CREATE TABLE newspapers (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "nameEn"       TEXT NOT NULL,
  "nameGu"       TEXT NOT NULL,
  "logoUrl"      TEXT,
  "websiteUrl"   TEXT NOT NULL,
  "ePaperUrl"    TEXT,
  "descriptionEn" TEXT,
  "descriptionGu" TEXT,
  category       TEXT NOT NULL DEFAULT 'Daily',
  "sortOrder"    INT NOT NULL DEFAULT 0,
  "isActive"     BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON newspapers ("isActive");

-- ============================================================
-- 6. Business Services & Products
-- ============================================================
CREATE TABLE business_services (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"       TEXT NOT NULL,
  "titleGu"       TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  "shortDescEn"   TEXT NOT NULL,
  "shortDescGu"   TEXT NOT NULL,
  "descriptionEn" TEXT NOT NULL,
  "descriptionGu" TEXT NOT NULL,
  icon            TEXT,
  "imageUrl"      TEXT,
  "featuresJson"  TEXT,
  "estimatedTime" TEXT,
  "isActive"      BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON business_services ("isActive");

CREATE TABLE products (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "nameEn"             TEXT NOT NULL,
  "nameGu"             TEXT NOT NULL,
  slug                 TEXT NOT NULL UNIQUE,
  "categoryId"         UUID REFERENCES categories(id) ON DELETE SET NULL,
  price                FLOAT,
  "originalPrice"      FLOAT,
  "shortDescEn"        TEXT,
  "shortDescGu"        TEXT,
  "descriptionEn"      TEXT NOT NULL,
  "descriptionGu"      TEXT NOT NULL,
  "specificationsJson" TEXT,
  "imagesJson"         TEXT,
  availability         "ProductAvailability" NOT NULL DEFAULT 'IN_STOCK',
  "isFeatured"         BOOLEAN NOT NULL DEFAULT FALSE,
  "isActive"           BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON products ("isActive", "isFeatured");

-- ============================================================
-- 7. Articles / Inspire Stories
-- ============================================================
CREATE TABLE articles (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"      TEXT NOT NULL,
  "titleGu"      TEXT NOT NULL,
  slug           TEXT NOT NULL UNIQUE,
  "categoryId"   UUID REFERENCES categories(id) ON DELETE SET NULL,
  "summaryEn"    TEXT NOT NULL,
  "summaryGu"    TEXT NOT NULL,
  "contentEn"    TEXT NOT NULL,
  "contentGu"    TEXT NOT NULL,
  "thumbnailUrl" TEXT,
  "authorName"   TEXT NOT NULL DEFAULT 'Shani Computer Editorial',
  tags           TEXT,
  "viewCount"    INT NOT NULL DEFAULT 0,
  "isFeatured"   BOOLEAN NOT NULL DEFAULT FALSE,
  "isPublished"  BOOLEAN NOT NULL DEFAULT TRUE,
  "publishedAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "createdAt"    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON articles ("isPublished", "isFeatured");

-- ============================================================
-- 8. IPO Records
-- ============================================================
CREATE TABLE ipo_records (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "companyName"      TEXT NOT NULL,
  symbol             TEXT,
  "logoUrl"          TEXT,
  "ipoType"          "IpoType" NOT NULL DEFAULT 'MAINBOARD',
  status             "IpoStatus" NOT NULL DEFAULT 'UPCOMING',
  "priceBand"        TEXT,
  "issueSize"        TEXT,
  "lotSize"          TEXT,
  gmp                TEXT,
  "openDate"         TIMESTAMPTZ,
  "closeDate"        TIMESTAMPTZ,
  "allotmentDate"    TIMESTAMPTZ,
  "listingDate"      TIMESTAMPTZ,
  "listingExchange"  TEXT DEFAULT 'BSE, NSE',
  "subscriptionInfo" TEXT,
  "overviewEn"       TEXT NOT NULL,
  "overviewGu"       TEXT NOT NULL,
  "officialLink"     TEXT,
  "sourceName"       TEXT NOT NULL DEFAULT 'NSE / BSE Official Filings',
  "createdAt"        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON ipo_records (status);

-- ============================================================
-- 9. Property Listings
-- ============================================================
CREATE TABLE properties (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"      TEXT NOT NULL,
  "titleGu"      TEXT NOT NULL,
  slug           TEXT NOT NULL UNIQUE,
  "listingType"  "PropertyListingType" NOT NULL DEFAULT 'FOR_SALE',
  category       "PropertyCategory" NOT NULL DEFAULT 'RESIDENTIAL',
  price          FLOAT NOT NULL,
  "priceDisplay" TEXT NOT NULL,
  city           TEXT NOT NULL DEFAULT 'Ahmedabad',
  area           TEXT NOT NULL,
  "addressEn"    TEXT NOT NULL,
  "addressGu"    TEXT NOT NULL,
  bhk            TEXT,
  bedrooms       INT,
  bathrooms      INT,
  "areaSqft"     FLOAT,
  "ownerName"    TEXT NOT NULL,
  "ownerPhone"   TEXT NOT NULL,
  "imagesJson"   TEXT,
  "isFeatured"   BOOLEAN NOT NULL DEFAULT FALSE,
  status         "PropertyStatus" NOT NULL DEFAULT 'PENDING',
  "createdAt"    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON properties (status, city);
CREATE INDEX ON properties ("isFeatured");

-- ============================================================
-- 10. Contact & Enquiries
-- ============================================================
CREATE TABLE contact_enquiries (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL,
  email        TEXT,
  phone        TEXT NOT NULL,
  category     "EnquiryCategory" NOT NULL DEFAULT 'GENERAL',
  subject      TEXT NOT NULL,
  message      TEXT NOT NULL,
  status       "EnquiryStatus" NOT NULL DEFAULT 'PENDING',
  "adminNotes" TEXT,
  "createdAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX ON contact_enquiries (status, category);
