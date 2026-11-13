import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Landmark,
  FileCheck,
  Gift,
  ExternalLink,
  ArrowLeft,
  ShieldAlert,
  Share2,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { GovernmentScheme } from '../../types';
import { Spinner } from '../../components/common/Spinner';
import { TranslatedHtml } from '../../components/common/TranslatedHtml';

export const GovSchemeDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, getField } = useLanguage();

  const [scheme, setScheme] = useState<GovernmentScheme | null>(null);
  const [relatedSchemes, setRelatedSchemes] = useState<GovernmentScheme[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/government/schemes/${slug}`);
        if (res.data.success) {
          setScheme(res.data.data.scheme);
          setRelatedSchemes(res.data.data.relatedSchemes || []);
        }
      } catch (err) {
        console.error('Error fetching scheme:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [slug]);

  if (loading) {
    return <Spinner fullPage />;
  }

  if (!scheme) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">{t('common.no_records')}</h2>
        <Link to="/government/schemes" className="text-blue-600 font-bold inline-flex items-center space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'gu' ? 'પરત જાઓ' : 'Back to Schemes'}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link
        to="/government/schemes"
        className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{language === 'gu' ? 'તમામ સરકારી યોજનાઓ' : 'All Welfare Schemes'}</span>
      </Link>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-md space-y-8">
        {scheme.imageUrl && <img src={scheme.imageUrl} alt="" className="h-64 w-full rounded-2xl object-cover sm:h-80 lg:h-[28rem]" />}
        <div>
          <span className="text-xs font-bold text-teal-800 bg-teal-100 px-3 py-1 rounded-full uppercase tracking-wider">
            {language === 'gu' ? 'કલ્યાણકારી યોજના' : 'Welfare Scheme'}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 mt-2 mb-3">
            {getField(scheme, 'title')}
          </h1>
          {scheme.publicationDate && <p className="text-xs text-slate-500">{new Date(scheme.publicationDate).toLocaleDateString('en-GB')}</p>}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <TranslatedHtml html={scheme.detailedDescriptionGu || scheme.descriptionGu || scheme.descriptionEn} />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 pt-2">
          {scheme.applyUrl && (
            <a
              href={scheme.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm px-6 py-3 rounded-xl flex items-center space-x-2 transition-colors shadow-lg shadow-teal-500/20"
            >
              <span>{t('common.apply_now')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {scheme.officialPortalUrl && (
            <a
              href={scheme.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3 rounded-xl flex items-center space-x-2 transition-colors"
            >
              <span>{t('common.official_website')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 flex items-start space-x-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p>
            {language === 'gu'
              ? 'શનિ કમ્પ્યુટર યોજના અંગે માર્ગદર્શન પૂરું પાડે છે. અરજીની મંજૂરી સંબંધિત સરકારી વિભાગ દ્વારા નિયમો મુજબ કરવામાં આવે છે.'
              : 'Shani Computer provides informational guidelines for applicant assistance. Final approvals are granted by relevant government authorities.'}
          </p>
        </div>

        {/* Benefits */}
        {scheme.benefitsEn && (
          <div className="space-y-3 bg-emerald-50/60 p-6 rounded-2xl border border-emerald-100">
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Gift className="w-5 h-5 text-emerald-600" />
              <span>{language === 'gu' ? 'યોજના હેઠળ મળતા લાભો / સહાય' : 'Benefits & Financial Assistance'}</span>
            </h3>
            <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {getField(scheme, 'benefits')}
            </div>
          </div>
        )}

        {/* Eligibility & Documents */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scheme.eligibilityEn && (
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
              <h4 className="font-bold text-slate-900 text-base">
                {language === 'gu' ? 'કોણ લાભ લઈ શકે? (પાત્રતા)' : 'Eligibility Criteria'}
              </h4>
              <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                {getField(scheme, 'eligibility')}
              </div>
            </div>
          )}

          {scheme.documentsEn && (
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
              <h4 className="font-bold text-slate-900 text-base flex items-center space-x-1.5">
                <FileCheck className="w-4 h-4 text-teal-600" />
                <span>{language === 'gu' ? 'જરૂરી દસ્તાવેજો' : 'Required Documents'}</span>
              </h4>
              <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                {getField(scheme, 'documents')}
              </div>
            </div>
          )}
        </div>

        {/* Process */}
        {scheme.processEn && (
          <div className="space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900">
              {language === 'gu' ? 'અરજી કરવાની રીત' : 'Application Steps'}
            </h3>
            <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {getField(scheme, 'process')}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
