import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Globe,
  Phone,
  MessageCircle,
  Briefcase,
  Landmark,
  GraduationCap,
  Monitor,
  Newspaper,
  TrendingUp,
  Building,
  UserCheck,
  Search,
  Download,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [banner, setBanner] = useState<{ active: boolean; textEn: string; textGu: string; link: string; bgColor: string } | null>(null);

  useEffect(() => {
    api.get('/settings/announcement_banner')
      .then((res) => { if (res.data.success && res.data.data?.active) setBanner(res.data.data); })
      .catch(() => {});
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const bannerBg: Record<string, string> = {
    blue: 'bg-blue-600', amber: 'bg-amber-500', emerald: 'bg-emerald-600', rose: 'bg-rose-600',
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-100">
      {/* Announcement Banner */}
      {banner?.active && (
        <div className={`${bannerBg[banner.bgColor] ?? 'bg-blue-600'} text-white text-xs font-semibold text-center py-2 px-4`}>
          {banner.link ? (
            <Link to={banner.link} className="hover:underline">
              {language === 'gu' ? banner.textGu || banner.textEn : banner.textEn}
            </Link>
          ) : (
            <span>{language === 'gu' ? banner.textGu || banner.textEn : banner.textEn}</span>
          )}
        </div>
      )}
      {/* Top Banner Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-amber-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block mr-1.5 animate-pulse"></span>
              {language === 'gu'
                ? 'ગુજરાતનું #૧ ડિજિટલ માહિતી અને કમ્પ્યુટર સેવા પોર્ટલ'
                : "Gujarat's #1 Digital Information & Computer Services Hub"}
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="https://wa.me/9537694791?text=Hello%20Shani%20Computer"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp: +91 95376 94791</span>
            </a>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-white px-2.5 py-1 rounded transition-colors border border-slate-700"
              title="Switch Language / ભાષા બદલો"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-semibold">{language === 'gu' ? 'English' : 'ગુજરાતી'}</span>
            </button>

            {isAuthenticated ? (
              <Link
                to="/admin/overview"
                className="flex items-center space-x-1 text-blue-400 hover:text-blue-300 font-medium"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>{t('nav.admin')}</span>
              </Link>
            ) : (
              <Link
                to="/admin/login"
                className="text-slate-400 hover:text-white transition-colors"
              >
                {language === 'gu' ? 'એડમિન લૉગિન' : 'Admin Login'}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Branding Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3 group" onClick={closeMenu}>
          <div className="w-12 h-12 bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Monitor className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-black text-slate-900 tracking-tight font-sans">
                {language === 'gu' ? 'શનિ કમ્પ્યુટર' : 'SHANI COMPUTER'}
              </span>
              <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full font-bold">
                GUJARAT
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {language === 'gu'
                ? 'ડિજિટલ માહિતી, શિક્ષણ અને આઈટી સર્વિસીસ પોર્ટલ'
                : 'Digital Information, Education & IT Services Portal'}
            </p>
          </div>
        </Link>

        {/* Global Search shortcut button & Mobile Hamburger */}
        <div className="flex items-center space-x-3">
          <Link
            to="/search"
            className="hidden md:flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-600 px-3.5 py-2 rounded-lg text-sm transition-colors border border-slate-200"
          >
            <Search className="w-4 h-4 text-slate-400" />
            <span>{t('common.search')}</span>
          </Link>
          <Link
            to="/install"
            className="hidden items-center space-x-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100 lg:flex"
          >
            <Download className="h-4 w-4" />
            <span>{language === 'gu' ? 'એપ ઇન્સ્ટોલ' : 'Install App'}</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Main Navigation Bar */}
      <nav className="hidden md:block bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ul className="flex items-center space-x-1 text-sm font-semibold text-slate-700">
            {/* Home */}
            <li>
              <Link
                to="/"
                className={`block py-3 px-3 hover:text-blue-600 rounded transition-colors ${location.pathname === '/' ? 'text-blue-600 font-bold border-b-2 border-blue-600' : ''
                  }`}
              >
                {t('nav.home')}
              </Link>
            </li>

            {/* Jobs & Career Dropdown */}
            <li className="relative group">
              <button
                className="flex items-center space-x-1 py-3 px-3 hover:text-blue-600 focus:outline-none"
                onClick={() => toggleDropdown('jobs')}
              >
                <Briefcase className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                <span>{t('nav.jobs')}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-60 bg-white rounded-xl shadow-xl border border-slate-100 py-2 hidden group-hover:block transition-all duration-150 z-50">
                <Link
                  to="/jobs/govt"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.govt_jobs')}
                </Link>
                <Link
                  to="/jobs/private"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.private_jobs')}
                </Link>
                <Link
                  to="/jobs/updates"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.career_updates')}
                </Link>
              </div>
            </li>

            {/* Government Services Dropdown */}
            <li className="relative group">
              <button
                className="flex items-center space-x-1 py-3 px-3 hover:text-blue-600 focus:outline-none"
                onClick={() => toggleDropdown('gov')}
              >
                <Landmark className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                <span>{t('nav.services')}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-60 bg-white rounded-xl shadow-xl border border-slate-100 py-2 hidden group-hover:block transition-all duration-150 z-50">
                <Link
                  to="/government/services"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.govt_services')}
                </Link>
                <Link
                  to="/government/schemes"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.govt_schemes')}
                </Link>
              </div>
            </li>

            {/* Education Dropdown */}
            <li className="relative group">
              <button
                className="flex items-center space-x-1 py-3 px-3 hover:text-blue-600 focus:outline-none"
                onClick={() => toggleDropdown('education')}
              >
                <GraduationCap className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                <span>{t('nav.education')}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 hidden group-hover:block transition-all duration-150 z-50">
                <Link
                  to="/education/ccc"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.ccc_resources')}
                </Link>
                <Link
                  to="/education/tutorials"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.computer_learning')}
                </Link>
                <Link
                  to="/education/universities"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.universities')}
                </Link>
                <Link
                  to="/education/newspapers"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.newspapers')}
                </Link>
              </div>
            </li>

            {/* Shani Computer Business Services */}
            <li className="relative group">
              <button
                className="flex items-center space-x-1 py-3 px-3 hover:text-blue-600 focus:outline-none"
                onClick={() => toggleDropdown('business')}
              >
                <Monitor className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                <span>{t('nav.business')}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 hidden group-hover:block transition-all duration-150 z-50">
                <Link
                  to="/business/services"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.repair_services')}
                </Link>
                <Link
                  to="/business/products"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.products')}
                </Link>
              </div>
            </li>

            {/* Information & News */}
            <li>
              <Link
                to="/articles"
                className={`block py-3 px-3 hover:text-blue-600 rounded transition-colors ${location.pathname.startsWith('/articles') ? 'text-blue-600 font-bold border-b-2 border-blue-600' : ''
                  }`}
              >
                {t('nav.information')}
              </Link>
            </li>

            {/* IPO & Property Dropdown */}
            <li className="relative group">
              <button
                className="flex items-center space-x-1 py-3 px-3 hover:text-blue-600 focus:outline-none"
                onClick={() => toggleDropdown('ipo_property')}
              >
                <TrendingUp className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                <span>{t('nav.ipo_property')}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-60 bg-white rounded-xl shadow-xl border border-slate-100 py-2 hidden group-hover:block transition-all duration-150 z-50">
                <Link
                  to="/ipo"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.ipo')}
                </Link>
                <Link
                  to="/property"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {t('nav.property')}
                </Link>
              </div>
            </li>

            {/* About Us */}
            <li>
              <Link
                to="/about"
                className={`block py-3 px-3 hover:text-blue-600 rounded transition-colors ${location.pathname === '/about' ? 'text-blue-600 font-bold border-b-2 border-blue-600' : ''
                  }`}
              >
                {t('nav.about')}
              </Link>
            </li>

            {/* Contact Us */}
            <li>
              <Link
                to="/contact"
                className={`block py-3 px-3 hover:text-blue-600 rounded transition-colors ${location.pathname === '/contact' ? 'text-blue-600 font-bold border-b-2 border-blue-600' : ''
                  }`}
              >
                {t('nav.contact')}
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto">
          <Link
            to="/search"
            onClick={closeMenu}
            className="flex items-center space-x-2 bg-slate-100 px-3 py-2.5 rounded-lg text-slate-700 font-medium"
          >
            <Search className="w-4 h-4 text-slate-500" />
            <span>{t('common.search')}</span>
          </Link>

          <Link
            to="/"
            onClick={closeMenu}
            className="block py-2 text-slate-800 font-semibold border-b border-slate-100"
          >
            {t('nav.home')}
          </Link>

          {/* Jobs */}
          <div className="border-b border-slate-100 py-2">
            <div className="font-semibold text-slate-900 mb-1 flex items-center space-x-2">
              <Briefcase className="w-4 h-4 text-blue-600" />
              <span>{t('nav.jobs')}</span>
            </div>
            <div className="pl-6 space-y-1.5 text-sm text-slate-600">
              <Link to="/jobs/govt" onClick={closeMenu} className="block py-1">
                {t('nav.govt_jobs')}
              </Link>
              <Link to="/jobs/private" onClick={closeMenu} className="block py-1">
                {t('nav.private_jobs')}
              </Link>
              <Link to="/jobs/updates" onClick={closeMenu} className="block py-1">
                {t('nav.career_updates')}
              </Link>
            </div>
          </div>

          {/* Government Services */}
          <div className="border-b border-slate-100 py-2">
            <div className="font-semibold text-slate-900 mb-1 flex items-center space-x-2">
              <Landmark className="w-4 h-4 text-blue-600" />
              <span>{t('nav.services')}</span>
            </div>
            <div className="pl-6 space-y-1.5 text-sm text-slate-600">
              <Link to="/government/services" onClick={closeMenu} className="block py-1">
                {t('nav.govt_services')}
              </Link>
              <Link to="/government/schemes" onClick={closeMenu} className="block py-1">
                {t('nav.govt_schemes')}
              </Link>
            </div>
          </div>

          {/* Education */}
          <div className="border-b border-slate-100 py-2">
            <div className="font-semibold text-slate-900 mb-1 flex items-center space-x-2">
              <GraduationCap className="w-4 h-4 text-blue-600" />
              <span>{t('nav.education')}</span>
            </div>
            <div className="pl-6 space-y-1.5 text-sm text-slate-600">
              <Link to="/education/ccc" onClick={closeMenu} className="block py-1">
                {t('nav.ccc_resources')}
              </Link>
              <Link to="/education/tutorials" onClick={closeMenu} className="block py-1">
                {t('nav.computer_learning')}
              </Link>
              <Link to="/education/universities" onClick={closeMenu} className="block py-1">
                {t('nav.universities')}
              </Link>
              <Link to="/education/newspapers" onClick={closeMenu} className="block py-1">
                {t('nav.newspapers')}
              </Link>
            </div>
          </div>

          {/* Shani Computer Services */}
          <div className="border-b border-slate-100 py-2">
            <div className="font-semibold text-slate-900 mb-1 flex items-center space-x-2">
              <Monitor className="w-4 h-4 text-blue-600" />
              <span>{t('nav.business')}</span>
            </div>
            <div className="pl-6 space-y-1.5 text-sm text-slate-600">
              <Link to="/business/services" onClick={closeMenu} className="block py-1">
                {t('nav.repair_services')}
              </Link>
              <Link to="/business/products" onClick={closeMenu} className="block py-1">
                {t('nav.products')}
              </Link>
            </div>
          </div>

          {/* IPO & Property */}
          <div className="border-b border-slate-100 py-2">
            <div className="font-semibold text-slate-900 mb-1 flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>{t('nav.ipo_property')}</span>
            </div>
            <div className="pl-6 space-y-1.5 text-sm text-slate-600">
              <Link to="/ipo" onClick={closeMenu} className="block py-1">
                {t('nav.ipo')}
              </Link>
              <Link to="/property" onClick={closeMenu} className="block py-1">
                {t('nav.property')}
              </Link>
            </div>
          </div>

          <Link
            to="/articles"
            onClick={closeMenu}
            className="block py-2 text-slate-800 font-semibold border-b border-slate-100"
          >
            {t('nav.information')}
          </Link>

          <Link
            to="/about"
            onClick={closeMenu}
            className="block py-2 text-slate-800 font-semibold border-b border-slate-100"
          >
            {t('nav.about')}
          </Link>

          <Link
            to="/contact"
            onClick={closeMenu}
            className="block py-2 text-slate-800 font-semibold"
          >
            {t('nav.contact')}
          </Link>
        </div>
      )}
    </header>
  );
};
