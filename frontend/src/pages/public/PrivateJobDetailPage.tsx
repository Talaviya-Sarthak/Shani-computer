import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';
import { Spinner } from '../../components/common/Spinner';
import { TranslatedHtml } from '../../components/common/TranslatedHtml';

interface PrivateJob {
  titleEn: string;
  titleGu: string;
  companyName: string;
  imageUrl?: string;
  companyLogo?: string;
  locationEn: string;
  locationGu: string;
  descriptionEn: string;
  descriptionGu: string;
  detailedDescriptionGu?: string;
  publicationDate?: string;
  applyLink?: string;
  contactInfo?: string;
}

export const PrivateJobDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const [job, setJob] = useState<PrivateJob | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/jobs/private/${slug}`)
      .then((response) => {
        if (response.data.success) setJob(response.data.data);
      })
      .catch((error) => console.error('[PrivateJobDetailPage]', error))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Spinner fullPage />;
  if (!job) return <div className="mx-auto max-w-4xl px-4 py-16 text-center">Private job not found.</div>;

  const title = language === 'gu' ? job.titleGu : job.titleEn;
  const description = job.detailedDescriptionGu || job.descriptionGu || job.descriptionEn;

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <Link to="/jobs/private" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600">
        <ArrowLeft className="h-4 w-4" /> {language === 'gu' ? 'પાછા જાઓ' : 'Back to Private Jobs'}
      </Link>
      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {(job.imageUrl || job.companyLogo) && (
          <img src={job.imageUrl || job.companyLogo} alt="" className="h-64 w-full object-cover sm:h-80 lg:h-[28rem]" />
        )}
        <div className="space-y-6 p-6 sm:p-10">
          <div>
            <p className="text-sm font-bold text-blue-600">{job.companyName}</p>
            <h1 className="mt-2 text-3xl font-black text-slate-900">{title}</h1>
            <p className="mt-2 text-sm text-slate-500">{language === 'gu' ? job.locationGu : job.locationEn}</p>
            {job.publicationDate && <p className="mt-2 text-xs text-slate-500">{new Date(job.publicationDate).toLocaleDateString('en-GB')}</p>}
          </div>
          <TranslatedHtml html={description} />
          {job.contactInfo && <p className="text-sm text-slate-700">{job.contactInfo}</p>}
          {job.applyLink && (
            <a href={job.applyLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white">
              {language === 'gu' ? 'અરજી કરો' : 'Apply Now'} <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </article>
    </div>
  );
};
