import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Landmark,
  FileCheck,
  CreditCard,
  ExternalLink,
  HelpCircle,
  ArrowLeft,
  ShieldAlert,
  Share2,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { GovernmentService } from '../../types';
import { FallbackNotice } from '../../components/common/FallbackNotice';

export const GovServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, getField } = useLanguage();

  const [service, setService] = useState<GovernmentService | null>(null);
  const [relatedServices, setRelatedServices] = useState<GovernmentService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/government/services/${slug}`);
        if (res.data.success) {
          setService(res.data.data.service);
          setRelatedServices(res.data.data.relatedServices || []);
        }
      } catch (err) {
        console.error('Error fetching service:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [slug]);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-4 py-16 text-center text-slate-500">{t('common.search')}...</div>;
  }

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">{t('common.no_records')}</h2>
        <Link to="/government/services" className="text-blue-600 font-bold inline-flex items-center space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'gu' ? 'પરત જાઓ' : 'Back to Services'}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link
        to="/government/services"
        className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{language === 'gu' ? 'તમામ સરકારી સેવાઓ' : 'All Citizen Services'}</span>
      </Link>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-md space-y-8">
        <div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
            {language === 'gu' ? 'ડિજિટલ સેવા માર્ગદર્શિકા' : 'Citizen Service Guide'}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 mt-2 mb-3">
            {getField(service, 'title')}
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            {getField(service, 'description')}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 pt-2">
          {service.applyUrl && (
            <a
              href={service.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-xl flex items-center space-x-2 transition-colors shadow-lg shadow-emerald-500/20"
            >
              <span>{t('common.apply_now')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {service.officialPortalUrl && (
            <a
              href={service.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3 rounded-xl flex items-center space-x-2 transition-colors"
            >
              <span>{t('common.official_website')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Informational Guidance Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 flex items-start space-x-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p>
            {language === 'gu'
              ? 'શનિ કમ્પ્યુટર દ્વારા આ વિગતો નાગરિકોના માર્ગદર્શન માટે રજૂ કરવામાં આવેલ છે. શનિ કમ્પ્યુટર કોઈ સરકારી સત્તામંડળ નથી. સત્તાવાર પ્રક્રિયા માટે દર્શાવેલ સત્તાવાર સરકારી પોર્ટલનો ઉપયોગ કરો.'
              : 'This guide is provided by Shani Computer for informational purposes. Shani Computer is an independent service center and not a government authority.'}
          </p>
        </div>

        {/* Documents Required */}
        {service.documentsEn && (
          <div className="space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <FileCheck className="w-5 h-5 text-emerald-600" />
              <span>{language === 'gu' ? 'જરૂરી આધાર-પુરાવા (ડોક્યુમેન્ટ્સ)' : 'Required Documents'}</span>
            </h3>
            <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {getField(service, 'documents')}
            </div>
          </div>
        )}

        {/* Step-by-Step Process */}
        {service.processEn && (
          <div className="space-y-3 bg-emerald-50/40 p-6 rounded-2xl border border-emerald-100">
            <h3 className="text-lg font-bold text-slate-900">
              {language === 'gu' ? 'અરજી કરવાની સંપૂર્ણ પ્રક્રિયા' : 'Step-by-Step Application Process'}
            </h3>
            <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {getField(service, 'process')}
            </div>
          </div>
        )}

        {/* Eligibility & Fees */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {service.eligibilityEn && (
            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm">
                {language === 'gu' ? 'પાત્રતા' : 'Eligibility Criteria'}
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {getField(service, 'eligibility')}
              </p>
            </div>
          )}

          {service.feesEn && (
            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                <CreditCard className="w-4 h-4 text-emerald-600" />
                <span>{language === 'gu' ? 'સરકારી ફી' : 'Official Fees'}</span>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">{getField(service, 'fees')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

