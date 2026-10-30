import React from 'react';
import { Monitor, CheckCircle, Shield, Award, Users, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export const AboutPage: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl text-center space-y-4">
        <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">
          {language === 'gu' ? 'અમારા વિશે જાણો' : 'About Shani Computer'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black">
          {language === 'gu' ? 'શનિ કમ્પ્યુટર વિઝન અને મિશન' : "Gujarat's Trusted Digital Portal"}
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          {language === 'gu'
            ? 'ગુજરાતના દરેક નાગરિક, વિદ્યાર્થી અને નોકરી વાંચ્છુ સુધી સચોટ સરકારી માહિતી અને વિશ્વસનીય કમ્પ્યુટર સેવાઓ પહોંચાડવાનો અમારો સંકલ્પ છે.'
            : 'Empowering the people of Gujarat with transparent recruitment updates, citizen schemes, CCC learning tools, and dependable IT solutions.'}
        </p>
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-bold">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            {language === 'gu' ? 'અમારો હેતુ (Objective)' : 'Our Mission'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {language === 'gu'
              ? 'ગુજરાતના વિદ્યાર્થીઓ અને બેરોજગાર યુવાનોને ભરતીની માહિતી મેળવવા માટે અલગ-અલગ વેબસાઇટ્સ શોધવી ન પડે, તે માટે તમામ સત્તાવાર માહિતી એક જ સ્થળે વિનામૂલ્યે ઉપલબ્ધ કરાવવી.'
              : 'To eliminate digital barriers for job seekers, students, and citizens across Gujarat by organizing verified government updates in one accessible platform.'}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            {language === 'gu' ? 'કમ્પ્યુટર ક્ષેત્રે વિશ્વસનીયતા' : 'IT & Hardware Excellence'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {language === 'gu'
              ? 'લેપટોપ અને ડેસ્કટોપ રિપેરિંગ, એસએસડી સ્પીડ અપગ્રેડેશન અને ગુણવત્તાયુક્ત એક્સેસરીઝ વાજબી ભાવે ઉપલબ્ધ કરાવીને ગ્રાહકોનો અતૂટ વિશ્વાસ પ્રાપ્ત કરવો.'
              : 'Delivering top-grade computer repair, hardware upgrades, and genuine computer accessories with guaranteed customer satisfaction and honest pricing.'}
          </p>
        </div>
      </div>

      {/* Transparency Note */}
      <div className="bg-blue-50 rounded-3xl p-8 border border-blue-200 text-slate-800 space-y-3">
        <h3 className="text-lg font-bold text-blue-900 flex items-center space-x-2">
          <CheckCircle className="w-5 h-5 text-blue-600" />
          <span>{language === 'gu' ? 'પારદર્શિતા અને ચોક્કસતા' : 'Accuracy & Verification'}</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {language === 'gu'
            ? 'શનિ કમ્પ્યુટર પોર્ટલ પર મૂકવામાં આવતી તમામ સરકારી ભરતી અને યોજનાઓની વિગતો સંબંધિત વિભાગના સત્તાવાર પરિપત્રો અને ગેઝેટ આધારિત હોય છે. અમે કોઈપણ પ્રકારની ખોટી કે ભ્રામક માહિતી પ્રકાશિત કરતા નથી.'
            : 'All recruitment circulars, exam notices, and scheme details published on Shani Computer are cross-referenced with official state gazettes and department announcements.'}
        </p>
      </div>
    </div>
  );
};

