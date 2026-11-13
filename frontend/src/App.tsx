import React from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { Footer } from './components/layout/Footer';
import { PublicTopBar } from './components/layout/PublicTopBar';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { JobsPage } from './pages/public/JobsPage';
import { JobDetailPage } from './pages/public/JobDetailPage';
import { PrivateJobDetailPage } from './pages/public/PrivateJobDetailPage';
import { GovSchemesPage } from './pages/public/GovSchemesPage';
import { GovSchemeDetailPage } from './pages/public/GovSchemeDetailPage';
import { CallLettersPage } from './pages/public/CallLettersPage';
import { ResultsPage } from './pages/public/ResultsPage';
import { AdmissionsPage } from './pages/public/AdmissionsPage';
import { AdmissionDetailPage } from './pages/public/AdmissionDetailPage';
import { ScholarshipsPage } from './pages/public/ScholarshipsPage';
import { ScholarshipDetailPage } from './pages/public/ScholarshipDetailPage';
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
import { AdminCallLettersPage } from './pages/admin/AdminCallLettersPage';
import { AdminResultsPage } from './pages/admin/AdminResultsPage';
import { AdminAdmissionsPage } from './pages/admin/AdminAdmissionsPage';
import { AdminScholarshipsPage } from './pages/admin/AdminScholarshipsPage';
import { AdminHomeSlidesPage } from './pages/admin/AdminHomeSlidesPage';
import { AdminShopStatusPage } from './pages/admin/AdminShopStatusPage';
import { AdminGoogleReviewsPage } from './pages/admin/AdminGoogleReviewsPage';
import { AdminSocialPagesPage } from './pages/admin/AdminSocialPagesPage';
import { AdminTeamPage } from './pages/admin/AdminTeamPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { AdminEnquiriesPage } from './pages/admin/AdminEnquiriesPage';

const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicTopBar />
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

              {/* 1. Govt Job */}
              <Route path="/jobs" element={<JobsPage defaultType="all" />} />
              <Route path="/jobs/govt" element={<JobsPage defaultType="govt" />} />
              <Route path="/jobs/govt/:slug" element={<JobDetailPage />} />

              {/* 2. Private Job */}
              <Route path="/jobs/private" element={<JobsPage defaultType="private" />} />
              <Route path="/jobs/private/:slug" element={<PrivateJobDetailPage />} />

              {/* 3. Govt Scheme */}
              <Route path="/government/schemes" element={<GovSchemesPage />} />
              <Route path="/government/schemes/:slug" element={<GovSchemeDetailPage />} />

              {/* 4. Call Letter */}
              <Route path="/call-letters" element={<CallLettersPage />} />

              {/* 5. Result */}
              <Route path="/results" element={<ResultsPage />} />

              {/* 6. Admission */}
              <Route path="/admissions" element={<AdmissionsPage />} />
              <Route path="/admissions/:slug" element={<AdmissionDetailPage />} />

              {/* 7. Scholarship */}
              <Route path="/scholarships" element={<ScholarshipsPage />} />
              <Route path="/scholarships/:slug" element={<ScholarshipDetailPage />} />

              {/* Support Pages */}
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/install" element={<InstallPage />} />
              <Route path="/p/:slug" element={<DynamicPageView />} />
            </Route>

            {/* Admin Authentication */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Admin Dashboard Protected Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/overview" replace />} />
              <Route path="overview" element={<AdminOverviewPage />} />

              {/* 7 Core Categories */}
              <Route path="jobs/new" element={<AdminJobsPage />} />
              <Route path="jobs/:id/edit" element={<AdminJobsPage />} />
              <Route path="jobs" element={<AdminJobsPage />} />
              <Route path="private-jobs/new" element={<AdminPrivateJobsPage />} />
              <Route path="private-jobs/:id/edit" element={<AdminPrivateJobsPage />} />
              <Route path="private-jobs" element={<AdminPrivateJobsPage />} />
              <Route path="government/:tab/new" element={<AdminGovtPage />} />
              <Route path="government/:tab/:id/edit" element={<AdminGovtPage />} />
              <Route path="government" element={<AdminGovtPage />} />
              <Route path="call-letters" element={<AdminCallLettersPage />} />
              <Route path="results" element={<AdminResultsPage />} />
              <Route path="admissions/new" element={<AdminAdmissionsPage />} />
              <Route path="admissions/:id/edit" element={<AdminAdmissionsPage />} />
              <Route path="admissions" element={<AdminAdmissionsPage />} />
              <Route path="scholarships/new" element={<AdminScholarshipsPage />} />
              <Route path="scholarships/:id/edit" element={<AdminScholarshipsPage />} />
              <Route path="scholarships" element={<AdminScholarshipsPage />} />

              {/* Homepage, Branding & Operations */}
              <Route path="home-slides" element={<AdminHomeSlidesPage />} />
              <Route path="shop-status" element={<AdminShopStatusPage />} />
              <Route path="google-reviews" element={<AdminGoogleReviewsPage />} />
              <Route path="social-pages" element={<AdminSocialPagesPage />} />
              <Route path="team" element={<AdminTeamPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
              <Route path="enquiries" element={<AdminEnquiriesPage />} />
            </Route>

            {/* 404 Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
