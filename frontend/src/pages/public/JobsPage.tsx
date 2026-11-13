import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Briefcase,
  GraduationCap,
  Clock,
  MapPin,
  Search,
  Filter,
  ArrowRight,
  ExternalLink,
  Download,
  ArrowLeft,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { GovernmentJob, PrivateJob, Category } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';
import { Pagination } from '../../components/common/Pagination';
import { getAssetUrl } from '../../utils/assetUrl';

export const JobsPage: React.FC<{ defaultType?: 'all' | 'govt' | 'private' }> = ({
  defaultType = 'all',
}) => {
  const { language, t, getField } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState<'all' | 'govt' | 'private'>(defaultType);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || 'all');
  const [qualification, setQualification] = useState(searchParams.get('qualification') || '');
  const [page, setPage] = useState(1);

  const [govtJobs, setGovtJobs] = useState<GovernmentJob[]>([]);
  const [privateJobs, setPrivateJobs] = useState<PrivateJob[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        if (activeTab === 'all') {
          const [govtResponse, privateResponse] = await Promise.all([
            api.get('/jobs/govt', { params: { search: search || undefined, status: statusFilter, qualification: qualification || undefined, page, limit: 10 } }),
            api.get('/jobs/private', { params: { search: search || undefined, page, limit: 10 } }),
          ]);
          if (govtResponse.data.success) setGovtJobs(govtResponse.data.data.items);
          if (privateResponse.data.success) setPrivateJobs(privateResponse.data.data.items);
          setTotalPages(Math.max(
            govtResponse.data.data.pagination.totalPages,
            privateResponse.data.data.pagination.totalPages,
          ));
        } else if (activeTab === 'govt') {
          const res = await api.get('/jobs/govt', {
            params: {
              search: search || undefined,
              status: statusFilter,
              qualification: qualification || undefined,
              page,
              limit: 10,
            },
          });
          if (res.data.success) {
            setGovtJobs(res.data.data.items);
            setTotalPages(res.data.data.pagination.totalPages);
          }
        } else {
          const res = await api.get('/jobs/private', {
            params: {
              search: search || undefined,
              page,
              limit: 10,
            },
          });
          if (res.data.success) {
            setPrivateJobs(res.data.data.items);
            setTotalPages(res.data.data.pagination.totalPages);
          }
        }
      } catch (err) {
        console.error('Error fetching jobs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [activeTab, search, statusFilter, qualification, page]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-8 text-white shadow-xl">
        <div className="max-w-2xl space-y-2">
          <Link to="/" className="inline-flex w-fit items-center gap-1.5 mb-4 text-sm font-semibold text-blue-200 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            {language === 'gu' ? 'હોમ પર પાછા જાઓ' : 'Back to Home'}
          </Link>
          <span className="text-blue-300 text-xs font-bold uppercase tracking-wider">
            {language === 'gu' ? 'ગુજરાત રોજગાર પોર્ટલ' : 'Gujarat Employment Hub'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">
            {activeTab === 'all' ? (language === 'gu' ? 'તમામ નોકરીઓ' : 'All Jobs') : activeTab === 'govt' ? t('nav.govt_jobs') : t('nav.private_jobs')}
          </h1>
          <p className="text-slate-300 text-sm">
            {language === 'gu'
              ? 'જીપીએસસી, ગૌણ સેવા, પોલીસ ભરતી તેમજ ગુજરાતની ટોચની ખાનગી કંપનીઓમાં ખાલી જગ્યાઓની વિગતો.'
              : 'Latest GPSC, GSSSB, Police, and Gujarat corporate job notifications with official circulars.'}
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex space-x-2 mt-6 pt-4 border-t border-white/10">
          <button
            onClick={() => {
              setActiveTab('all');
              setPage(1);
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'all'
                ? 'bg-white text-blue-900 shadow-md'
                : 'text-white/80 hover:bg-white/10'
            }`}
          >
            {language === 'gu' ? 'તમામ નોકરીઓ' : 'All Jobs'}
          </button>
          <button
            onClick={() => {
              setActiveTab('govt');
              setPage(1);
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'govt'
                ? 'bg-white text-blue-900 shadow-md'
                : 'text-white/80 hover:bg-white/10'
            }`}
          >
            {t('nav.govt_jobs')}
          </button>
          <button
            onClick={() => {
              setActiveTab('private');
              setPage(1);
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'private'
                ? 'bg-white text-blue-900 shadow-md'
                : 'text-white/80 hover:bg-white/10'
            }`}
          >
            {t('nav.private_jobs')}
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-4 items-center justify-between">
        <div className="flex-1 min-w-[240px] relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={
              language === 'gu'
                ? 'હોદ્દો, સંસ્થા અથવા વિભાગ શોધો...'
                : 'Search job title, department, company...'
            }
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {(activeTab === 'all' || activeTab === 'govt') && (
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold bg-white text-slate-700 focus:outline-none"
            >
              <option value="active">{language === 'gu' ? 'ચાલુ ભરતીઓ' : 'Active Jobs'}</option>
              <option value="upcoming">{language === 'gu' ? 'આગામી ભરતીઓ' : 'Upcoming Jobs'}</option>
              <option value="expired">{language === 'gu' ? 'મુદત પૂર્ણ થયેલ' : 'Expired Jobs'}</option>
              <option value="all">{language === 'gu' ? 'બધી ભરતીઓ' : 'All Jobs'}</option>
            </select>

            <input
              type="text"
              placeholder={language === 'gu' ? 'લાયકાત (10th, 12th, Graduate)' : 'Qualification'}
              value={qualification}
              onChange={(e) => {
                setQualification(e.target.value);
                setPage(1);
              }}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white text-slate-700 focus:outline-none w-44"
            />
          </div>
        )}
      </div>

      {/* Jobs Listing */}
      {loading ? (
        <Spinner />
      ) : activeTab === 'all' ? (
        <div className="space-y-10">
          <section>
            <h2 className="mb-4 text-xl font-black text-slate-900">{t('nav.govt_jobs')}</h2>
            {govtJobs.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">{t('common.no_records')}</div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {govtJobs.map((job) => (
                  <Link key={job.id} to={`/jobs/govt/${job.slug}`} className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                    {job.imageUrl && <img src={getAssetUrl(job.imageUrl)} alt="" className="aspect-[4/3] w-full rounded-xl object-cover" />}
                    <div>
                      <p className="text-xs font-bold text-blue-700">{getField(job, 'organization')}</p>
                      <h3 className="mt-2 text-lg font-bold text-slate-900">{getField(job, 'title')}</h3>
                      <p className="mt-2 text-xs text-slate-500">{job.publicationDate ? new Date(job.publicationDate).toLocaleDateString('en-GB') : ''}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
          <section>
            <h2 className="mb-4 text-xl font-black text-slate-900">{t('nav.private_jobs')}</h2>
            {privateJobs.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">{t('common.no_records')}</div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {privateJobs.map((job) => (
                  <Link key={job.id} to={`/jobs/private/${job.slug}`} className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                    {job.imageUrl && <img src={getAssetUrl(job.imageUrl)} alt="" className="aspect-[4/3] w-full rounded-xl object-cover" />}
                    <div>
                      <p className="text-xs font-bold text-indigo-700">{job.companyName}</p>
                      <h3 className="mt-2 text-lg font-bold text-slate-900">{getField(job, 'title')}</h3>
                      <p className="mt-2 text-xs text-slate-500">{job.publicationDate ? new Date(job.publicationDate).toLocaleDateString('en-GB') : ''}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      ) : activeTab === 'govt' ? (
        govtJobs.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
            {t('common.no_records')}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {govtJobs.map((job) => (
              <Link
                key={job.id}
                to={`/jobs/govt/${job.slug}`}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-6"
              >
                {job.imageUrl && <img src={getAssetUrl(job.imageUrl)} alt="" className="aspect-[4/3] w-full rounded-xl object-cover" />}
                <div className="space-y-2.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-md">
                      {getField(job, 'organization')}
                    </span>
                    {job.totalVacancies && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                        {job.totalVacancies} {language === 'gu' ? 'જગ્યાઓ' : 'Posts'}
                      </span>
                    )}
                    {job.isFeatured && <Badge variant="warning">{t('common.featured')}</Badge>}
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">{getField(job, 'title')}</h2>
                  <p className="text-xs text-slate-500">{job.publicationDate ? new Date(job.publicationDate).toLocaleDateString('en-GB') : ''}</p>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                    <span className="flex items-center space-x-1">
                      <GraduationCap className="w-4 h-4 text-slate-400" />
                      <span>{getField(job, 'qualification')}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span>{getField(job, 'location')}</span>
                    </span>
                    {job.endDate && (
                      <span className="flex items-center space-x-1 text-rose-600 font-semibold">
                        <Clock className="w-4 h-4" />
                        <span>
                          {language === 'gu' ? 'છેલ્લી તારીખ:' : 'Last Date:'}{' '}
                          {new Date(job.endDate).toLocaleDateString('en-GB')}
                        </span>
                      </span>
                    )}
                  </div>
                </div>

              </Link>
            ))}
          </div>
        )
      ) : (
        /* Private Jobs */
        privateJobs.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
            {t('common.no_records')}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {privateJobs.map((pJob) => (
              <Link
                key={pJob.id}
                to={`/jobs/private/${pJob.slug}`}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-6"
              >
                {pJob.imageUrl && <img src={getAssetUrl(pJob.imageUrl)} alt="" className="aspect-[4/3] w-full rounded-xl object-cover" />}
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-md">
                      {pJob.companyName}
                    </span>
                    <Badge variant="neutral">{pJob.employmentType}</Badge>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">{getField(pJob, 'title')}</h2>
                  <p className="text-xs text-slate-500">{pJob.publicationDate ? new Date(pJob.publicationDate).toLocaleDateString('en-GB') : ''}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                    <span>
                      <strong>{language === 'gu' ? 'સ્થળ:' : 'Location:'}</strong>{' '}
                      {getField(pJob, 'location')}
                    </span>
                    {pJob.salaryRange && (
                      <span>
                        <strong>{language === 'gu' ? 'પગાર:' : 'Salary:'}</strong> {pJob.salaryRange}
                      </span>
                    )}
                    <span>
                      <strong>{language === 'gu' ? 'લાયકાત:' : 'Qual:'}</strong>{' '}
                      {getField(pJob, 'qualification')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {getField(pJob, 'description')}
                  </p>
                </div>

              </Link>
            ))}
          </div>
        )
      )}

      {/* Pagination */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={(p) => setPage(p)}
      />
    </div>
  );
};
