import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Building2,
  Landmark,
  MailCheck,
  Award,
  GraduationCap,
  Sparkles,
  Image as ImageIcon,
  Clock,
  Star,
  Share2,
  Users,
  Settings,
  Mail,
  LogOut,
  ExternalLink,
  Shield,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { subscribeToApiActivity } from '../../services/api';

export const AdminLayout: React.FC = () => {
  const { admin, isAuthenticated, isLoading, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [processing, setProcessing] = React.useState(false);

  React.useEffect(() => subscribeToApiActivity(setProcessing), []);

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

  // Exact 7 Service Categories + Homepage Management + Settings
  const navSections = [
    {
      group: 'General',
      items: [
        { label: 'Overview', path: '/admin/overview', icon: LayoutDashboard },
        { label: 'Enquiries Inbox', path: '/admin/enquiries', icon: Mail },
      ],
    },
    {
      group: '7 Service Categories',
      items: [
        { label: '1. Govt Job', path: '/admin/jobs', icon: Briefcase },
        { label: '2. Private Job', path: '/admin/private-jobs', icon: Building2 },
        { label: '3. Govt. Scheme', path: '/admin/government', icon: Landmark },
        { label: '4. Call Later', path: '/admin/call-letters', icon: MailCheck },
        { label: '5. Result', path: '/admin/results', icon: Award },
        { label: '6. Admission', path: '/admin/admissions', icon: GraduationCap },
        { label: '7. Scholarship', path: '/admin/scholarships', icon: Sparkles },
      ],
    },
    {
      group: 'Homepage & Branding',
      items: [
        { label: 'Image Slider', path: '/admin/home-slides', icon: ImageIcon },
        { label: 'Shop Status', path: '/admin/shop-status', icon: Clock },
        { label: 'Google Reviews', path: '/admin/google-reviews', icon: Star },
        { label: 'Social Pages', path: '/admin/social-pages', icon: Share2 },
        { label: 'About Our Team', path: '/admin/team', icon: Users },
        { label: 'Website & Logo', path: '/admin/settings', icon: Settings },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {processing && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-lg">
          <Loader2 className="h-4 w-4 animate-spin text-blue-300" />
          Processing...
        </div>
      )}
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <Link to="/" target="_blank" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-lg group-hover:scale-105 transition-transform">
              SC
            </div>
            <div>
              <span className="font-black text-white text-base tracking-tight block">
                Shani Admin
              </span>
              <span className="text-[11px] text-blue-400 font-semibold flex items-center gap-1">
                Portal Management <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </Link>
        </div>

        <nav className="p-3 space-y-4 flex-1 overflow-y-auto">
          {navSections.map((sec) => (
            <div key={sec.group} className="space-y-1">
              <span className="px-3 text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                {sec.group}
              </span>
              {sec.items.map((item) => {
                const Icon = item.icon;
                const active = location.pathname.startsWith(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                      active
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                        : 'hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User bar & Logout */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-blue-400 shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div className="truncate">
              <span className="text-xs font-bold text-white block truncate">
                {admin?.fullName || 'Administrator'}
              </span>
              <span className="text-[10px] text-slate-400 block truncate">{admin?.email}</span>
            </div>
          </div>
          <button
            onClick={() => logout()}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
