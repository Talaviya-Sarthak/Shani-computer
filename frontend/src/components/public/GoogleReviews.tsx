import React, { useEffect, useState } from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';

interface GoogleReviewConfig {
  businessNameEn: string;
  businessNameGu: string;
  reviewUrl: string;
  mapsUrl: string;
  headingEn: string;
  headingGu: string;
  promoMessageEn: string;
  promoMessageGu: string;
  isEnabled: boolean;
}

export const GoogleReviews: React.FC = () => {
  const { language } = useLanguage();
  const [config, setConfig] = useState<GoogleReviewConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await api.get('/website/google-reviews');
        if (res.data.success) setConfig(res.data.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchConfig();
  }, []);

  if (loading) return null;
  if (!config?.isEnabled) return null;

  const businessName = language === 'gu' ? config.businessNameGu : config.businessNameEn;
  const heading = language === 'gu' ? config.headingGu : config.headingEn;
  const promoMessage = language === 'gu' ? config.promoMessageGu : config.promoMessageEn;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
          <Star className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">{heading || 'Customer Reviews'}</h3>
          <p className="text-sm text-slate-500">{businessName}</p>
        </div>
      </div>

      {promoMessage && <p className="text-sm text-slate-600 mb-4">{promoMessage}</p>}

      <div className="flex flex-wrap gap-3">
        <a href={config.reviewUrl || '#'} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors">
          <Star className="w-4 h-4" />
          <span>Write Review</span>
        </a>
        <a href={config.mapsUrl || config.reviewUrl || '#'} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 px-4 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-bold rounded-lg transition-colors">
          <ExternalLink className="w-4 h-4" />
          <span>View on Google</span>
        </a>
      </div>
    </div>
  );
};