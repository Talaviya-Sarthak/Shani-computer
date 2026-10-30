import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
  getField: <T extends Record<string, any>>(item: T | null | undefined, fieldPrefix: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  gu: {
    // Navigation
    'nav.home': 'મુખ્ય પૃષ્ઠ',
    'nav.jobs': 'નોકરી અને કારકિર્દી',
    'nav.govt_jobs': 'સરકારી ભરતી',
    'nav.private_jobs': 'પ્રાઈવેટ જોબ્સ',
    'nav.career_updates': 'પરિણામ / કોલ લેટર',
    'nav.services': 'સરકારી સેવાઓ',
    'nav.govt_services': 'ડિજિટલ સેવાઓ',
    'nav.govt_schemes': 'સરકારી યોજનાઓ',
    'nav.education': 'શિક્ષણ અને સંસાધનો',
    'nav.ccc_resources': 'સીસીસી મટીરીયલ્સ',
    'nav.computer_learning': 'કમ્પ્યુટર શિક્ષણ',
    'nav.universities': 'ગુજરાત યુનિવર્સિટીઓ',
    'nav.newspapers': 'ગુજરાતી સમાચાર પત્રો',
    'nav.business': 'શનિ કમ્પ્યુટર સેવાઓ',
    'nav.repair_services': 'કમ્પ્યુટર રીપેરીંગ',
    'nav.products': 'પ્રોડક્ટ્સ કેટલોગ',
    'nav.information': 'માહિતી અને સમાચાર',
    'nav.articles': 'પ્રેરણાદાયી વાર્તાઓ',
    'nav.ipo_property': 'આઈપીઓ અને પ્રોપર્ટી',
    'nav.ipo': 'આઈપીઓ અપડેટ્સ',
    'nav.property': 'પ્રોપર્ટી લિસ્ટિંગ',
    'nav.about': 'અમારા વિશે',
    'nav.contact': 'સંપર્ક કરો',
    'nav.admin': 'એડમિન પોર્ટલ',

    // Common UI
    'common.search': 'શોધો...',
    'common.search_placeholder': 'સરકારી નોકરી, યોજના, સીસીસી મટીરીયલ, કમ્પ્યુટર રીપેરીંગ...',
    'common.read_more': 'વધુ વાંચો',
    'common.view_all': 'બધું જુઓ',
    'common.apply_now': 'અરજી કરો',
    'common.official_pdf': 'ઓફિશિયલ નોટિફિકેશન (PDF)',
    'common.official_website': 'સત્તાવાર પોર્ટલ',
    'common.download': 'ડાઉનલોડ કરો',
    'common.enquire_whatsapp': 'વોટ્સએપ પૂછપરછ',
    'common.call_us': 'કોલ કરો',
    'common.featured': 'ખાસ જાહેરાત',
    'common.latest': 'તાજેતરની',
    'common.filter': 'ફિલ્ટર',
    'common.all': 'બધા',
    'common.no_records': 'માહિતી ઉપલબ્ધ નથી.',
    'common.fallback_notice': 'આ માહિતી હાલમાં અંગ્રેજી ભાષામાં ઉપલબ્ધ છે.',
    'common.verified': 'ચકાસાયેલ',
    'common.last_updated': 'છેલ્લે અપડેટ',
    'common.disclaimer': 'ડિસ્ક્લેમર: શનિ કમ્પ્યુટર પોર્ટલ સામાન્ય નાગરિકોની સુવિધા માટે માર્ગદર્શક માહિતી અને આઈટી સેવાઓ પૂરી પાડે છે. આ સત્તાવાર સરકારી વેબસાઇટ નથી. સત્તાવાર માહિતી માટે સંબંધિત સરકારી વિભાગની અધિકૃત વેબસાઇટની મુલાકાત લો.',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.jobs': 'Jobs & Career',
    'nav.govt_jobs': 'Government Jobs',
    'nav.private_jobs': 'Private Jobs',
    'nav.career_updates': 'Results & Admit Cards',
    'nav.services': 'Government Services',
    'nav.govt_services': 'Citizen Services',
    'nav.govt_schemes': 'Welfare Schemes',
    'nav.education': 'Education',
    'nav.ccc_resources': 'CCC Resources',
    'nav.computer_learning': 'Computer Learning',
    'nav.universities': 'Gujarat Universities',
    'nav.newspapers': 'Gujarati Newspapers',
    'nav.business': 'Shani Computer',
    'nav.repair_services': 'Computer Services',
    'nav.products': 'Product Catalogue',
    'nav.information': 'Info & News',
    'nav.articles': 'Inspire Stories',
    'nav.ipo_property': 'IPO & Property',
    'nav.ipo': 'IPO Updates',
    'nav.property': 'Property Listings',
    'nav.about': 'About Us',
    'nav.contact': 'Contact Us',
    'nav.admin': 'Admin Portal',

    // Common UI
    'common.search': 'Search...',
    'common.search_placeholder': 'Search Govt Jobs, Schemes, CCC, Computer Services, IPOs...',
    'common.read_more': 'Read More',
    'common.view_all': 'View All',
    'common.apply_now': 'Apply Now',
    'common.official_pdf': 'Official Notification (PDF)',
    'common.official_website': 'Official Portal',
    'common.download': 'Download',
    'common.enquire_whatsapp': 'WhatsApp Enquiry',
    'common.call_us': 'Call Us',
    'common.featured': 'Featured',
    'common.latest': 'Latest',
    'common.filter': 'Filter',
    'common.all': 'All',
    'common.no_records': 'No records found.',
    'common.fallback_notice': 'This content is currently displayed in Gujarati.',
    'common.verified': 'Verified',
    'common.last_updated': 'Last Updated',
    'common.disclaimer': 'Disclaimer: Shani Computer is an independent digital information and IT services provider for the people of Gujarat. We are not a government authority. For official verifications, please refer to government portals.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('shani_language') as Language;
    return saved === 'en' || saved === 'gu' ? saved : 'gu';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('shani_language', lang);
    document.documentElement.lang = lang;
  };

  const toggleLanguage = () => {
    setLanguage(language === 'gu' ? 'en' : 'gu');
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  /**
   * Helper to retrieve bilingual properties like titleEn / titleGu
   * with graceful fallback and null-safety
   */
  const getField = <T extends Record<string, any>>(
    item: T | null | undefined,
    fieldPrefix: string
  ): string => {
    if (!item) return '';

    const suffix = language === 'gu' ? 'Gu' : 'En';
    const fallbackSuffix = language === 'gu' ? 'En' : 'Gu';

    const preferredField = `${fieldPrefix}${suffix}`;
    const fallbackField = `${fieldPrefix}${fallbackSuffix}`;

    if (item[preferredField] && String(item[preferredField]).trim() !== '') {
      return String(item[preferredField]);
    }

    if (item[fallbackField] && String(item[fallbackField]).trim() !== '') {
      return String(item[fallbackField]);
    }

    // Direct field if exists
    if (item[fieldPrefix]) {
      return String(item[fieldPrefix]);
    }

    return '';
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, getField }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

