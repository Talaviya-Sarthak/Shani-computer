import React from 'react';
import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export const PublicTopBar: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-tr from-blue-700 via-indigo-600 to-blue-500 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
            SC
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
              {language === 'gu' ? 'શનિ કોમ્પ્યુટર' : 'Shani Computer'}
            </h1>
            <p className="text-xs font-semibold text-slate-500 tracking-wide">
              {language === 'gu' ? 'ગુજરાતનું ડિજિટલ ઇન્ફર્મેશન પોર્ટલ' : "Gujarat's Digital Information & Services Hub"}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setLanguage(language === 'gu' ? 'en' : 'gu')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-700 transition shadow-sm"
            title="Switch Language"
          >
            <Globe className="w-4 h-4 text-blue-600" />
            <span>{language === 'gu' ? 'English' : 'ગુજરાતી'}</span>
          </button>
          <Link to="/admin/login" className="text-xs font-medium text-slate-500 hover:text-blue-600 px-2 py-1 rounded transition">
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
};
