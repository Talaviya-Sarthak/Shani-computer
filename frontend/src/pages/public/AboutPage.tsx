import React from 'react';
import { CheckCircle, Shield, Award, Users } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { TeamSection } from '../../components/public/TeamSection';

export const AboutPage: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12 sm:space-y-16">
      {/* Header */}
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 rounded-3xl px-6 py-12 sm:px-12 sm:py-16 text-white shadow-xl text-center">
        <div className="absolute -top-24 -right-20 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative space-y-5">
        <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-300">
          {language === 'gu' ? 'અમારા વિશે જાણો' : 'About Shani Computer'}
        </span>
        <h1 className="mx-auto max-w-4xl text-3xl font-black leading-tight sm:text-5xl">
          {language === 'gu' ? 'શનિ કમ્પ્યુટર વિઝન અને મિશન' : "Gujarat's Trusted Digital Portal"}
        </h1>
        <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          {language === 'gu'
            ? 'ગુજરાતના દરેક નાગરિક, વિદ્યાર્થી અને નોકરી વાંચ્છુ સુધી સચોટ સરકારી માહિતી અને વિશ્વસનીય કમ્પ્યુટર સેવાઓ પહોંચાડવાનો અમારો સંકલ્પ છે.'
            : 'Empowering the people of Gujarat with transparent recruitment updates, citizen schemes, CCC learning tools, and dependable IT solutions.'}
        </p>
        </div>
      </header>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex h-full flex-col space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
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

        <div className="flex h-full flex-col space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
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

      {/* Team Section */}
      <section className="space-y-7">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
          <div className="mb-2 flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-blue-600">
          <Users className="w-4 h-4" />
          <span>{language === 'gu' ? 'અમારી ટીમ' : 'Our Team'}</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
          {language === 'gu' ? 'શનિ કમ્પ્યુટર ટીમ' : 'Meet the Team'}
          </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-500">
            {language === 'gu'
              ? 'અમારા અનુભવી અને સમર્પિત લોકો તમને વિશ્વસનીય સેવા આપવા માટે સાથે મળીને કામ કરે છે.'
              : 'A dedicated team working together to provide reliable digital guidance and computer services.'}
          </p>
        </div>
        <TeamSection />
      </section>

      {/* Transparency Note */}
      <div className="space-y-3 rounded-3xl border border-blue-200 bg-blue-50 p-6 text-slate-800 sm:p-8">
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
