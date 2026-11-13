import React, { useEffect, useState } from 'react';
import { MailCheck, Calendar, Search, ExternalLink, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';
import { Spinner } from '../../components/common/Spinner';

interface CallLetter {
  id: string;
  title: string;
  publishDate: string;
  linkUrl?: string;
  isActive: boolean;
}

export const CallLettersPage: React.FC = () => {
  const { language } = useLanguage();
  const [callLetters, setCallLetters] = useState<CallLetter[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchCallLetters();
  }, [search]);

  const fetchCallLetters = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/call-letters?search=${encodeURIComponent(search)}&status=active`);
      if (res.data?.success) {
        setCallLetters(res.data.data);
      }
    } catch (err) {
      console.error('[CallLettersPage] Error:', err);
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
            <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider mb-1">
              <MailCheck className="w-4 h-4" />
              <span>{language === 'gu' ? 'કોલ લેટર / એડમિટ કાર્ડ' : 'Call Letters & Admit Cards'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              {language === 'gu' ? 'કોલ લેટર (Offer Letter)' : 'Call Letters (Offer Letters)'}
            </h1>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={language === 'gu' ? 'કોલ લેટર શોધો...' : 'Search call letters...'}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <Spinner fullPage />
      ) : callLetters.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <MailCheck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800 mb-1">
            {language === 'gu' ? 'કોઈ કોલ લેટર મળ્યા નથી' : 'No Call Letters Available'}
          </h3>
          <p className="text-sm text-slate-500">
            {language === 'gu'
              ? 'હાલમાં કોઈ સક્રિય કોલ લેટર ઉપલબ્ધ નથી. કૃપા કરીને થોડા સમય પછી ફરી પ્રયાસ કરો.'
              : 'There are no active call letters or admit cards available at this time.'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
          {callLetters.map((item) => (
            <div
              key={item.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-purple-50/40 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-600 flex-shrink-0" />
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
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs sm:text-sm shadow-sm transition whitespace-nowrap self-start sm:self-auto"
                >
                  <span>{language === 'gu' ? 'ડાઉનલોડ / જુઓ' : 'Download / View'}</span>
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

