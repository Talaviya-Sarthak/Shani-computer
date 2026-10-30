import React, { useState, useEffect } from 'react';
import { TrendingUp, Calendar, AlertCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { IpoRecord } from '../../types';
import { Badge } from '../../components/common/Badge';

export const IpoPage: React.FC = () => {
  const { language, t, getField } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [ipos, setIpos] = useState<IpoRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIpos = async () => {
      try {
        setLoading(true);
        const res = await api.get('/ipo', {
          params: {
            status: statusFilter === 'ALL' ? undefined : statusFilter,
          },
        });
        if (res.data.success) {
          setIpos(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching IPOs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchIpos();
  }, [statusFilter]);

  const statusBadges: Record<string, { labelEn: string; labelGu: string; badge: any }> = {
    UPCOMING: { labelEn: 'Upcoming', labelGu: 'આગામી', badge: 'info' },
    OPEN: { labelEn: 'Open Now', labelGu: 'ચાલુ આઈપીઓ', badge: 'success' },
    CLOSED: { labelEn: 'Closed', labelGu: 'બંધ થયેલ', badge: 'warning' },
    LISTED: { labelEn: 'Listed', labelGu: 'લિસ્ટેડ', badge: 'neutral' },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-3xl sm:text-4xl font-black mb-2">{t('nav.ipo')}</h1>
        <p className="text-slate-300 text-sm max-w-2xl">
          {language === 'gu'
            ? 'મુખ્ય બોર્ડ અને એસએમઈ આઈપીઓ, પ્રાઇસ બેન્ડ, જીએમપી (GMP), ઇશ્યૂ સાઇઝ અને મહત્વપૂર્ણ તારીખોનું સંપૂર્ણ વિશ્લેષણ.'
            : 'Track Mainboard and SME IPOs, price bands, GMP, issue dates, and allotment details.'}
        </p>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/10">
          {[
            { id: 'ALL', labelEn: 'All IPOs', labelGu: 'બધા આઈપીઓ' },
            { id: 'OPEN', labelEn: 'Open Now', labelGu: 'હાલમાં ચાલુ' },
            { id: 'UPCOMING', labelEn: 'Upcoming', labelGu: 'આગામી' },
            { id: 'CLOSED', labelEn: 'Closed', labelGu: 'બંધ થયેલ' },
            { id: 'LISTED', labelEn: 'Listed', labelGu: 'શેરબજારમાં લિસ્ટેડ' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                statusFilter === tab.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {language === 'gu' ? tab.labelGu : tab.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Financial Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <p>
          {language === 'gu'
            ? 'નાણાકીય માહિતી ડિસ્ક્લેમર: આ વિગતો ફક્ત શૈક્ષણિક અને માહિતીના હેતુ માટે છે. અમે રોકાણ અંગે કોઈ ભલામણ કરતા નથી. શેરબજારમાં રોકાણ કરતા પહેલા તમારા સર્ટિફાઇડ ફાઇનાન્સિયલ એડવાઈઝરની સલાહ લેવી.'
            : 'Financial Disclaimer: All IPO details and GMP estimates are for informational and educational purposes only. Shani Computer is not a SEBI-registered advisor. Please consult your financial advisor before investing.'}
        </p>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-12 text-slate-500">{t('common.search')}...</div>
      ) : ipos.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
          {t('common.no_records')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ipos.map((ipo) => {
            const st = statusBadges[ipo.status] || {
              labelEn: ipo.status,
              labelGu: ipo.status,
              badge: 'neutral',
            };
            return (
              <div
                key={ipo.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded">
                      {ipo.ipoType}
                    </span>
                    <Badge variant={st.badge}>{language === 'gu' ? st.labelGu : st.labelEn}</Badge>
                  </div>

                  <h3 className="font-bold text-slate-900 text-lg mb-1">{ipo.companyName}</h3>
                  {ipo.symbol && (
                    <span className="text-xs text-slate-400 font-mono block mb-3">
                      Symbol: {ipo.symbol}
                    </span>
                  )}

                  <div className="space-y-2 text-xs text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    {ipo.priceBand && (
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Price Band:</span>
                        <span className="font-bold">{ipo.priceBand}</span>
                      </div>
                    )}
                    {ipo.gmp && (
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">GMP (Grey Market):</span>
                        <span className="font-bold text-emerald-600">{ipo.gmp}</span>
                      </div>
                    )}
                    {ipo.issueSize && (
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Issue Size:</span>
                        <span className="font-bold">{ipo.issueSize}</span>
                      </div>
                    )}
                    {ipo.openDate && ipo.closeDate && (
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Date:</span>
                        <span className="font-bold">
                          {new Date(ipo.openDate).toLocaleDateString('en-GB')} -{' '}
                          {new Date(ipo.closeDate).toLocaleDateString('en-GB')}
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 mt-3 line-clamp-2 leading-relaxed">
                    {getField(ipo, 'overview')}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-400">
                    Source: {ipo.sourceName || 'Exchange Filings'}
                  </span>
                  {ipo.officialLink && (
                    <a
                      href={ipo.officialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline font-semibold flex items-center space-x-1"
                    >
                      <span>Prospectus</span>
                      <ExternalLink className="w-3 h-3" />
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

