import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { DynamicPage } from '../../types';

export const DynamicPageView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, getField } = useLanguage();

  const [page, setPage] = useState<DynamicPage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/pages/${slug}`);
        if (res.data.success) {
          setPage(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching page:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [slug]);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-4 py-16 text-center text-slate-500">{t('common.search')}...</div>;
  }

  if (!page) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">{t('common.no_records')}</h2>
        <Link to="/" className="text-blue-600 font-bold inline-flex items-center space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link
        to="/"
        className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t('nav.home')}</span>
      </Link>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-md space-y-6">
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          {getField(page, 'title')}
        </h1>

        <div className="pt-4 border-t border-slate-100 text-slate-800 text-sm sm:text-base leading-relaxed whitespace-pre-line">
          {getField(page, 'content')}
        </div>
      </div>
    </div>
  );
};

