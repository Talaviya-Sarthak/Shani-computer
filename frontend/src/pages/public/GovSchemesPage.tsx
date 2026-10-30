import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, Search, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { GovernmentScheme } from '../../types';

export const GovSchemesPage: React.FC = () => {
  const { language, t, getField } = useLanguage();
  const [search, setSearch] = useState('');
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setLoading(true);
        const res = await api.get('/government/schemes', {
          params: { search: search || undefined, limit: 30 },
        });
        if (res.data.success) {
          setSchemes(res.data.data.items);
        }
      } catch (err) {
        console.error('Error fetching schemes:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-900 to-emerald-950 rounded-3xl p-8 text-white shadow-xl">
        <div className="max-w-2xl space-y-2">
          <span className="text-teal-300 text-xs font-bold uppercase tracking-wider">
            {language === 'gu' ? 'ગુજરાત સરકાર કલ્યાણકારી યોજનાઓ' : 'Gujarat Government Welfare Schemes'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">{t('nav.govt_schemes')}</h1>
          <p className="text-teal-100 text-sm">
            {language === 'gu'
              ? 'મુખ્યમંત્રી યુવા સ્વાવલંબન યોજના (MYSY), ડિજિટલ ગુજરાત શિષ્યવૃત્તિ, સમરસ હોસ્ટેલ, મહિલા અને ખેડૂત કલ્યાણ યોજનાઓ.'
              : 'Detailed criteria, financial assistance amounts, and direct application links for state welfare schemes.'}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={
              language === 'gu'
                ? 'યોજનાનું નામ શોધો (MYSY, સમરસ હોસ્ટેલ, શિષ્યવૃત્તિ)...'
                : 'Search welfare schemes (MYSY, Samras Hostel, Scholarship)...'
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-12 text-slate-500">{t('common.search')}...</div>
      ) : schemes.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
          {t('common.no_records')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemes.map((scheme) => (
            <Link
              key={scheme.id}
              to={`/government/schemes/${scheme.slug}`}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {getField(scheme, 'title')}
                </h2>
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {getField(scheme, 'description')}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-teal-700">
                <span>{language === 'gu' ? 'પાત્રતા અને લાભો જુઓ' : 'Eligibility & Benefits'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

