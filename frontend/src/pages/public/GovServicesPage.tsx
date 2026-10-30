import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, Search, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { GovernmentService } from '../../types';

export const GovServicesPage: React.FC = () => {
  const { language, t, getField } = useLanguage();
  const [search, setSearch] = useState('');
  const [services, setServices] = useState<GovernmentService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const res = await api.get('/government/services', {
          params: { search: search || undefined, limit: 24 },
        });
        if (res.data.success) {
          setServices(res.data.data.items);
        }
      } catch (err) {
        console.error('Error fetching government services:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 rounded-3xl p-8 text-white shadow-xl">
        <div className="max-w-2xl space-y-2">
          <span className="text-emerald-300 text-xs font-bold uppercase tracking-wider">
            {language === 'gu' ? 'ડિજિટલ ગુજરાત સેવા માર્ગદર્શિકા' : 'Citizen Services Portal'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">{t('nav.govt_services')}</h1>
          <p className="text-emerald-100 text-sm">
            {language === 'gu'
              ? 'પાન કાર્ડ, પાસપોર્ટ, ચૂંટણી કાર્ડ, આવકનો દાખલો, નોન-ક્રીમીલેયર, જાતિના દાખલા અને રેશનકાર્ડ માટેના જરૂરી ડોક્યુમેન્ટ્સ અને અરજી પ્રક્રિયા.'
              : 'Complete eligibility, documents required, application process and official links for PAN, Passport, Ration, and Revenue certificates.'}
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
                ? 'સેવાનું નામ શોધો (દા.ત. પાન કાર્ડ, આવકનો દાખલો, રેશનકાર્ડ)...'
                : 'Search government services (PAN Card, Income certificate, Ration)...'
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
      </div>

      {/* Services Grid */}
      {loading ? (
        <div className="text-center py-12 text-slate-500">{t('common.search')}...</div>
      ) : services.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
          {t('common.no_records')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/government/services/${service.slug}`}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {getField(service, 'title')}
                </h2>
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {getField(service, 'description')}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                <span>{language === 'gu' ? 'જરૂરી ડોક્યુમેન્ટ્સ અને પ્રોસેસ' : 'Documents & Process'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

