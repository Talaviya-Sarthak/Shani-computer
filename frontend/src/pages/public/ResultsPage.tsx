import React, { useEffect, useState } from 'react';
import { Award, Calendar, Search, ExternalLink, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';
import { Spinner } from '../../components/common/Spinner';

interface ResultItem {
  id: string;
  title: string;
  publishDate: string;
  linkUrl?: string;
  isActive: boolean;
}

export const ResultsPage: React.FC = () => {
  const { language } = useLanguage();
  const [results, setResults] = useState<ResultItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchResults();
  }, [search]);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/results?search=${encodeURIComponent(search)}&status=active`);
      if (res.data?.success) {
        setResults(res.data.data);
      }
    } catch (err) {
      console.error('[ResultsPage] Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
      {/* Top Breadcrumb & Header */}
      <div>
        <Link
          to="/"
          className="inline-flex w-fit items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'gu' ? 'મુખ્ય પૃષ્ઠ પર પાછા જાઓ' : 'Back to Home'}</span>
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider mb-1">
              <Award className="w-4 h-4" />
              <span>{language === 'gu' ? 'પરીક્ષા પરિણામ' : 'Exam Results & Merit Lists'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              {language === 'gu' ? 'પરિણામ (Results)' : 'Exam Results'}
            </h1>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={language === 'gu' ? 'પરિણામ શોધો...' : 'Search results...'}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <Spinner fullPage />
      ) : results.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800 mb-1">
            {language === 'gu' ? 'કોઈ પરિણામ મળ્યા નથી' : 'No Results Found'}
          </h3>
          <p className="text-sm text-slate-500">
            {language === 'gu'
              ? 'હાલમાં કોઈ પરિણામ ઉપલબ્ધ નથી. કૃપા કરીને થોડા સમય પછી ફરી પ્રયાસ કરો.'
              : 'There are no active exam results available at this time.'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
          {results.map((item) => (
            <div
              key={item.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-rose-50/40 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-600 flex-shrink-0" />
                  <h3 className="font-bold text-base sm:text-lg text-slate-900">{item.title}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {language === 'gu' ? 'તારીખ: ' : 'Published: '}
                    {new Date(item.publishDate).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>

              {item.linkUrl ? (
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-sm transition whitespace-nowrap self-start sm:self-auto"
                >
                  <span>{language === 'gu' ? 'પરિણામ જુઓ' : 'Check Result'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-xs text-slate-400 italic">
                  {language === 'gu' ? 'લિંક ઉપલબ્ધ નથી' : 'No link'}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

