-- ============================================================
-- Shani Computer — Supabase PostgreSQL Schema
-- Run this in Supabase SQL Editor to create all tables
-- ============================================================

-- ENUMS
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'Role') THEN
    CREATE TYPE "Role" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'EDITOR');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'CategoryType') THEN
    CREATE TYPE "CategoryType" AS ENUM ('GOVT_JOB','PRIVATE_JOB','CAREER_UPDATE','GOVT_SERVICE','GOVT_SCHEME','EDUCATION','BUSINESS_SERVICE','PRODUCT','ARTICLE','PROPERTY');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'CareerUpdateType') THEN
    CREATE TYPE "CareerUpdateType" AS ENUM ('RESULT','ADMIT_CARD','ANSWER_KEY','EXAM_SCHEDULE');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'EducationSubCategory') THEN
    CREATE TYPE "EducationSubCategory" AS ENUM ('CCC','COMPUTER_LEARNING','COMPETITIVE_EXAM','GENERAL');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'LanguageAvailability') THEN
    CREATE TYPE "LanguageAvailability" AS ENUM ('GUJARATI','ENGLISH','BOTH');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ProductAvailability') THEN
    CREATE TYPE "ProductAvailability" AS ENUM ('IN_STOCK','OUT_OF_STOCK','ON_DEMAND');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'IpoType') THEN
    CREATE TYPE "IpoType" AS ENUM ('MAINBOARD','SME');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'IpoStatus') THEN
    CREATE TYPE "IpoStatus" AS ENUM ('UPCOMING','OPEN','CLOSED','LISTED');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'PropertyListingType') THEN
    CREATE TYPE "PropertyListingType" AS ENUM ('FOR_SALE','FOR_RENT','FOR_LEASE');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'PropertyCategory') THEN
    CREATE TYPE "PropertyCategory" AS ENUM ('RESIDENTIAL','COMMERCIAL','APARTMENT','INDEPENDENT_HOUSE','PLOT','SHOP','OFFICE','AGRICULTURAL');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'PropertyStatus') THEN
    CREATE TYPE "PropertyStatus" AS ENUM ('PENDING','APPROVED','REJECTED');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'EnquiryCategory') THEN
    CREATE TYPE "EnquiryCategory" AS ENUM ('COMPUTER_SERVICES','PRODUCTS','GOVT_SERVICES','JOBS','PROPERTY','GENERAL');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'EnquiryStatus') THEN
    CREATE TYPE "EnquiryStatus" AS ENUM ('PENDING','CONTACTED','RESOLVED','SPAM');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ShopStatus') THEN
    CREATE TYPE "ShopStatus" AS ENUM ('OPEN','CLOSED','TEMPORARILY_CLOSED','HOLIDAY');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'PublicationStatus') THEN
    CREATE TYPE "PublicationStatus" AS ENUM ('DRAFT','PUBLISHED');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'SocialPlatform') THEN
    CREATE TYPE "SocialPlatform" AS ENUM ('FACEBOOK','INSTAGRAM','YOUTUBE','WHATSAPP','TELEGRAM','LINKEDIN','X','OTHER');
  END IF;
END $$;

-- ============================================================
-- 1. Auth & Admin
-- ============================================================
CREATE TABLE IF NOT EXISTS admins (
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

CREATE TABLE IF NOT EXISTS admin_refresh_tokens (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "adminId"   UUID NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  "tokenHash" TEXT NOT NULL UNIQUE,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  revoked     BOOLEAN NOT NULL DEFAULT FALSE,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS admin_refresh_tokens_admin_id_idx ON admin_refresh_tokens ("adminId");

CREATE TABLE IF NOT EXISTS admin_activity_logs (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "adminId"    UUID NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  action       TEXT NOT NULL,
  "entityType" TEXT NOT NULL,
  "entityId"   TEXT,
  details      TEXT,
  "ipAddress"  TEXT,
  "createdAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS admin_activity_logs_admin_id_idx ON admin_activity_logs ("adminId");
CREATE INDEX IF NOT EXISTS admin_activity_logs_entity_type_idx ON admin_activity_logs ("entityType");

-- ============================================================
-- 2. CMS & Dynamic Categories
-- ============================================================
CREATE TABLE IF NOT EXISTS categories (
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
CREATE INDEX IF NOT EXISTS categories_type_idx ON categories (type);

CREATE TABLE IF NOT EXISTS dynamic_pages (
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

CREATE TABLE IF NOT EXISTS website_settings (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key         TEXT NOT NULL UNIQUE,
  "valueJson" TEXT NOT NULL,
  description TEXT,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS media_files (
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
CREATE INDEX IF NOT EXISTS media_files_bucket_name_idx ON media_files ("bucketName");

-- ============================================================
-- 3. Jobs & Career
-- ============================================================
CREATE TABLE IF NOT EXISTS government_jobs (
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
  "imageUrl"           TEXT,
  "shortDescriptionGu" TEXT,
  "detailedDescriptionGu" TEXT,
  "publicationDate"    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "status"             "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
  "locationEn"         TEXT NOT NULL DEFAULT 'Gujarat',
  "locationGu"         TEXT NOT NULL DEFAULT 'ગુજરાત',
  "categoryId"         UUID REFERENCES categories(id) ON DELETE SET NULL,
  "isFeatured"         BOOLEAN NOT NULL DEFAULT FALSE,
  "isActive"           BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS government_jobs_active_featured_idx ON government_jobs ("isActive", "isFeatured");
CREATE INDEX IF NOT EXISTS government_jobs_end_date_idx ON government_jobs ("endDate");

CREATE TABLE IF NOT EXISTS private_jobs (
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
  "imageUrl"      TEXT,
  "shortDescriptionGu" TEXT,
  "detailedDescriptionGu" TEXT,
  "publicationDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "status"        "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
  "applyLink"     TEXT,
  "contactInfo"   TEXT,
  "isFeatured"    BOOLEAN NOT NULL DEFAULT FALSE,
  "isActive"      BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS private_jobs_active_featured_idx ON private_jobs ("isActive", "isFeatured");

CREATE TABLE IF NOT EXISTS career_updates (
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
CREATE INDEX IF NOT EXISTS career_updates_type_active_idx ON career_updates (type, "isActive");

-- ============================================================
-- 4. Government Services & Schemes
-- ============================================================
CREATE TABLE IF NOT EXISTS government_services (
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
CREATE INDEX IF NOT EXISTS government_services_active_featured_idx ON government_services ("isActive", "isFeatured");

CREATE TABLE IF NOT EXISTS government_schemes (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"          TEXT NOT NULL,
  "titleGu"          TEXT NOT NULL,
  slug               TEXT NOT NULL UNIQUE,
  "categoryId"       UUID REFERENCES categories(id) ON DELETE SET NULL,
  "descriptionEn"    TEXT NOT NULL,
  "descriptionGu"    TEXT NOT NULL,
  "shortDescriptionGu" TEXT,
  "detailedDescriptionGu" TEXT,
  "publicationDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "status"          "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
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
CREATE INDEX IF NOT EXISTS government_schemes_active_featured_idx ON government_schemes ("isActive", "isFeatured");

-- ============================================================
-- 5. Education & Student Resources
-- ============================================================
CREATE TABLE IF NOT EXISTS educational_resources (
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
CREATE INDEX IF NOT EXISTS educational_resources_subcategory_active_idx ON educational_resources (subcategory, "isActive");

CREATE TABLE IF NOT EXISTS universities (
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
CREATE INDEX IF NOT EXISTS universities_active_idx ON universities ("isActive");

CREATE TABLE IF NOT EXISTS newspapers (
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
CREATE INDEX IF NOT EXISTS newspapers_active_idx ON newspapers ("isActive");

-- ============================================================
-- 6. Business Services & Products
-- ============================================================
CREATE TABLE IF NOT EXISTS business_services (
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
CREATE INDEX IF NOT EXISTS business_services_active_idx ON business_services ("isActive");

CREATE TABLE IF NOT EXISTS products (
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
CREATE INDEX IF NOT EXISTS products_active_featured_idx ON products ("isActive", "isFeatured");

-- ============================================================
-- 7. Articles / Inspire Stories
-- ============================================================
CREATE TABLE IF NOT EXISTS articles (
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
CREATE INDEX IF NOT EXISTS articles_published_featured_idx ON articles ("isPublished", "isFeatured");

-- ============================================================
-- 8. IPO Records
-- ============================================================
CREATE TABLE IF NOT EXISTS ipo_records (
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
CREATE INDEX IF NOT EXISTS ipo_records_status_idx ON ipo_records (status);

-- ============================================================
-- 9. Property Listings
-- ============================================================
CREATE TABLE IF NOT EXISTS properties (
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
CREATE INDEX IF NOT EXISTS properties_status_city_idx ON properties (status, city);
CREATE INDEX IF NOT EXISTS properties_featured_idx ON properties ("isFeatured");

-- ============================================================
-- 10. Contact & Enquiries
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_enquiries (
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
CREATE INDEX IF NOT EXISTS contact_enquiries_status_category_idx ON contact_enquiries (status, category);

-- ============================================================
-- 11. Shop Status & Working Hours
-- ============================================================
CREATE TABLE IF NOT EXISTS shop_status_config (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "manualStatus"     "ShopStatus" DEFAULT 'OPEN',
  "isManualOverride" BOOLEAN NOT NULL DEFAULT FALSE,
  "announcementEn"   TEXT,
  "announcementGu"   TEXT,
  "createdAt"        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS working_hours (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "dayOfWeek" INT NOT NULL UNIQUE,
  "isOpen"    BOOLEAN NOT NULL DEFAULT TRUE,
  "openTime"  TEXT,
  "closeTime" TEXT,
  "breakStart" TEXT,
  "breakEnd"  TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS holidays (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date          TIMESTAMPTZ NOT NULL,
  "nameEn"      TEXT NOT NULL,
  "nameGu"      TEXT NOT NULL,
  "isRecurring" BOOLEAN NOT NULL DEFAULT FALSE,
  "createdAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 12. Google Reviews, Social Pages & Team
-- ============================================================
CREATE TABLE IF NOT EXISTS google_review_config (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "businessNameEn" TEXT NOT NULL DEFAULT 'Shani Computer',
  "businessNameGu" TEXT NOT NULL DEFAULT 'શનિ કમ્પ્યુટર',
  "businessUrl"   TEXT,
  "mapsUrl"       TEXT,
  "reviewUrl"     TEXT,
  "headingEn"     TEXT NOT NULL DEFAULT 'Customer Reviews',
  "headingGu"     TEXT NOT NULL DEFAULT 'ગ્રાહક સમીક્ષાઓ',
  "promoMessageEn" TEXT,
  "promoMessageGu" TEXT,
  "isEnabled"     BOOLEAN NOT NULL DEFAULT TRUE,
  "displayOrder"  INT NOT NULL DEFAULT 10,
  "createdAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS social_pages (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform        "SocialPlatform" NOT NULL,
  "nameEn"        TEXT NOT NULL,
  "nameGu"        TEXT NOT NULL,
  url             TEXT NOT NULL,
  icon            TEXT,
  "descriptionEn" TEXT,
  "descriptionGu" TEXT,
  "sortOrder"     INT NOT NULL DEFAULT 0,
  "isEnabled"     BOOLEAN NOT NULL DEFAULT TRUE,
  "openInNewTab"  BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS social_pages_sort_order_idx ON social_pages ("sortOrder");

CREATE TABLE IF NOT EXISTS team_members (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "nameEn"    TEXT NOT NULL,
  "nameGu"    TEXT NOT NULL,
  "positionEn" TEXT NOT NULL,
  "positionGu" TEXT NOT NULL,
  "bioEn"     TEXT,
  "bioGu"     TEXT,
  "imageUrl"  TEXT,
  phone       TEXT,
  email       TEXT,
  "sortOrder" INT NOT NULL DEFAULT 0,
  "isActive"  BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS team_members_active_sort_order_idx ON team_members ("isActive", "sortOrder");

-- ============================================================
-- 13. Scholarships & Homepage Slides
-- ============================================================
CREATE TABLE IF NOT EXISTS scholarships (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"      TEXT NOT NULL,
  "titleGu"      TEXT NOT NULL,
  slug           TEXT NOT NULL UNIQUE,
  "providerEn"   TEXT NOT NULL,
  "providerGu"   TEXT NOT NULL,
  "descriptionEn" TEXT NOT NULL,
  "descriptionGu" TEXT NOT NULL,
  "eligibilityEn" TEXT,
  "eligibilityGu" TEXT,
  "benefitsEn"   TEXT,
  "benefitsGu"   TEXT,
  "documentsEn"  TEXT,
  "documentsGu"  TEXT,
  "processEn"    TEXT,
  "processGu"    TEXT,
  "amountEn"     TEXT,
  "amountGu"     TEXT,
  "deadlineDate" TIMESTAMPTZ,
  "applyUrl"    TEXT,
  "officialUrl" TEXT,
  "imageUrl"    TEXT,
  "shortDescriptionGu" TEXT,
  "detailedDescriptionGu" TEXT,
  "publicationDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "status"      "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
  "isFeatured"  BOOLEAN NOT NULL DEFAULT FALSE,
  "isActive"    BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS scholarships_active_featured_idx ON scholarships ("isActive", "isFeatured");

CREATE TABLE IF NOT EXISTS home_slides (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titleEn"    TEXT,
  "titleGu"    TEXT,
  "subtitleEn" TEXT,
  "subtitleGu" TEXT,
  "imageUrl"   TEXT NOT NULL,
  "linkUrl"    TEXT,
  "linkTextEn" TEXT,
  "linkTextGu" TEXT,
  "sortOrder"  INT NOT NULL DEFAULT 0,
  "isActive"   BOOLEAN NOT NULL DEFAULT TRUE,
  "startDate"  TIMESTAMPTZ,
  "endDate"    TIMESTAMPTZ,
  "createdAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS home_slides_active_sort_order_idx ON home_slides ("isActive", "sortOrder");

-- ============================================================
-- 14. Admissions
-- ============================================================
CREATE TABLE IF NOT EXISTS admissions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  "instituteName" TEXT,
  courses         TEXT,
  eligibility     TEXT,
  description     TEXT NOT NULL,
  "shortDescription" TEXT,
  "detailedDescription" TEXT,
  "publicationDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "status"        "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
  "applyUrl"      TEXT,
  "notificationUrl" TEXT,
  "startDate"     TIMESTAMPTZ,
  "endDate"       TIMESTAMPTZ,
  "imageUrl"      TEXT,
  "isFeatured"    BOOLEAN NOT NULL DEFAULT FALSE,
  "isActive"      BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS admissions_active_featured_idx ON admissions ("isActive", "isFeatured");

-- ============================================================
-- 15. Results
-- ============================================================
CREATE TABLE IF NOT EXISTS results (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         TEXT NOT NULL,
  "publishDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "linkUrl"     TEXT,
  "isActive"    BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS results_active_idx ON results ("isActive");

-- ============================================================
-- 16. Call Letters (Offer Letters)
-- ============================================================
CREATE TABLE IF NOT EXISTS call_letters (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         TEXT NOT NULL,
  "publishDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "linkUrl"     TEXT,
  "isActive"    BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS call_letters_active_idx ON call_letters ("isActive");

-- ============================================================
-- 17. Translation Cache
-- ============================================================
CREATE TABLE IF NOT EXISTS translation_cache (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "sourceHash" TEXT NOT NULL UNIQUE,
  "sourceText" TEXT NOT NULL,
  "targetText" TEXT NOT NULL,
  "fromLang"   TEXT NOT NULL DEFAULT 'gu',
  "toLang"     TEXT NOT NULL DEFAULT 'en',
  "createdAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS translation_cache_hash_idx ON translation_cache ("sourceHash");

-- ============================================================
-- 18. Safe upgrades for an existing Supabase database
-- ============================================================
-- CREATE TABLE IF NOT EXISTS does not add columns to tables that
-- already exist. These statements make this file safe to run on
-- both a new database and the existing application database.
ALTER TABLE government_jobs
  ADD COLUMN IF NOT EXISTS "imageUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "shortDescriptionGu" TEXT,
  ADD COLUMN IF NOT EXISTS "detailedDescriptionGu" TEXT,
  ADD COLUMN IF NOT EXISTS "publicationDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS "status" "PublicationStatus";

ALTER TABLE private_jobs
  ADD COLUMN IF NOT EXISTS "imageUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "shortDescriptionGu" TEXT,
  ADD COLUMN IF NOT EXISTS "detailedDescriptionGu" TEXT,
  ADD COLUMN IF NOT EXISTS "publicationDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS "status" "PublicationStatus";

ALTER TABLE government_schemes
  ADD COLUMN IF NOT EXISTS "shortDescriptionGu" TEXT,
  ADD COLUMN IF NOT EXISTS "detailedDescriptionGu" TEXT,
  ADD COLUMN IF NOT EXISTS "publicationDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS "status" "PublicationStatus";

ALTER TABLE scholarships
  ADD COLUMN IF NOT EXISTS "shortDescriptionGu" TEXT,
  ADD COLUMN IF NOT EXISTS "detailedDescriptionGu" TEXT,
  ADD COLUMN IF NOT EXISTS "publicationDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS "status" "PublicationStatus";

ALTER TABLE admissions
  ADD COLUMN IF NOT EXISTS "shortDescription" TEXT,
  ADD COLUMN IF NOT EXISTS "detailedDescription" TEXT,
  ADD COLUMN IF NOT EXISTS "publicationDate" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS "status" "PublicationStatus";

UPDATE government_jobs SET "status" = CASE WHEN "isActive" THEN 'PUBLISHED'::"PublicationStatus" ELSE 'DRAFT'::"PublicationStatus" END WHERE "status" IS NULL;
UPDATE private_jobs SET "status" = CASE WHEN "isActive" THEN 'PUBLISHED'::"PublicationStatus" ELSE 'DRAFT'::"PublicationStatus" END WHERE "status" IS NULL;
UPDATE government_schemes SET "status" = CASE WHEN "isActive" THEN 'PUBLISHED'::"PublicationStatus" ELSE 'DRAFT'::"PublicationStatus" END WHERE "status" IS NULL;
UPDATE scholarships SET "status" = CASE WHEN "isActive" THEN 'PUBLISHED'::"PublicationStatus" ELSE 'DRAFT'::"PublicationStatus" END WHERE "status" IS NULL;
UPDATE admissions SET "status" = CASE WHEN "isActive" THEN 'PUBLISHED'::"PublicationStatus" ELSE 'DRAFT'::"PublicationStatus" END WHERE "status" IS NULL;

ALTER TABLE government_jobs ALTER COLUMN "status" SET DEFAULT 'DRAFT', ALTER COLUMN "status" SET NOT NULL;
ALTER TABLE private_jobs ALTER COLUMN "status" SET DEFAULT 'DRAFT', ALTER COLUMN "status" SET NOT NULL;
ALTER TABLE government_schemes ALTER COLUMN "status" SET DEFAULT 'DRAFT', ALTER COLUMN "status" SET NOT NULL;
ALTER TABLE scholarships ALTER COLUMN "status" SET DEFAULT 'DRAFT', ALTER COLUMN "status" SET NOT NULL;
ALTER TABLE admissions ALTER COLUMN "status" SET DEFAULT 'DRAFT', ALTER COLUMN "status" SET NOT NULL;

UPDATE government_jobs
SET "detailedDescriptionGu" = "descriptionGu"
WHERE "detailedDescriptionGu" IS NULL;

UPDATE private_jobs
SET "detailedDescriptionGu" = "descriptionGu"
WHERE "detailedDescriptionGu" IS NULL;

UPDATE government_schemes
SET "detailedDescriptionGu" = "descriptionGu"
WHERE "detailedDescriptionGu" IS NULL;

UPDATE scholarships
SET "detailedDescriptionGu" = "descriptionGu"
WHERE "detailedDescriptionGu" IS NULL;

UPDATE admissions
SET "detailedDescription" = "description"
WHERE "detailedDescription" IS NULL;
