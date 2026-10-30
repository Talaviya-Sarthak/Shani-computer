import React, { useState, useEffect } from 'react';
import { Award, FileText, CheckSquare, Calendar, ExternalLink, Download } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { CareerUpdate } from '../../types';
import { Badge } from '../../components/common/Badge';

export const CareerUpdatesPage: React.FC = () => {
  const { language, t, getField } = useLanguage();
  const [filterType, setFilterType] = useState<string>('ALL');
  const [updates, setUpdates] = useState<CareerUpdate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        setLoading(true);
        const res = await api.get('/jobs/updates', {
          params: {
            type: filterType === 'ALL' ? undefined : filterType,
            limit: 30,
          },
        });
        if (res.data.success) {
          setUpdates(res.data.data.items);
        }
      } catch (err) {
        console.error('Error fetching career updates:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUpdates();
  }, [filterType]);

  const typeLabels: Record<string, { en: string; gu: string; badge: any }> = {
    RESULT: { en: 'Result', gu: 'પરિણામ', badge: 'success' },
    ADMIT_CARD: { en: 'Admit Card / Call Letter', gu: 'કોલ લેટર / હોલ ટિકિટ', badge: 'primary' },
    ANSWER_KEY: { en: 'Answer Key', gu: 'આન્સર કી', badge: 'warning' },
    EXAM_SCHEDULE: { en: 'Exam Schedule', gu: 'પરીક્ષા તારીખ', badge: 'info' },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-8 text-white">
        <h1 className="text-3xl sm:text-4xl font-black mb-2">{t('nav.career_updates')}</h1>
        <p className="text-slate-300 text-sm max-w-2xl">
          {language === 'gu'
            ? 'ગુજરાત સરકારની તમામ સ્પર્ધાત્મક પરીક્ષાઓના કોલ લેટર, પરિણામો, પ્રોવિઝનલ આન્સર કી અને પરીક્ષા તારીખો.'
            : 'Download latest exam admit cards, call letters, provisional & final answer keys, and merit lists.'}
        </p>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/10">
          {[
            { id: 'ALL', labelEn: 'All Updates', labelGu: 'તમામ અપડેટ્સ' },
            { id: 'RESULT', labelEn: 'Results', labelGu: 'પરિણામો' },
            { id: 'ADMIT_CARD', labelEn: 'Admit Cards', labelGu: 'કોલ લેટર' },
            { id: 'ANSWER_KEY', labelEn: 'Answer Keys', labelGu: 'આન્સર કી' },
            { id: 'EXAM_SCHEDULE', labelEn: 'Exam Dates', labelGu: 'પરીક્ષા કાર્યક્રમ' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                filterType === tab.id
                  ? 'bg-white text-blue-900 shadow-md'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {language === 'gu' ? tab.labelGu : tab.labelEn}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500">{t('common.search')}...</div>
      ) : updates.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
          {t('common.no_records')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {updates.map((item) => {
            const typeInfo = typeLabels[item.type] || {
              en: item.type,
              gu: item.type,
              badge: 'neutral',
            };
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">
                      {item.organization}
                    </span>
                    <Badge variant={typeInfo.badge}>
                      {language === 'gu' ? typeInfo.gu : typeInfo.en}
                    </Badge>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base">
                    {getField(item, 'title')}
                  </h3>

                  {item.descriptionEn && (
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {getField(item, 'description')}
                    </p>
                  )}

                  <span className="text-xs text-slate-400 block">
                    {language === 'gu' ? 'તારીખ:' : 'Date:'}{' '}
                    {new Date(item.publishDate).toLocaleDateString('en-GB')}
                  </span>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
                  {item.fileUrl && (
                    <a
                      href={item.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-lg flex items-center space-x-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t('common.download')}</span>
                    </a>
                  )}

                  {item.externalLink && (
                    <a
                      href={item.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2 rounded-lg flex items-center space-x-1.5 transition-colors"
                    >
                      <span>{t('common.official_website')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

