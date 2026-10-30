import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  FileText,
  Download,
  ExternalLink,
  BookOpen,
  Building,
  Newspaper as NewsIcon,
  Search,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { EducationalResource, University, Newspaper } from '../../types';
import { Badge } from '../../components/common/Badge';

export const EducationPage: React.FC<{ initialTab?: string }> = ({
  initialTab = 'ccc',
}) => {
  const { language, t, getField } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [search, setSearch] = useState('');

  const [resources, setResources] = useState<EducationalResource[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [newspapers, setNewspapers] = useState<Newspaper[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        if (activeTab === 'universities') {
          const res = await api.get('/education/universities', { params: { search: search || undefined } });
          if (res.data.success) setUniversities(res.data.data);
        } else if (activeTab === 'newspapers') {
          const res = await api.get('/education/newspapers');
          if (res.data.success) setNewspapers(res.data.data);
        } else {
          // CCC, COMPUTER_LEARNING, or COMPETITIVE_EXAM
          const subcategoryMap: Record<string, string> = {
            ccc: 'CCC',
            tutorials: 'COMPUTER_LEARNING',
            competitive: 'COMPETITIVE_EXAM',
          };
          const res = await api.get('/education/resources', {
            params: {
              subcategory: subcategoryMap[activeTab] || undefined,
              search: search || undefined,
            },
          });
          if (res.data.success) setResources(res.data.data.items);
        }
      } catch (err) {
        console.error('Error fetching educational resources:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTab, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-800 to-amber-950 rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-3xl sm:text-4xl font-black mb-2">{t('nav.education')}</h1>
        <p className="text-amber-100 text-sm max-w-2xl">
          {language === 'gu'
            ? 'સીસીસી પરીક્ષા મટીરીયલ, કમ્પ્યુટર શોર્ટકટ કીઝ, ગુજરાતી સમાચાર પત્રો અને ગુજરાતની તમામ યુનિવર્સિટીઓની સત્તાવાર લિંક્સ.'
            : 'CCC study materials, computer tutorials, competitive exam notes, Gujarat university portal links, and Gujarati newspapers.'}
        </p>

        {/* Tab selection */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/10">
          {[
            { id: 'ccc', labelEn: 'CCC Material', labelGu: 'સીસીસી મટીરીયલ' },
            { id: 'tutorials', labelEn: 'Computer Learning', labelGu: 'કમ્પ્યુટર શિક્ષણ' },
            { id: 'competitive', labelEn: 'Competitive Exams', labelGu: 'સ્પર્ધાત્મક પરીક્ષા' },
            { id: 'universities', labelEn: 'Gujarat Universities', labelGu: 'યુનિવર્સિટીઓ' },
            { id: 'newspapers', labelEn: 'Gujarati Newspapers', labelGu: 'સમાચાર પત્રો' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSearch('');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-amber-900 shadow-md'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {language === 'gu' ? tab.labelGu : tab.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input for text-searchable tabs */}
      {activeTab !== 'newspapers' && (
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={language === 'gu' ? 'વિષય અથવા શીર્ષક શોધો...' : 'Search title, subject, university...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>
        </div>
      )}

      {/* Tab Content */}
      {loading ? (
        <div className="text-center py-12 text-slate-500">{t('common.search')}...</div>
      ) : activeTab === 'universities' ? (
        /* Universities Directory */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((uni) => (
            <div
              key={uni.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 bg-amber-50 text-amber-800 rounded-xl flex items-center justify-center font-bold">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{getField(uni, 'name')}</h3>
                <p className="text-xs text-slate-500 font-semibold">{getField(uni, 'location')}</p>
                {uni.descriptionEn && (
                  <p className="text-xs text-slate-600 line-clamp-3">{getField(uni, 'description')}</p>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
                <a
                  href={uni.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-3 py-1.5 rounded-lg flex items-center space-x-1"
                >
                  <span>Website</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                {uni.resultsUrl && (
                  <a
                    href={uni.resultsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3 py-1.5 rounded-lg flex items-center space-x-1"
                  >
                    <span>Results</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {uni.admissionUrl && (
                  <a
                    href={uni.admissionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-1.5 rounded-lg flex items-center space-x-1"
                  >
                    <span>Admission</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : activeTab === 'newspapers' ? (
        /* Newspapers Directory */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newspapers.map((news) => (
            <div
              key={news.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 bg-rose-50 text-rose-700 rounded-xl flex items-center justify-center font-bold">
                  <NewsIcon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{getField(news, 'name')}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{getField(news, 'description')}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <a
                  href={news.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 hover:text-blue-600 font-bold flex items-center space-x-1"
                >
                  <span>{language === 'gu' ? 'વેબસાઇટ' : 'Official Portal'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {news.ePaperUrl && (
                  <a
                    href={news.ePaperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-3 py-1.5 rounded-lg flex items-center space-x-1"
                  >
                    <span>{language === 'gu' ? 'ઇ-પેપર વાંચો' : 'Read ePaper'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Study Materials & CCC Resources */
        resources.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
            {t('common.no_records')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="neutral">{item.subcategory}</Badge>
                    <span className="text-xs font-semibold text-slate-400">{item.language}</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base">{getField(item, 'title')}</h3>

                  {item.descriptionEn && (
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {getField(item, 'description')}
                    </p>
                  )}
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  {item.fileUrl && (
                    <a
                      href={item.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-4 py-2 rounded-lg flex items-center space-x-1.5 transition-colors shadow-sm"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{language === 'gu' ? 'પીડીએફ ડાઉનલોડ' : 'Download PDF'}</span>
                    </a>
                  )}

                  {item.externalDownloadUrl && (
                    <a
                      href={item.externalDownloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 hover:underline font-semibold flex items-center space-x-1"
                    >
                      <span>Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};

