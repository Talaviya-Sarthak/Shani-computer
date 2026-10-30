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
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { GovernmentJob, PrivateJob, Category } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Pagination } from '../../components/common/Pagination';

export const JobsPage: React.FC<{ defaultType?: 'govt' | 'private' }> = ({
  defaultType = 'govt',
}) => {
  const { language, t, getField } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState<'govt' | 'private'>(defaultType);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || 'active');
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
        if (activeTab === 'govt') {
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
          <span className="text-blue-300 text-xs font-bold uppercase tracking-wider">
            {language === 'gu' ? 'ગુજરાત રોજગાર પોર્ટલ' : 'Gujarat Employment Hub'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">
            {activeTab === 'govt' ? t('nav.govt_jobs') : t('nav.private_jobs')}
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

        {activeTab === 'govt' && (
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
        <div className="text-center py-12 text-slate-500">{t('common.search')}...</div>
      ) : activeTab === 'govt' ? (
        govtJobs.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
            {t('common.no_records')}
          </div>
        ) : (
          <div className="space-y-4">
            {govtJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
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

                  <Link to={`/jobs/govt/${job.slug}`}>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors">
                      {getField(job, 'title')}
                    </h2>
                  </Link>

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

                <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <Link
                    to={`/jobs/govt/${job.slug}`}
                    className="w-full md:w-auto text-center bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors shadow-sm"
                  >
                    {language === 'gu' ? 'સંપૂર્ણ વિગત અને પરિપત્ર' : 'View Details & Circular'}
                  </Link>

                  {job.applyUrl && (
                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-slate-600 hover:text-blue-600 flex items-center space-x-1"
                    >
                      <span>{t('common.apply_now')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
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
          <div className="space-y-4">
            {privateJobs.map((pJob) => (
              <div
                key={pJob.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-md">
                      {pJob.companyName}
                    </span>
                    <Badge variant="neutral">{pJob.employmentType}</Badge>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {getField(pJob, 'title')}
                  </h2>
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

                {pJob.applyLink && (
                  <a
                    href={pJob.applyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors shrink-0 text-center"
                  >
                    {t('common.apply_now')}
                  </a>
                )}
              </div>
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

