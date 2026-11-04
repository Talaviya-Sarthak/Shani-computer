import React from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { JobsPage } from './pages/public/JobsPage';
import { JobDetailPage } from './pages/public/JobDetailPage';
import { CareerUpdatesPage } from './pages/public/CareerUpdatesPage';
import { GovServicesPage } from './pages/public/GovServicesPage';
import { GovServiceDetailPage } from './pages/public/GovServiceDetailPage';
import { GovSchemesPage } from './pages/public/GovSchemesPage';
import { GovSchemeDetailPage } from './pages/public/GovSchemeDetailPage';
import { EducationPage } from './pages/public/EducationPage';
import { BusinessPage } from './pages/public/BusinessPage';
import { ArticlesPage } from './pages/public/ArticlesPage';
import { ArticleDetailPage } from './pages/public/ArticleDetailPage';
import { IpoPage } from './pages/public/IpoPage';
import { PropertyPage } from './pages/public/PropertyPage';
import { ContactPage } from './pages/public/ContactPage';
import { AboutPage } from './pages/public/AboutPage';
import { SearchPage } from './pages/public/SearchPage';
import { DynamicPageView } from './pages/public/DynamicPageView';
import { InstallPage } from './pages/public/InstallPage';
import { InstallAppPrompt } from './components/public/InstallAppPrompt';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminJobsPage } from './pages/admin/AdminJobsPage';
import { AdminPrivateJobsPage } from './pages/admin/AdminPrivateJobsPage';
import { AdminGovtPage } from './pages/admin/AdminGovtPage';
import { AdminEducationPage } from './pages/admin/AdminEducationPage';
import { AdminBusinessPage } from './pages/admin/AdminBusinessPage';
import { AdminArticlesPage } from './pages/admin/AdminArticlesPage';
import { AdminIpoPage } from './pages/admin/AdminIpoPage';
import { AdminPropertyPage } from './pages/admin/AdminPropertyPage';
import { AdminEnquiriesPage } from './pages/admin/AdminEnquiriesPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminPagesPage } from './pages/admin/AdminPagesPage';
import { AdminMediaPage } from './pages/admin/AdminMediaPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { AdminShopStatusPage } from './pages/admin/AdminShopStatusPage';
import { AdminGoogleReviewsPage } from './pages/admin/AdminGoogleReviewsPage';
import { AdminSocialPagesPage } from './pages/admin/AdminSocialPagesPage';
import { AdminTeamPage } from './pages/admin/AdminTeamPage';
import { AdminScholarshipsPage } from './pages/admin/AdminScholarshipsPage';
import { AdminHomeSlidesPage } from './pages/admin/AdminHomeSlidesPage';

// Public Layout wrapper with Navbar and Footer
const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <InstallAppPrompt />
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Website Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/jobs/govt" element={<JobsPage defaultType="govt" />} />
              <Route path="/jobs/private" element={<JobsPage defaultType="private" />} />
              <Route path="/jobs/govt/:slug" element={<JobDetailPage />} />
              <Route path="/jobs/updates" element={<CareerUpdatesPage />} />

              <Route path="/government/services" element={<GovServicesPage />} />
              <Route path="/government/services/:slug" element={<GovServiceDetailPage />} />
              <Route path="/government/schemes" element={<GovSchemesPage />} />
              <Route path="/government/schemes/:slug" element={<GovSchemeDetailPage />} />

              <Route path="/education" element={<EducationPage initialTab="ccc" />} />
              <Route path="/education/ccc" element={<EducationPage initialTab="ccc" />} />
              <Route path="/education/tutorials" element={<EducationPage initialTab="tutorials" />} />
              <Route path="/education/competitive" element={<EducationPage initialTab="competitive" />} />
              <Route path="/education/universities" element={<EducationPage initialTab="universities" />} />
              <Route path="/education/newspapers" element={<EducationPage initialTab="newspapers" />} />

              <Route path="/business" element={<BusinessPage initialTab="services" />} />
              <Route path="/business/services" element={<BusinessPage initialTab="services" />} />
              <Route path="/business/products" element={<BusinessPage initialTab="products" />} />

              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/articles/:slug" element={<ArticleDetailPage />} />

              <Route path="/ipo" element={<IpoPage />} />
              <Route path="/property" element={<PropertyPage />} />

              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/install" element={<InstallPage />} />
              <Route path="/p/:slug" element={<DynamicPageView />} />
            </Route>

            {/* Admin Login */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Admin Dashboard Protected Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/overview" replace />} />
              <Route path="overview" element={<AdminOverviewPage />} />
              <Route path="jobs" element={<AdminJobsPage />} />
              <Route path="private-jobs" element={<AdminPrivateJobsPage />} />
              <Route path="government" element={<AdminGovtPage />} />
              <Route path="education" element={<AdminEducationPage />} />
              <Route path="business" element={<AdminBusinessPage />} />
              <Route path="articles" element={<AdminArticlesPage />} />
              <Route path="ipo" element={<AdminIpoPage />} />
              <Route path="property" element={<AdminPropertyPage />} />
              <Route path="enquiries" element={<AdminEnquiriesPage />} />
              <Route path="categories" element={<AdminCategoriesPage />} />
              <Route path="pages" element={<AdminPagesPage />} />
              <Route path="media" element={<AdminMediaPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
              <Route path="shop-status" element={<AdminShopStatusPage />} />
              <Route path="google-reviews" element={<AdminGoogleReviewsPage />} />
              <Route path="social-pages" element={<AdminSocialPagesPage />} />
              <Route path="team" element={<AdminTeamPage />} />
              <Route path="scholarships" element={<AdminScholarshipsPage />} />
              <Route path="home-slides" element={<AdminHomeSlidesPage />} />
            </Route>

            {/* 404 Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
};
