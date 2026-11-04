import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Landmark,
  GraduationCap,
  Monitor,
  TrendingUp,
  Building,
  ArrowRight,
  Calendar,
  MapPin,
  CheckCircle,
  Download,
  MessageCircle,
  Search,
  FileText,
  Clock,
  Sparkles,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import {
  GovernmentJob,
  GovernmentScheme,
  EducationalResource,
  Product,
  Article,
  IpoRecord,
  Property,
} from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';
import { HomeSlideshow } from '../../components/public/HomeSlideshow';
import { ShopStatus } from '../../components/public/ShopStatus';
import { GoogleReviews } from '../../components/public/GoogleReviews';
import { ScholarshipSection } from '../../components/public/ScholarshipSection';
import { TeamSection } from '../../components/public/TeamSection';

export const HomePage: React.FC = () => {
  const { language, t, getField } = useLanguage();

  const [govtJobs, setGovtJobs] = useState<GovernmentJob[]>([]);
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([]);
  const [eduResources, setEduResources] = useState<EducationalResource[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [ipos, setIpos] = useState<IpoRecord[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [
          jobsRes,
          schemesRes,
          eduRes,
          prodRes,
          artRes,
          ipoRes,
          propRes,
        ] = await Promise.all([
          api.get('/jobs/govt?limit=6&status=active'),
          api.get('/government/schemes?limit=4'),
          api.get('/education/resources?limit=4'),
          api.get('/business/products?limit=4'),
          api.get('/articles?limit=3'),
          api.get('/ipo'),
          api.get('/properties?limit=3'),
        ]);

        if (jobsRes.data.success) setGovtJobs(jobsRes.data.data.items);
        if (schemesRes.data.success) setSchemes(schemesRes.data.data.items);
        if (eduRes.data.success) setEduResources(eduRes.data.data.items);
        if (prodRes.data.success) setProducts(prodRes.data.data.items);
        if (artRes.data.success) setArticles(artRes.data.data.items);
        if (ipoRes.data.success) setIpos(ipoRes.data.data.slice(0, 4));
        if (propRes.data.success) setProperties(propRes.data.data.items);
      } catch (err) {
        console.error('Failed to load home page data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) return <Spinner fullPage />;
  return (
    <div className="space-y-12 pb-12 sm:space-y-16">
      {/* Homepage Slideshow */}
      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6">
        <HomeSlideshow />
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 px-4 py-16 text-white sm:px-6 sm:py-24">
        {/* Background Decorative patterns */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 text-blue-300 border border-blue-400/30 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>
              {language === 'gu'
                ? 'ગુજરાતનું અગ્રણી ડિજિટલ પોર્ટલ'
                : "Gujarat's All-in-One Information & Services Hub"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto font-sans">
            {language === 'gu' ? (
              <>
                સરકારી ભરતી, યોજનાઓ, શિક્ષણ અને{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400">
                  કમ્પ્યુટર સેવાઓ
                </span>
              </>
            ) : (
              <>
                Government Jobs, Schemes, Education &{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400">
                  IT Solutions
                </span>
              </>
            )}
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {language === 'gu'
              ? 'જીપીએસસી, ગૌણ સેવા, પોલીસ ભરતી, વિદ્યાર્થી શિષ્યવૃત્તિ, સીસીસી મટીરીયલ અને શનિ કમ્પ્યુટર હાર્ડવેર સર્વિસિસ એક જ પ્લેટફોર્મ પર.'
              : 'GPSC, GSSSB, Police recruitments, MYSY scholarships, CCC study material, IPO updates and professional computer repairs all in one place.'}
          </p>

          {/* Search Trigger */}
          <div className="max-w-2xl mx-auto pt-4">
            <Link
              to="/search"
              className="flex items-center bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-2xl p-3 sm:p-4 shadow-2xl backdrop-blur-md transition-all group"
            >
              <Search className="w-6 h-6 text-blue-400 ml-2 mr-3 group-hover:scale-110 transition-transform" />
              <span className="text-slate-300 text-sm sm:text-base text-left flex-1">
                {t('common.search_placeholder')}
              </span>
              <span className="bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
                {t('common.search')}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Shop Status Widget */}
      <section className="relative z-20 mx-auto -mt-20 max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
          <div className="h-full"><ShopStatus /></div>
          <div className="h-full"><GoogleReviews /></div>
          <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-2">Contact Shani Computer</h3>
            <p className="text-sm text-slate-600 mb-3">Professional computer repair and IT services</p>
            <a href="https://wa.me/919537694791" target="_blank" rel="noopener noreferrer"
              className="mt-auto inline-flex w-fit items-center space-x-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-green-600">
              <MessageCircle className="w-4 h-4" /><span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Quick Access Categories */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {[
            {
              titleEn: 'Govt Jobs',
              titleGu: 'સરકારી ભરતી',
              icon: Briefcase,
              link: '/jobs/govt',
              color: 'from-blue-600 to-blue-700',
            },
            {
              titleEn: 'Govt Schemes',
              titleGu: 'સરકારી યોજનાઓ',
              icon: Landmark,
              link: '/government/schemes',
              color: 'from-emerald-600 to-emerald-700',
            },
            {
              titleEn: 'CCC Material',
              titleGu: 'સીસીસી મટીરીયલ',
              icon: GraduationCap,
              link: '/education/ccc',
              color: 'from-amber-600 to-amber-700',
            },
            {
              titleEn: 'Computer Services',
              titleGu: 'કમ્પ્યુટર રિપેરિંગ',
              icon: Monitor,
              link: '/business/services',
              color: 'from-purple-600 to-purple-700',
            },
            {
              titleEn: 'IPO Updates',
              titleGu: 'આઈપીઓ અપડેટ્સ',
              icon: TrendingUp,
              link: '/ipo',
              color: 'from-rose-600 to-rose-700',
            },
            {
              titleEn: 'Gujarat Property',
              titleGu: 'પ્રોપર્ટી લિસ્ટિંગ',
              icon: Building,
              link: '/property',
              color: 'from-cyan-600 to-cyan-700',
            },
          ].map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Link
                key={idx}
                to={cat.link}
                className="group flex min-h-32 flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:bg-slate-50 hover:shadow-lg"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${cat.color} flex items-center justify-center text-white mb-2.5 shadow-sm group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <span className="font-bold text-xs sm:text-sm text-slate-800">
                  {language === 'gu' ? cat.titleGu : cat.titleEn}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Latest Government Jobs Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Briefcase className="w-4 h-4" />
              <span>{language === 'gu' ? 'તાજેતરની સરકારી જાહેરાતો' : 'Recruitment Notifications'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {t('nav.govt_jobs')}
            </h2>
          </div>
          <Link
            to="/jobs/govt"
            className="flex items-center space-x-1 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors"
          >
            <span>{t('common.view_all')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {govtJobs.length === 0 && !loading ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500">
            {t('common.no_records')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {govtJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md">
                      {getField(job, 'organization')}
                    </span>
                    {job.isFeatured && (
                      <Badge variant="warning">{t('common.featured')}</Badge>
                    )}
                  </div>

                  <Link to={`/jobs/govt/${job.slug}`}>
                    <h3 className="font-bold text-slate-900 text-base line-clamp-2 hover:text-blue-600 transition-colors">
                      {getField(job, 'title')}
                    </h3>
                  </Link>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <p className="flex items-center space-x-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">
                        <strong>{language === 'gu' ? 'લાયકાત:' : 'Qual:'}</strong>{' '}
                        {getField(job, 'qualification')}
                      </span>
                    </p>
                    {job.endDate && (
                      <p className="flex items-center space-x-1.5 text-rose-600 font-semibold">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {language === 'gu' ? 'છેલ્લી તારીખ:' : 'Last Date:'}{' '}
                          {new Date(job.endDate).toLocaleDateString('en-GB')}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/jobs/govt/${job.slug}`}
                    className="text-xs font-bold text-slate-700 hover:text-blue-600 flex items-center space-x-1"
                  >
                    <span>{t('common.read_more')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {job.applyUrl && (
                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {t('common.apply_now')}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Government Schemes & Services Banner */}
      <section className="bg-slate-100 py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <div className="flex items-center space-x-2 text-emerald-600 text-xs font-bold uppercase tracking-wider mb-1">
                <Landmark className="w-4 h-4" />
                <span>{language === 'gu' ? 'ગુજરાત સરકારની લોક કલ્યાણકારી યોજનાઓ' : 'Gujarat Government Welfare'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {t('nav.govt_schemes')}
              </h2>
            </div>
            <Link
              to="/government/schemes"
              className="flex items-center space-x-1 text-sm font-bold text-emerald-600 hover:text-emerald-800 transition-colors"
            >
              <span>{t('common.view_all')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {schemes.map((scheme) => (
              <Link
                key={scheme.id}
                to={`/government/schemes/${scheme.slug}`}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-emerald-700 transition-colors line-clamp-2">
                    {getField(scheme, 'title')}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {getField(scheme, 'description')}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span>{language === 'gu' ? 'પાત્રતા અને અરજી પ્રક્રિયા' : 'Eligibility & Process'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Shani Computer Business Services Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-blue-900 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="bg-amber-400 text-slate-900 text-xs font-black uppercase px-3 py-1 rounded-full">
              {language === 'gu' ? 'અમારો મુખ્ય વ્યવસાય' : 'Our Central Business'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              {language === 'gu'
                ? 'શનિ કમ્પ્યુટર હાર્ડવેર અને આઈટી સર્વિસીસ'
                : 'Shani Computer Hardware & IT Solutions'}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {language === 'gu'
                ? 'ડેસ્કટોપ અને લેપટોપ રિપેરિંગ, એસએસડી-રેમ અપગ્રેડ, વિન્ડોઝ ઇન્સ્ટોલેશન, પ્રિન્ટર સર્વિસિસ અને ઓરીજીનલ કમ્પ્યુટર એક્સેસરીઝ.'
                : 'Professional laptop chip-level repair, SSD & RAM performance boosts, Windows setup, data recovery, and computer sales with guaranteed customer satisfaction.'}
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                to="/business/services"
                className="bg-white text-blue-900 hover:bg-slate-100 px-6 py-3 rounded-xl text-sm font-bold shadow-lg transition-colors"
              >
                {language === 'gu' ? 'તમામ સેવાઓ જુઓ' : 'Explore All Services'}
              </Link>
              <a
                href="https://wa.me/919537694791?text=Hello%20Shani%20Computer,%20I%20need%20computer%20service"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-sm font-bold flex items-center space-x-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{language === 'gu' ? 'વોટ્સએપ પર પૂછપરછ' : 'WhatsApp Enquiry'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CCC & Educational Resources Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="flex items-center space-x-2 text-amber-600 text-xs font-bold uppercase tracking-wider mb-1">
              <GraduationCap className="w-4 h-4" />
              <span>{language === 'gu' ? 'વિદ્યાર્થીઓ અને પરીક્ષાર્થીઓ માટે' : 'Student Study Centre'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {t('nav.education')}
            </h2>
          </div>
          <Link
            to="/education/ccc"
            className="flex items-center space-x-1 text-sm font-bold text-amber-600 hover:text-amber-800 transition-colors"
          >
            <span>{t('common.view_all')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {eduResources.map((res) => (
            <div
              key={res.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold mb-3">
                  <FileText className="w-5 h-5" />
                </div>
                <Badge variant="neutral" className="mb-2">
                  {res.subcategory}
                </Badge>
                <h3 className="font-bold text-slate-900 text-base mb-2 line-clamp-2">
                  {getField(res, 'title')}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {getField(res, 'description')}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                {res.fileUrl ? (
                  <a
                    href={res.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs bg-amber-500 hover:bg-amber-600 text-white font-semibold px-3 py-1.5 rounded-lg flex items-center space-x-1 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </a>
                ) : (
                  <Link
                    to="/education/ccc"
                    className="text-xs text-blue-600 font-semibold"
                  >
                    {t('common.read_more')}
                  </Link>
                )}
                <span className="text-[11px] text-slate-400 font-medium">
                  {res.language}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Featured Scholarships */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="flex items-center space-x-2 text-amber-600 text-xs font-bold uppercase tracking-wider mb-1">
              <GraduationCap className="w-4 h-4" />
              <span>Scholarship Opportunities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {language === 'gu' ? 'શિષ્યવૃત્તિ' : 'Scholarships'}
            </h2>
          </div>
          <Link to="/government/schemes" className="flex items-center space-x-1 text-sm font-bold text-amber-600 hover:text-amber-800 transition-colors">
            <span>View All</span><ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <ScholarshipSection />
      </section>

      {/* 8. About Our Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Users className="w-4 h-4" />
              <span>{language === 'gu' ? 'અમારી ટીમ' : 'About Our Team'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {language === 'gu' ? 'શનિ કમ્પ્યુટર ટીમ' : 'Meet Our Team'}
            </h2>
          </div>
          <Link to="/about" className="flex items-center space-x-1 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
            <span>{language === 'gu' ? 'વધુ જાણો' : 'Learn More'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <TeamSection />
      </section>

      {/* 9. Inspire Stories & Tech News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="flex items-center space-x-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
              <FileText className="w-4 h-4" />
              <span>{language === 'gu' ? 'માહિતી સભર લેખો' : 'Inspire Stories & Articles'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {t('nav.articles')}
            </h2>
          </div>
          <Link
            to="/articles"
            className="flex items-center space-x-1 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            <span>{t('common.view_all')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((art) => (
            <Link
              key={art.id}
              to={`/articles/${art.slug}`}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>{art.authorName}</span>
                  <span>{new Date(art.publishedAt).toLocaleDateString('en-GB')}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                  {getField(art, 'title')}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {getField(art, 'summary')}
                </p>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between text-xs font-bold text-indigo-600">
                <span>{t('common.read_more')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
