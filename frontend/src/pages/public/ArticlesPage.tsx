import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Eye, Calendar, User, ArrowRight, Search } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { Article } from '../../types';

export const ArticlesPage: React.FC = () => {
  const { language, t, getField } = useLanguage();
  const [search, setSearch] = useState('');
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const res = await api.get('/articles', {
          params: { search: search || undefined, limit: 15 },
        });
        if (res.data.success) {
          setArticles(res.data.data.items);
        }
      } catch (err) {
        console.error('Error fetching articles:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 to-purple-950 rounded-3xl p-8 text-white shadow-xl">
        <div className="max-w-2xl space-y-2">
          <span className="text-indigo-300 text-xs font-bold uppercase tracking-wider">
            {language === 'gu' ? 'માહિતી અને પ્રેરણા' : 'Knowledge & Inspire Stories'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">{t('nav.information')}</h1>
          <p className="text-indigo-100 text-sm">
            {language === 'gu'
              ? 'ગુજરાતના સફળ યુવાનોની પ્રેરણાદાયી વાર્તાઓ, કમ્પ્યુટર ટિપ્સ અને શૈક્ષણિક માર્ગદર્શન લેખો.'
              : 'Inspiring success stories, digital technology tips, and career guidance.'}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={language === 'gu' ? 'વાર્તા અથવા લેખ શોધો...' : 'Search stories and guides...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-12 text-slate-500">{t('common.search')}...</div>
      ) : articles.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
          {t('common.no_records')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((art) => (
            <Link
              key={art.id}
              to={`/articles/${art.slug}`}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center space-x-1">
                    <User className="w-3.5 h-3.5" />
                    <span>{art.authorName}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{art.viewCount}</span>
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                  {getField(art, 'title')}
                </h2>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {getField(art, 'summary')}
                </p>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between text-xs font-bold text-indigo-600">
                <span>{t('common.read_more')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

