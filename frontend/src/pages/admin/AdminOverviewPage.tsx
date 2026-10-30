import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Landmark,
  GraduationCap,
  Monitor,
  FileText,
  TrendingUp,
  Building,
  Mail,
  AlertTriangle,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { api } from '../../services/api';

export const AdminOverviewPage: React.FC = () => {
  const [metrics, setMetrics] = useState<any>(null);
  const [recentLogs, setRecentLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        setLoading(true);
        const res = await api.get('/dashboard/overview');
        if (res.data.success) {
          setMetrics(res.data.data.metrics);
          setRecentLogs(res.data.data.recentLogs);
        }
      } catch (err) {
        console.error('Failed to load dashboard overview:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, []);

  if (loading) {
    return <div className="text-center py-12 text-slate-500">Loading dashboard metrics...</div>;
  }

  const statCards = [
    {
      title: 'Government Jobs',
      count: metrics?.totalGovtJobs || 0,
      link: '/admin/jobs',
      icon: Briefcase,
      color: 'bg-blue-600',
    },
    {
      title: 'Private Jobs',
      count: metrics?.totalPrivateJobs || 0,
      link: '/admin/jobs',
      icon: Briefcase,
      color: 'bg-indigo-600',
    },
    {
      title: 'Govt Schemes',
      count: metrics?.totalSchemes || 0,
      link: '/admin/government',
      icon: Landmark,
      color: 'bg-emerald-600',
    },
    {
      title: 'Citizen Services',
      count: metrics?.totalServices || 0,
      link: '/admin/government',
      icon: Landmark,
      color: 'bg-teal-600',
    },
    {
      title: 'Educational Resources',
      count: metrics?.totalEduResources || 0,
      link: '/admin/education',
      icon: GraduationCap,
      color: 'bg-amber-600',
    },
    {
      title: 'Catalogue Products',
      count: metrics?.totalProducts || 0,
      link: '/admin/business',
      icon: Monitor,
      color: 'bg-purple-600',
    },
    {
      title: 'Inspire Articles',
      count: metrics?.totalArticles || 0,
      link: '/admin/articles',
      icon: FileText,
      color: 'bg-rose-600',
    },
    {
      title: 'IPO Records',
      count: metrics?.totalIpos || 0,
      link: '/admin/ipo',
      icon: TrendingUp,
      color: 'bg-blue-700',
    },
    {
      title: 'Properties Total',
      count: metrics?.totalProperties || 0,
      link: '/admin/property',
      icon: Building,
      color: 'bg-cyan-600',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Alert Banner for Pending Action Items */}
      {((metrics?.pendingProperties || 0) > 0 || (metrics?.pendingEnquiries || 0) > 0) && (
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-amber-900 text-base">Action Required</h3>
              <p className="text-xs text-amber-700">
                You have <strong>{metrics?.pendingProperties || 0}</strong> visitor property submissions
                and <strong>{metrics?.pendingEnquiries || 0}</strong> unanswered customer enquiries.
              </p>
            </div>
          </div>

          <div className="flex space-x-3">
            {(metrics?.pendingProperties || 0) > 0 && (
              <Link
                to="/admin/property"
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors"
              >
                Review Properties
              </Link>
            )}
            {(metrics?.pendingEnquiries || 0) > 0 && (
              <Link
                to="/admin/enquiries"
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors"
              >
                View Enquiries
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Grid of Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Link
              key={idx}
              to={card.link}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
            >
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  {card.title}
                </span>
                <span className="text-3xl font-black text-slate-900">{card.count}</span>
              </div>
              <div
                className={`w-12 h-12 rounded-2xl ${card.color} text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-md`}
              >
                <Icon className="w-6 h-6" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity Log */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-black text-slate-900 flex items-center space-x-2">
          <Clock className="w-5 h-5 text-slate-500" />
          <span>Recent Administrative Activities</span>
        </h3>

        {recentLogs.length === 0 ? (
          <p className="text-xs text-slate-400 py-4">No recent administrator activity logged yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentLogs.map((log) => (
              <div key={log.id} className="py-3 flex flex-wrap justify-between items-center gap-2 text-xs">
                <div>
                  <span className="font-bold text-slate-800">[{log.action}]</span>{' '}
                  <span className="text-slate-600 font-medium">{log.details || log.entityType}</span>
                </div>
                <div className="text-slate-400 text-[11px]">
                  {new Date(log.createdAt).toLocaleString('en-GB')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

