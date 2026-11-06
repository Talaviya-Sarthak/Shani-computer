import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Briefcase,
  Building,
  GraduationCap,
  Calendar,
  Clock,
  IndianRupee,
  FileText,
  ExternalLink,
  Download,
  Share2,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { GovernmentJob } from '../../types';
import { Badge } from '../../components/common/Badge';
import { FallbackNotice } from '../../components/common/FallbackNotice';
import { TranslatedHtml } from '../../components/common/TranslatedHtml';
import { Spinner } from '../../components/common/Spinner';

export const JobDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, getField } = useLanguage();

  const [job, setJob] = useState<GovernmentJob | null>(null);
  const [relatedJobs, setRelatedJobs] = useState<GovernmentJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/jobs/govt/${slug}`);
        if (res.data.success) {
          setJob(res.data.data.job);
          setRelatedJobs(res.data.data.relatedJobs || []);
        }
      } catch (err) {
        console.error('Error fetching job details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [slug]);

  if (loading) {
    return <Spinner fullPage />;
  }

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">{t('common.no_records')}</h2>
        <Link to="/jobs/govt" className="text-blue-600 font-bold inline-flex items-center space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'gu' ? 'પરત જાઓ' : 'Back to Jobs'}</span>
        </Link>
      </div>
    );
  }

  const hasTargetLangDesc =
    language === 'gu'
      ? !!job.descriptionGu && job.descriptionGu.trim() !== ''
      : !!job.descriptionEn && job.descriptionEn.trim() !== '';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Breadcrumb / Back link */}
      <Link
        to="/jobs/govt"
        className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{language === 'gu' ? 'તમામ સરકારી ભરતીઓ' : 'All Government Jobs'}</span>
      </Link>

      {/* Main Job Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-md space-y-6">
        {job.imageUrl && <img src={job.imageUrl} alt="" className="max-h-[28rem] w-full rounded-2xl object-cover" />}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-blue-800 bg-blue-100 px-3 py-1 rounded-full">
              {getField(job, 'organization')}
            </span>
            {job.totalVacancies && (
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                {job.totalVacancies} {language === 'gu' ? 'કુલ જગ્યાઓ' : 'Total Vacancies'}
              </span>
            )}
            {job.advtNumber && (
              <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                {language === 'gu' ? 'જાહેરાત ક્રમાંક:' : 'Advt No:'} {job.advtNumber}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
            {getField(job, 'title')}
          </h1>
          {job.publicationDate && <p className="text-xs text-slate-500">{new Date(job.publicationDate).toLocaleDateString('en-GB')}</p>}

          {job.departmentEn && (
            <p className="text-sm text-slate-600 font-medium">
              {getField(job, 'department')}
            </p>
          )}
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase">
              {language === 'gu' ? 'શૈક્ષણિક લાયકાત' : 'Qualification'}
            </span>
            <p className="text-sm font-bold text-slate-800">{getField(job, 'qualification')}</p>
          </div>

          {job.ageLimit && (
            <div className="space-y-1">
              <span className="text-xs text-slate-500 font-semibold uppercase">
                {language === 'gu' ? 'વય મર્યાદા' : 'Age Limit'}
              </span>
              <p className="text-sm font-bold text-slate-800">{job.ageLimit}</p>
            </div>
          )}

          {job.salaryEn && (
            <div className="space-y-1">
              <span className="text-xs text-slate-500 font-semibold uppercase">
                {language === 'gu' ? 'પગાર ધોરણ' : 'Salary / Pay Scale'}
              </span>
              <p className="text-sm font-bold text-slate-800">{getField(job, 'salary')}</p>
            </div>
          )}

          {job.startDate && (
            <div className="space-y-1">
              <span className="text-xs text-slate-500 font-semibold uppercase">
                {language === 'gu' ? 'અરજી શરૂ તારીખ' : 'Start Date'}
              </span>
              <p className="text-sm font-bold text-slate-800">
                {new Date(job.startDate).toLocaleDateString('en-GB')}
              </p>
            </div>
          )}

          {job.endDate && (
            <div className="space-y-1">
              <span className="text-xs text-rose-600 font-semibold uppercase">
                {language === 'gu' ? 'છેલ્લી તારીખ' : 'Last Date'}
              </span>
              <p className="text-sm font-bold text-rose-700">
                {new Date(job.endDate).toLocaleDateString('en-GB')}
              </p>
            </div>
          )}

          {job.applicationFeesEn && (
            <div className="space-y-1">
              <span className="text-xs text-slate-500 font-semibold uppercase">
                {language === 'gu' ? 'અરજી ફી' : 'Application Fees'}
              </span>
              <p className="text-sm font-bold text-slate-800">
                {getField(job, 'applicationFees')}
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 pt-2">
          {job.applyUrl && (
            <a
              href={job.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-xl flex items-center space-x-2 transition-colors shadow-lg shadow-blue-500/20"
            >
              <span>{t('common.apply_now')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {job.officialPdfUrl && (
            <a
              href={job.officialPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3 rounded-xl flex items-center space-x-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{t('common.official_pdf')}</span>
            </a>
          )}

          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `${getField(job, 'title')} - Check details on Shani Computer: ${window.location.href}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-3 rounded-xl flex items-center space-x-2 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>{language === 'gu' ? 'મિત્રોને શેર કરો' : 'Share'}</span>
          </a>
        </div>

        {/* Description & Selection Process */}
        <div className="pt-6 border-t border-slate-100 space-y-6">
          <FallbackNotice hasTargetLanguage={hasTargetLangDesc} />

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-900">
              {language === 'gu' ? 'ભરતીની વિગતવાર માહિતી' : 'Job Description & Details'}
            </h3>
            <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
              <TranslatedHtml html={job.detailedDescriptionGu || job.descriptionGu || job.descriptionEn || ''} />
            </div>
          </div>

          {job.selectionProcessEn && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900">
                {language === 'gu' ? 'પસંદગી પ્રક્રિયા' : 'Selection Process'}
              </h3>
              <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line bg-blue-50/40 p-5 rounded-2xl border border-blue-100">
                {getField(job, 'selectionProcess')}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Jobs */}
      {relatedJobs.length > 0 && (
        <div className="space-y-4 pt-6">
          <h3 className="text-xl font-bold text-slate-900">
            {language === 'gu' ? 'સંબંધિત અન્ય ભરતીઓ' : 'Related Recruitment Opportunities'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedJobs.map((rJob) => (
              <Link
                key={rJob.id}
                to={`/jobs/govt/${rJob.slug}`}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex justify-between items-center"
              >
                <div>
                  <span className="text-xs text-blue-600 font-bold block mb-1">
                    {getField(rJob, 'organization')}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm line-clamp-1">
                    {getField(rJob, 'title')}
                  </h4>
                </div>
                <ArrowLeft className="w-4 h-4 text-slate-400 rotate-180 shrink-0 ml-3" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
