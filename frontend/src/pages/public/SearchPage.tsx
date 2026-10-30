import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Briefcase,
  Landmark,
  GraduationCap,
  Monitor,
  FileText,
  Building,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';

export const SearchPage: React.FC = () => {
  const { language, t, getField } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(query);

  const [results, setResults] = useState<{
    govtJobs: any[];
    privateJobs: any[];
    schemes: any[];
    services: any[];
    resources: any[];
    products: any[];
    articles: any[];
    properties: any[];
  }>({
    govtJobs: [],
    privateJobs: [],
    schemes: [],
    services: [],
    resources: [],
    products: [],
    articles: [],
    properties: [],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query || query.trim().length < 2) return;

    const performSearch = async () => {
      try {
        setLoading(true);
        const res = await api.get('/search', { params: { q: query } });
        if (res.data.success) {
          setResults(res.data.data);
        }
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ q: searchTerm.trim() });
    }
  };

  const totalResults =
    results.govtJobs.length +
    results.privateJobs.length +
    results.schemes.length +
    results.services.length +
    results.resources.length +
    results.products.length +
    results.articles.length +
    results.properties.length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Search Input Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h1 className="text-2xl font-black text-slate-900">
          {language === 'gu' ? 'સમગ્ર પોર્ટલ પર સર્ચ કરો' : 'Search Entire Portal'}
        </h1>
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t('common.search_placeholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-2xl transition-colors shrink-0"
          >
            {t('common.search')}
          </button>
        </form>
      </div>

      {loading && (
        <div className="text-center py-12 text-slate-500">{t('common.search')}...</div>
      )}

      {!loading && query && (
        <div className="space-y-8">
          <p className="text-sm font-semibold text-slate-600">
            {language === 'gu'
              ? `"${query}" માટે ${totalResults} પરિણામો મળ્યા:`
              : `Found ${totalResults} results for "${query}":`}
          </p>

          {totalResults === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-500">
              {t('common.no_records')}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Govt Jobs */}
              {results.govtJobs.length > 0 && (
                <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3">
                  <h3 className="font-bold text-slate-900 text-base flex items-center space-x-2">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                    <span>{t('nav.govt_jobs')} ({results.govtJobs.length})</span>
                  </h3>
                  <div className="divide-y divide-slate-100">
                    {results.govtJobs.map((j) => (
                      <Link
                        key={j.id}
                        to={`/jobs/govt/${j.slug}`}
                        className="py-3 flex justify-between items-center hover:text-blue-600 transition-colors"
                      >
                        <span className="font-semibold text-sm">{getField(j, 'title')}</span>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Schemes */}
              {results.schemes.length > 0 && (
                <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3">
                  <h3 className="font-bold text-slate-900 text-base flex items-center space-x-2">
                    <Landmark className="w-5 h-5 text-emerald-600" />
                    <span>{t('nav.govt_schemes')} ({results.schemes.length})</span>
                  </h3>
                  <div className="divide-y divide-slate-100">
                    {results.schemes.map((s) => (
                      <Link
                        key={s.id}
                        to={`/government/schemes/${s.slug}`}
                        className="py-3 flex justify-between items-center hover:text-emerald-700 transition-colors"
                      >
                        <span className="font-semibold text-sm">{getField(s, 'title')}</span>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Educational Resources */}
              {results.resources.length > 0 && (
                <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3">
                  <h3 className="font-bold text-slate-900 text-base flex items-center space-x-2">
                    <GraduationCap className="w-5 h-5 text-amber-600" />
                    <span>{t('nav.education')} ({results.resources.length})</span>
                  </h3>
                  <div className="divide-y divide-slate-100">
                    {results.resources.map((r) => (
                      <Link
                        key={r.id}
                        to="/education/ccc"
                        className="py-3 flex justify-between items-center hover:text-amber-700 transition-colors"
                      >
                        <span className="font-semibold text-sm">{getField(r, 'title')}</span>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Products */}
              {results.products.length > 0 && (
                <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3">
                  <h3 className="font-bold text-slate-900 text-base flex items-center space-x-2">
                    <Monitor className="w-5 h-5 text-purple-600" />
                    <span>{t('nav.products')} ({results.products.length})</span>
                  </h3>
                  <div className="divide-y divide-slate-100">
                    {results.products.map((p) => (
                      <Link
                        key={p.id}
                        to="/business/products"
                        className="py-3 flex justify-between items-center hover:text-purple-700 transition-colors"
                      >
                        <span className="font-semibold text-sm">{getField(p, 'name')}</span>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Properties */}
              {results.properties.length > 0 && (
                <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3">
                  <h3 className="font-bold text-slate-900 text-base flex items-center space-x-2">
                    <Building className="w-5 h-5 text-cyan-600" />
                    <span>{t('nav.property')} ({results.properties.length})</span>
                  </h3>
                  <div className="divide-y divide-slate-100">
                    {results.properties.map((prop) => (
                      <Link
                        key={prop.id}
                        to="/property"
                        className="py-3 flex justify-between items-center hover:text-cyan-700 transition-colors"
                      >
                        <span className="font-semibold text-sm">{getField(prop, 'title')} ({prop.city})</span>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

