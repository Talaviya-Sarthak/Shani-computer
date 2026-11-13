import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Sparkles,
  Calendar,
  Award,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';
import { Spinner } from '../../components/common/Spinner';
import { TranslatedHtml } from '../../components/common/TranslatedHtml';

interface ScholarshipDetail {
  id: string;
  titleEn: string;
  titleGu: string;
  slug: string;
  providerEn: string;
  providerGu: string;
  descriptionEn: string;
  descriptionGu: string;
  detailedDescriptionGu?: string;
  shortDescriptionGu?: string;
  publicationDate?: string;
  eligibilityEn?: string;
  eligibilityGu?: string;
  benefitsEn?: string;
  benefitsGu?: string;
  documentsEn?: string;
  documentsGu?: string;
  amountEn?: string;
  amountGu?: string;
  deadlineDate?: string;
  applyUrl?: string;
  officialUrl?: string;
  imageUrl?: string;
}

export const ScholarshipDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const [scholarship, setScholarship] = useState<ScholarshipDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      api
        .get(`/website/scholarships/${slug}`)
        .then((res) => {
          if (res.data?.success) setScholarship(res.data.data);
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [slug]);

  if (loading) return <Spinner fullPage />;

  if (!scholarship) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <h2 className="text-xl font-bold text-slate-800 mb-2">Scholarship Not Found</h2>
        <Link to="/scholarships" className="text-blue-600 underline text-sm">
          Return to Scholarships
        </Link>
      </div>
    );
  }

  const title = language === 'gu' ? scholarship.titleGu : scholarship.titleEn;
  const provider = language === 'gu' ? scholarship.providerGu : scholarship.providerEn;
  const amount = language === 'gu' ? scholarship.amountGu : scholarship.amountEn;
  const description = scholarship.detailedDescriptionGu || (language === 'gu' ? scholarship.descriptionGu : scholarship.descriptionEn || scholarship.descriptionGu);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 max-w-5xl mx-auto space-y-6">
      <Link
        to="/scholarships"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 mb-2"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{language === 'gu' ? 'તમામ શિષ્યવૃત્તિઓ જુઓ' : 'Back to Scholarships'}</span>
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        {scholarship.imageUrl && (
          <div className="h-64 w-full overflow-hidden bg-slate-100 border-b border-slate-200 sm:h-80 lg:h-[28rem]">
            <img src={scholarship.imageUrl} alt={title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-md w-fit block mb-2">
              {provider}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {title}
            </h1>
            {scholarship.publicationDate && <p className="mt-2 text-xs text-slate-500">{new Date(scholarship.publicationDate).toLocaleDateString('en-GB')}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm">
            {amount && (
              <div>
                <span className="text-xs text-slate-500 font-semibold block">
                  {language === 'gu' ? 'સહાય / રકમ' : 'Scholarship Amount'}
                </span>
                <span className="font-bold text-green-700 text-base">{amount}</span>
              </div>
            )}
            {scholarship.deadlineDate && (
              <div>
                <span className="text-xs text-slate-500 font-semibold block">
                  {language === 'gu' ? 'છેલ્લી તારીખ' : 'Deadline'}
                </span>
                <span className="font-bold text-amber-700 text-base">
                  {new Date(scholarship.deadlineDate).toLocaleDateString('en-GB')}
                </span>
              </div>
            )}
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3">
            {scholarship.applyUrl && (
              <a
                href={scholarship.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition"
              >
                <span>{language === 'gu' ? 'અરજી કરો' : 'Apply Online'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {scholarship.officialUrl && (
              <a
                href={scholarship.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm border border-slate-300 transition"
              >
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>{language === 'gu' ? 'સત્તાવાર પોર્ટલ' : 'Official Portal'}</span>
              </a>
            )}
          </div>

          <div className="pt-6 border-t border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 mb-4">
              {language === 'gu' ? 'વિગતો અને માહિતી' : 'Details & Guidelines'}
            </h2>
            <TranslatedHtml html={description} />
          </div>
        </div>
      </div>
    </div>
  );
};
