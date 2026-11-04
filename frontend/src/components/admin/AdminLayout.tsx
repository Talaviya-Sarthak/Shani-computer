import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Landmark,
  GraduationCap,
  Monitor,
  FileText,
  TrendingUp,
  Building,
  Mail,
  Tags,
  FileCode,
  Image,
  LogOut,
  ExternalLink,
  Shield,
  Settings,
  Clock,
  Star,
  Users,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const AdminLayout: React.FC = () => {
  const { admin, isAuthenticated, isLoading, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isLoading, isAuthenticated, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        Verifying administrator session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const navItems = [
    { label: 'Overview', path: '/admin/overview', icon: LayoutDashboard },
    { label: 'Government Jobs', path: '/admin/jobs', icon: Briefcase },
    { label: 'Private Jobs', path: '/admin/private-jobs', icon: Briefcase },
    { label: 'Services & Schemes', path: '/admin/government', icon: Landmark },
    { label: 'Education Resources', path: '/admin/education', icon: GraduationCap },
    { label: 'Computer Business', path: '/admin/business', icon: Monitor },
    { label: 'Articles & Stories', path: '/admin/articles', icon: FileText },
    { label: 'IPO Information', path: '/admin/ipo', icon: TrendingUp },
    { label: 'Property Listings', path: '/admin/property', icon: Building },
    { label: 'Enquiries Inbox', path: '/admin/enquiries', icon: Mail },
    { label: 'Dynamic Categories', path: '/admin/categories', icon: Tags },
    { label: 'Dynamic Pages', path: '/admin/pages', icon: FileCode },
    { label: 'Media Library', path: '/admin/media', icon: Image },
    { label: 'Shop Status', path: '/admin/shop-status', icon: Clock },
    { label: 'Google Reviews', path: '/admin/google-reviews', icon: Star },
    { label: 'Social Pages', path: '/admin/social-pages', icon: ExternalLink },
    { label: 'Team Members', path: '/admin/team', icon: Users },
    { label: 'Scholarships', path: '/admin/scholarships', icon: GraduationCap },
    { label: 'Homepage Slides', path: '/admin/home-slides', icon: Image },
    { label: 'Website Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
              <Monitor className="w-6 h-6" />
            </div>
            <div>
              <span className="font-black text-white text-base tracking-tight block">
                Shani Admin
              </span>
              <span className="text-[11px] text-blue-400 font-semibold">Central CMS</span>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  active
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* View public site & Logout */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white px-3.5 py-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Public Site</span>
          </Link>

          <button
            onClick={logout}
            className="w-full flex items-center space-x-2 text-xs font-semibold text-rose-400 hover:text-rose-300 px-3.5 py-2 rounded-lg hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-30 shadow-xs">
          <div>
            <h2 className="text-lg font-black text-slate-900 capitalize">
              {location.pathname.split('/')[2] || 'Dashboard'}
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <span className="text-xs font-bold text-slate-900 block">{admin?.fullName}</span>
              <span className="text-[11px] text-slate-500 block">{admin?.email}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
              {admin?.fullName?.charAt(0) || 'A'}
            </div>
          </div>
        </header>

        {/* Page Content Viewport */}
        <div className="p-6 md:p-8 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
