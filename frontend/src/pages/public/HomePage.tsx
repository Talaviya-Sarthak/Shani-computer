import React from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  Landmark,
  MailCheck,
  Award,
  GraduationCap,
  Sparkles,
  MessageCircle,
  Star,
  Users,
  Share2,
  Search,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { HomeSlideshow } from '../../components/public/HomeSlideshow';
import { ShopStatus } from '../../components/public/ShopStatus';
import { GoogleReviews } from '../../components/public/GoogleReviews';
import { SocialLinks } from '../../components/public/SocialLinks';
import { TeamSection } from '../../components/public/TeamSection';

export const HomePage: React.FC = () => {
  const { language, t } = useLanguage();

  // The 7 Main Service Categories requested
  const categories = [
    {
      id: 'govt-job',
      titleEn: 'Govt Job',
      titleGu: 'સરકારી ભરતી',
      descriptionEn: 'GPSC, GSSSB, Police, Teacher & all Gujarat govt recruitment',
      descriptionGu: 'જીપીએસસી, ગૌણ સેવા, પોલીસ ભરતી અને સરકારી નોકરીઓ',
      path: '/jobs/govt',
      icon: Briefcase,
      badge: 'Recruitment',
      color: 'from-blue-600 to-indigo-700',
      bgSoft: 'bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-500',
    },
    {
      id: 'private-job',
      titleEn: 'Private Job',
      titleGu: 'પ્રાઈવેટ નોકરી',
      descriptionEn: 'Local Gujarat private jobs, computer operators & IT openings',
      descriptionGu: 'ગુજરાતમાં ખાનગી નોકરીઓ અને ઓફિસ સ્ટાફ ભરતી',
      path: '/jobs/private',
      icon: Building2,
      badge: 'Careers',
      color: 'from-teal-600 to-emerald-700',
      bgSoft: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-500',
    },
    {
      id: 'govt-scheme',
      titleEn: 'Govt. Scheme',
      titleGu: 'સરકારી યોજના',
      descriptionEn: 'Gujarat welfare schemes, subsidies, citizen benefits & portals',
      descriptionGu: 'રાજ્ય સરકારની કલ્યાણકારી યોજનાઓ અને લાભાર્થી સહાય',
      path: '/government/schemes',
      icon: Landmark,
      badge: 'Yojana',
      color: 'from-amber-600 to-orange-700',
      bgSoft: 'bg-amber-50 text-amber-700 border-amber-200 hover:border-amber-500',
    },
    {
      id: 'call-letter',
      titleEn: 'Call Letter',
      titleGu: 'કોલ લેટર (Offer Letter)',
      descriptionEn: 'Download admit cards, interview call letters & exam entry slips',
      descriptionGu: 'પરીક્ષા પ્રવેશ પત્ર, કોલ લેટર અને હોલ ટિકિટ ડાઉનલોડ',
      path: '/call-letters',
      icon: MailCheck,
      badge: 'Admit Card',
      color: 'from-purple-600 to-indigo-800',
      bgSoft: 'bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-500',
    },
    {
      id: 'result',
      titleEn: 'Result',
      titleGu: 'પરિણામ (Results)',
      descriptionEn: 'Check recruitment exam results, merit lists & answer keys',
      descriptionGu: 'સ્પર્ધાત્મક પરીક્ષાઓના પરિણામ, મેરિટ લિસ્ટ અને પરિપત્રો',
      path: '/results',
      icon: Award,
      badge: 'Published',
      color: 'from-rose-600 to-pink-700',
      bgSoft: 'bg-rose-50 text-rose-700 border-rose-200 hover:border-rose-500',
    },
    {
      id: 'admission',
      titleEn: 'Admission',
      titleGu: 'પ્રવેશ (Admissions)',
      descriptionEn: 'Gujarat college, university, ITI & diploma admissions',
      descriptionGu: 'કોલેજ, યુનિવર્સિટી, આઈટીઆઈ અને ડિપ્લોમા એડમિશન',
      path: '/admissions',
      icon: GraduationCap,
      badge: 'Education',
      color: 'from-cyan-600 to-blue-700',
      bgSoft: 'bg-cyan-50 text-cyan-700 border-cyan-200 hover:border-cyan-500',
    },
    {
      id: 'scholarship',
      titleEn: 'Scholarship',
      titleGu: 'શિષ્યવૃત્તિ (Scholarships)',
      descriptionEn: 'MYSY, Digital Gujarat scholarships & education grants',
      descriptionGu: 'મુખ્યમંત્રી યુવા સ્વાવલંબન (MYSY) અને ડિજિટલ ગુજરાત સ્કોલરશીપ',
      path: '/scholarships',
      icon: Sparkles,
      badge: 'Financial Aid',
      color: 'from-emerald-600 to-green-700',
      bgSoft: 'bg-green-50 text-green-700 border-green-200 hover:border-green-500',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12 mt-4 sm:mt-6">
        {/* ========================================================
            B. IMAGE SLIDER (Admin manageable, auto sliding)
           ======================================================== */}
        <section aria-label="Promotional Image Slider">
          <HomeSlideshow />
        </section>

        {/* ========================================================
            C. SHOP STATUS AND WHATSAPP (Preserved exactly as they are)
           ======================================================== */}
        <section aria-label="Shop Status and WhatsApp">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {/* Live Shop Status & Hours */}
            <div className="md:col-span-2 h-full">
              <ShopStatus />
            </div>

            {/* WhatsApp Chat Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-green-50 p-6 shadow-sm">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>WhatsApp Support</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {language === 'gu' ? 'અમારો વોટ્સએપ સંપર્ક' : 'Chat with us on WhatsApp'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {language === 'gu'
                    ? 'ફોર્મ ભરવા, કમ્પ્યુટર રીપેરીંગ, ઓનલાઈન અરજી અથવા કોઈપણ પૂછપરછ માટે સીધો સંપર્ક કરો.'
                    : 'Get fast assistance for online applications, computer services, and instant support.'}
                </p>
                <div className="text-sm font-semibold text-slate-800 mb-4">
                  📱 +91 98250 12345
                </div>
              </div>

              <a
                href="https://wa.me/919825012345?text=Hello%20Shani%20Computer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>
                  {language === 'gu' ? 'વોટ્સએપ પર મેસેજ કરો' : 'Message on WhatsApp'}
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ========================================================
            D. MAIN 7 SERVICE CATEGORIES (Clickable cards/buttons)
           ======================================================== */}
        <section aria-label="Main Service Categories" className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {language === 'gu' ? 'મુખ્ય સેવાઓ અને પોર્ટલ' : 'Main Portals & Services'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {language === 'gu' ? 'મુખ્ય કેટેગરી' : 'Service Categories'}
              </h2>
            </div>
            <span className="hidden sm:inline-block text-xs text-slate-500">
              {language === 'gu' ? 'વિભાગ પસંદ કરો' : 'Select a service'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.id}
                  to={cat.path}
                  className={`group relative flex flex-col justify-between p-5 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-all hover:-translate-y-1 ${cat.bgSoft}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${cat.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white/80 border border-slate-200 shadow-xs">
                        {cat.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {language === 'gu' ? cat.titleGu : cat.titleEn}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {language === 'gu' ? cat.descriptionGu : cat.descriptionEn}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                    <span>{language === 'gu' ? 'જુઓ' : 'Explore'}</span>
                    <span className="transform group-hover:translate-x-1 transition-transform">
                      &rarr;
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ========================================================
            E. OTHER SECTIONS (Manageable via admin)
            1. Review on Google
            2. Social Pages
            3. About Our Team
           ======================================================== */}
        <section aria-label="Customer Reviews and Social Links" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 1. Review on Google */}
            <div className="lg:col-span-2">
              <GoogleReviews />
            </div>

            {/* 2. Social Pages */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-blue-600 mb-2">
                  <Share2 className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {language === 'gu' ? 'સોશિયલ મીડિયા' : 'Social Channels'}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {language === 'gu' ? 'અમારા સોશિયલ પેજ' : 'Follow Our Pages'}
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  {language === 'gu'
                    ? 'નવી ભરતી, યોજના અને જાહેરાતની અપડેટ ઝડપથી મેળવવા અમારા સોશિયલ મીડિયા પેજને ફોલો કરો.'
                    : 'Connect with us on social media for regular recruitment updates and notifications.'}
                </p>
              </div>
              <div className="pt-2">
                <SocialLinks />
              </div>
            </div>
          </div>

          {/* 3. About Our Team */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 text-indigo-600 mb-1">
                  <Users className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {language === 'gu' ? 'અમારી ટીમ' : 'Our Team'}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  {language === 'gu' ? 'શનિ કોમ્પ્યુટર ટીમ' : 'About Our Team'}
                </h2>
              </div>
              <Link
                to="/about"
                className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors"
              >
                {language === 'gu' ? 'વધુ જાણો ' : 'Learn More'}
              </Link>
            </div>
            <TeamSection />
          </div>
        </section>
      </div>
    </div>
  );
};
