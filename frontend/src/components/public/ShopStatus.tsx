import React, { useEffect, useState } from 'react';
import { Clock, Calendar } from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';

interface ShopStatusData {
  status: string;
  messageEn: string;
  messageGu: string;
  nextOpenEn?: string;
  nextOpenGu?: string;
  announcementEn?: string;
  announcementGu?: string;
  todayHours?: { openTime?: string; closeTime?: string; breakStart?: string; breakEnd?: string };
  isManualOverride: boolean;
}

export const ShopStatus: React.FC = () => {
  const { language } = useLanguage();
  const [status, setStatus] = useState<ShopStatusData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await api.get('/website/shop-status');
        if (res.data.success) setStatus(res.data.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchStatus();
    const interval = setInterval(fetchStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return null;

  const getStatusColor = (s: string) => {
    switch (s) {
      case 'OPEN': return 'bg-green-500';
      case 'CLOSED': return 'bg-red-500';
      case 'TEMPORARILY_CLOSED': return 'bg-orange-500';
      case 'HOLIDAY': return 'bg-blue-500';
      default: return 'bg-slate-500';
    }
  };

  const getStatusText = () => {
    if (!status) return '';
    return language === 'gu' ? status.messageGu : status.messageEn;
  };

  const getNextOpen = () => {
    if (!status) return '';
    return language === 'gu' ? status.nextOpenGu : status.nextOpenEn;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${getStatusColor(status?.status || 'OPEN')} animate-pulse`} />
          <span className="font-bold text-slate-900">Shani Computer</span>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getStatusColor(status?.status || 'OPEN')}`}>
          {status?.status}
        </span>
      </div>

      <div className="text-center py-4">
        <p className="text-2xl font-black text-slate-900">{getStatusText()}</p>
        {status?.nextOpenEn && status?.status !== 'OPEN' && (
          <p className="text-sm text-slate-500 mt-1">{getNextOpen()}</p>
        )}
      </div>

      {status?.todayHours && (
        <div className="border-t border-slate-100 pt-4 mt-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2 text-slate-600">
              <Clock className="w-4 h-4" />
              <span>Today&apos;s Hours</span>
            </div>
            <span className="font-medium text-slate-900">
              {status.todayHours.openTime || '--'} - {status.todayHours.closeTime || '--'}
            </span>
          </div>
          {status.todayHours.breakStart && (
            <div className="flex items-center justify-between text-sm mt-2">
              <div className="flex items-center space-x-2 text-slate-600">
                <Calendar className="w-4 h-4" />
                <span>Break</span>
              </div>
              <span className="font-medium text-slate-900">
                {status.todayHours.breakStart} - {status.todayHours.breakEnd}
              </span>
            </div>
          )}
        </div>
      )}

      {status?.announcementEn && (
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
          <p className="text-sm text-amber-800">{language === 'gu' ? status.announcementGu : status.announcementEn}</p>
        </div>
      )}
    </div>
  );
};