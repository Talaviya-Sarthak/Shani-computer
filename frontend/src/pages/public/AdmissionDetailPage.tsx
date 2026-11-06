import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  GraduationCap,
  Calendar,
  Building2,
  ExternalLink,
  ArrowLeft,
  FileText,
  CheckCircle,
} from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';
import { Spinner } from '../../components/common/Spinner';
import { TranslatedHtml } from '../../components/common/TranslatedHtml';

interface AdmissionDetail {
  id: string;
  title: string;
  slug: string;
  instituteName?: string;
  courses?: string;
  eligibility?: string;
  description: string;
  detailedDescription?: string;
  shortDescription?: string;
  publicationDate?: string;
  applyUrl?: string;
  notificationUrl?: string;
  startDate?: string;
  endDate?: string;
  imageUrl?: string;
}

export const AdmissionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const [admission, setAdmission] = useState<AdmissionDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      api
        .get(`/admissions/${slug}`)
        .then((res) => {
          if (res.data?.success) setAdmission(res.data.data);
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [slug]);

  if (loading) return <Spinner fullPage />;

  if (!admission) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <h2 className="text-xl font-bold text-slate-800 mb-2">Admission Not Found</h2>
        <Link to="/admissions" className="text-blue-600 underline text-sm">
          Return to Admissions
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 max-w-5xl mx-auto space-y-6">
      <Link
        to="/admissions"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 mb-2"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{language === 'gu' ? 'તમામ એડમિશન જુઓ' : 'Back to Admissions'}</span>
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        {admission.imageUrl && (
          <div className="aspect-[21/9] w-full max-h-80 overflow-hidden bg-slate-100 border-b border-slate-200">
            <img src={admission.imageUrl} alt={admission.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            {admission.instituteName && (
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-700 bg-cyan-50 px-3 py-1 rounded-md w-fit mb-3">
                <Building2 className="w-4 h-4" />
                <span>{admission.instituteName}</span>
              </div>
            )}
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {admission.title}
            </h1>
            {admission.publicationDate && <p className="mt-2 text-xs text-slate-500">{new Date(admission.publicationDate).toLocaleDateString('en-GB')}</p>}
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm">
            {admission.courses && (
              <div>
                <span className="text-xs text-slate-500 font-semibold block">
                  {language === 'gu' ? 'કોર્સ / વિષય' : 'Offered Courses'}
                </span>
                <span className="font-bold text-slate-800">{admission.courses}</span>
              </div>
            )}
            {admission.eligibility && (
              <div>
                <span className="text-xs text-slate-500 font-semibold block">
                  {language === 'gu' ? 'લાયકાત' : 'Eligibility'}
                </span>
                <span className="font-bold text-slate-800">{admission.eligibility}</span>
              </div>
            )}
            {admission.endDate && (
              <div>
                <span className="text-xs text-slate-500 font-semibold block">
                  {language === 'gu' ? 'છેલ્લી તારીખ' : 'Last Date'}
                </span>
                <span className="font-bold text-amber-700">
                  {new Date(admission.endDate).toLocaleDateString('en-GB')}
                </span>
              </div>
            )}
          </div>

          {/* Actions: Apply & Notification */}
          <div className="flex flex-wrap items-center gap-3">
            {admission.applyUrl && (
              <a
                href={admission.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm shadow-sm transition"
              >
                <span>{language === 'gu' ? 'ઓનલાઇન અરજી કરો' : 'Apply Online'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {admission.notificationUrl && (
              <a
                href={admission.notificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm border border-slate-300 transition"
              >
                <FileText className="w-4 h-4 text-cyan-600" />
                <span>{language === 'gu' ? 'સત્તાવાર નોટિફિકેશન' : 'Official Notification'}</span>
              </a>
            )}
          </div>

          {/* Rich Content (Gujarati original or auto-translated to English) */}
          <div className="pt-6 border-t border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 mb-4">
              {language === 'gu' ? 'પ્રવેશ પ્રક્રિયા અને સંપૂર્ણ વિગતો' : 'Admission Details & Guidelines'}
            </h2>
            <TranslatedHtml html={admission.detailedDescription || admission.description} />
          </div>
        </div>
      </div>
    </div>
  );
};
