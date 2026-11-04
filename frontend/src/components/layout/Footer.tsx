import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Monitor,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ShieldAlert,
  Globe,
  ExternalLink,
  Download,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { DynamicPage } from '../../types';
import { SocialLinks } from '../public/SocialLinks';

export const Footer: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [pages, setPages] = useState<DynamicPage[]>([]);
  const [contact, setContact] = useState<any>(null);

  useEffect(() => {
    api.get('/pages').then((r) => { if (r.data.success) setPages(r.data.data.filter((p: DynamicPage) => p.isPublished)); }).catch(() => {});
    api.get('/settings/business_profile').then((r) => { if (r.data.success) setContact(r.data.data); }).catch(() => {});
  }, []);

  const phone = contact?.phone ?? '+91 95376 94791';
  const whatsapp = contact?.whatsapp ?? '919537694791';
  const email = contact?.email ?? 'info@shanicomputer.com';
  const addressEn = contact?.addressEn ?? 'Shop No. 4, Shani Complex, Near Bus Station, Gujarat, India';
  const addressGu = contact?.addressGu ?? 'દુકાન નં. ૪, શનિ કોમ્પ્લેક્સ, બસ સ્ટેશન પાસે, ગુજરાત, ભારત';
  const hoursEn = contact?.businessHoursEn ?? 'Mon - Sat: 9:00 AM - 8:30 PM';
  const hoursGu = contact?.businessHoursGu ?? 'સોમ - શનિ: ૯:૦૦ AM - ૮:૩૦ PM';

  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: About Shani Computer */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                <Monitor className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                {language === 'gu' ? 'શનિ કમ્પ્યુટર' : 'SHANI COMPUTER'}
              </span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'gu'
                ? 'ગુજરાતના નાગરિકો, વિદ્યાર્થીઓ અને નોકરી વાંચ્છુઓ માટે એકમાત્ર વિશ્વસનીય ડિજિટલ માર્ગદર્શન અને પ્રોફેશનલ કમ્પ્યુટર સર્વિસ સેન્ટર.'
                : "Gujarat's trusted centralized digital information portal and professional computer hardware, laptop repair and IT services hub."}
            </p>

            <div className="pt-2">
              <a
                href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20Shani%20Computer`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-emerald-900/40 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{language === 'gu' ? 'વોટ્સએપ પર વાત કરો' : 'Chat on WhatsApp'}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-l-4 border-blue-500 pl-2.5">
              {language === 'gu' ? 'મુખ્ય વિભાગો' : 'Key Categories'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/jobs/govt" className="hover:text-blue-400 transition-colors">
                  {t('nav.govt_jobs')}
                </Link>
              </li>
              <li>
                <Link to="/government/schemes" className="hover:text-blue-400 transition-colors">
                  {t('nav.govt_schemes')}
                </Link>
              </li>
              <li>
                <Link to="/government/services" className="hover:text-blue-400 transition-colors">
                  {t('nav.govt_services')}
                </Link>
              </li>
              <li>
                <Link to="/education/ccc" className="hover:text-blue-400 transition-colors">
                  {t('nav.ccc_resources')}
                </Link>
              </li>
              <li>
                <Link to="/education/universities" className="hover:text-blue-400 transition-colors">
                  {t('nav.universities')}
                </Link>
              </li>
              <li>
                <Link to="/ipo" className="hover:text-blue-400 transition-colors">
                  {t('nav.ipo')}
                </Link>
              </li>
              <li>
                <Link to="/property" className="hover:text-blue-400 transition-colors">
                  {t('nav.property')}
                </Link>
              </li>
              <li>
                <Link to="/install" className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors">
                  <Download className="h-3.5 w-3.5" />
                  {language === 'gu' ? 'એપ ઇન્સ્ટોલ કરો' : 'Install App'}
                </Link>
              </li>
            </ul>
          </div>


          {/* Col 3: Dynamic Pages */}
          {pages.length > 0 && (
            <div>
              <h4 className="text-white font-bold text-base mb-4 border-l-4 border-purple-500 pl-2.5">
                {language === 'gu' ? 'માહિતી પૃષ્ઠો' : 'Info Pages'}
              </h4>
              <ul className="space-y-2 text-sm">
                {pages.map((p) => (
                  <li key={p.id}>
                    <Link to={`/p/${p.slug}`} className="hover:text-blue-400 transition-colors">
                      {language === 'gu' ? p.titleGu : p.titleEn}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Col 4: Contact & Hours */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base mb-4 border-l-4 border-amber-500 pl-2.5">
              {language === 'gu' ? 'સંપર્ક અને સરનામું' : 'Contact & Location'}
            </h4>
            <div className="flex items-start space-x-2.5 text-sm text-slate-400">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <span>{language === 'gu' ? addressGu : addressEn}</span>
            </div>
            <div className="flex items-center space-x-2.5 text-sm text-slate-400">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{phone}</span>
            </div>
            <div className="flex items-center space-x-2.5 text-sm text-slate-400">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <span>{email}</span>
            </div>
            <div className="flex items-start space-x-2.5 text-sm text-slate-400">
              <Clock className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <span>{language === 'gu' ? hoursGu : hoursEn}</span>
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <h5 className="text-white font-bold text-xs mb-2">{language === 'gu' ? 'સોશિયલ' : 'Follow Us'}</h5>
              <SocialLinks />
            </div>
          </div>
        </div>

        {/* Disclaimer box as strictly required */}
        <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 flex items-start space-x-3 mb-8 text-xs text-slate-300 leading-relaxed">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p>{t('common.disclaimer')}</p>
        </div>

        {/* Bottom copyright & language switcher */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>
            © {new Date().getFullYear()} Shani Computer (શનિ કમ્પ્યુટર). All rights reserved.
          </p>

          <div className="flex items-center space-x-4">
            <Link to="/about" className="hover:text-slate-300 transition-colors">
              {t('nav.about')}
            </Link>
            <Link to="/contact" className="hover:text-slate-300 transition-colors">
              {t('nav.contact')}
            </Link>
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 hover:text-white transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>{language === 'gu' ? 'English Version' : 'ગુજરાતી આવૃત્તિ'}</span>
            </button>
            <Link to="/admin/login" className="hover:text-slate-300 transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
