import React, { useEffect, useState } from 'react';
import { GraduationCap, Calendar, Search, ArrowRight, ArrowLeft, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';
import { Spinner } from '../../components/common/Spinner';

interface AdmissionItem {
  id: string;
  title: string;
  slug: string;
  instituteName?: string;
  courses?: string;
  description: string;
  applyUrl?: string;
  startDate?: string;
  endDate?: string;
  imageUrl?: string;
  publicationDate?: string;
  isFeatured: boolean;
  isActive: boolean;
}

export const AdmissionsPage: React.FC = () => {
  const { language } = useLanguage();
  const [admissions, setAdmissions] = useState<AdmissionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchAdmissions();
  }, [search]);

  const fetchAdmissions = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/admissions?search=${encodeURIComponent(search)}&status=active`);
      if (res.data?.success) {
        setAdmissions(res.data.data);
      }
    } catch (err) {
      console.error('[AdmissionsPage] Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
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
            <div className="flex items-center gap-2 text-cyan-600 font-bold text-xs uppercase tracking-wider mb-1">
              <GraduationCap className="w-4 h-4" />
              <span>{language === 'gu' ? 'શિક્ષણ પ્રવેશ' : 'College & University Admissions'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              {language === 'gu' ? 'પ્રવેશ (Admissions)' : 'Admissions'}
            </h1>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={language === 'gu' ? 'કોર્સ અથવા સંસ્થા શોધો...' : 'Search admissions...'}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        </div>
      </div>

      {/* Content Grid */}
      {loading ? (
        <Spinner fullPage />
      ) : admissions.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <GraduationCap className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800 mb-1">
            {language === 'gu' ? 'કોઈ એડમિશન અપડેટ નથી' : 'No Admissions Found'}
          </h3>
          <p className="text-sm text-slate-500">
            {language === 'gu'
              ? 'હાલમાં કોઈ પ્રવેશ પ્રક્રિયા સક્રિય નથી. કૃપા કરીને થોડા સમય પછી તપાસ કરો.'
              : 'There are no active admission notices at this time.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {admissions.map((item) => (
            <Link
              key={item.id}
              to={`/admissions/${item.slug}`}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                {item.imageUrl && (
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-cyan-600 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500">{item.publicationDate ? new Date(item.publicationDate).toLocaleDateString('en-GB') : ''}</p>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-cyan-600 mt-2">
                <span>{language === 'gu' ? 'વિગતો જુઓ' : 'View Details'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
