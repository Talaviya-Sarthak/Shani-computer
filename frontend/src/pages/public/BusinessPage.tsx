import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Monitor,
  Laptop,
  Cpu,
  ShieldCheck,
  Printer,
  Wrench,
  MessageCircle,
  Phone,
  Clock,
  MapPin,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { BusinessService, Product } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';

export const BusinessPage: React.FC<{ initialTab?: 'services' | 'products' }> = ({
  initialTab = 'services',
}) => {
  const { language, t, getField } = useLanguage();
  const [activeTab, setActiveTab] = useState<'services' | 'products'>(initialTab);

  const [services, setServices] = useState<BusinessService[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [contactInfo, setContactInfo] = useState({
    phone: '+91 95376 94791',
    businessHoursEn: '9:00 AM - 8:30 PM (Mon-Sat)',
    addressEn: 'Shop No. 4, Shani Complex, Gujarat',
  });

  useEffect(() => {
    api.get('/settings/business_profile').then((res) => {
      if (res.data.success && res.data.data?.value) {
        const v = res.data.data.value;
        setContactInfo({
          phone: v.phone || contactInfo.phone,
          businessHoursEn: v.businessHoursEn || contactInfo.businessHoursEn,
          addressEn: v.addressEn || contactInfo.addressEn,
        });
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        if (activeTab === 'services') {
          const res = await api.get('/business/services');
          if (res.data.success) setServices(res.data.data);
        } else {
          const res = await api.get('/business/products?limit=24');
          if (res.data.success) setProducts(res.data.data.items);
        }
      } catch (err) {
        console.error('Error fetching business info:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTab]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Business Identity Hero Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              {language === 'gu' ? 'ગુજરાતનું વિશ્વસનીય આઈટી સેન્ટર' : 'Gujarat Premier IT Centre'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black">
              {language === 'gu' ? 'શનિ કમ્પ્યુટર' : 'SHANI COMPUTER'}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {language === 'gu'
                ? 'પ્રોફેશનલ લેપટોપ અને ડેસ્કટોપ રિપેરિંગ, એસએસડી-રેમ સ્પીડ અપગ્રેડ, ઓરીજીનલ વિન્ડોઝ સેટઅપ તેમજ આઈટી પ્રોડક્ટ્સ કેટલોગ.'
                : 'Chip-level motherboard repair, SSD/RAM upgrades, software installation, printer servicing, and computer accessories with warranty.'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 text-xs space-y-2.5 max-w-xs w-full">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold">
              <Phone className="w-4 h-4" />
              <span>{contactInfo.phone}</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300">
              <Clock className="w-4 h-4 text-purple-400" />
              <span>{contactInfo.businessHoursEn}</span>
            </div>
            <div className="flex items-start space-x-2 text-slate-300">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{contactInfo.addressEn}</span>
            </div>
          </div>
        </div>

        {/* Tab switchers */}
        <div className="flex space-x-3 pt-4 border-t border-white/10">
          <button
            onClick={() => setActiveTab('services')}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'services'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                : 'bg-white/10 text-white hover:bg-white/20'
              }`}
          >
            {language === 'gu' ? 'કમ્પ્યુટર સર્વિસિસ' : 'Repair & IT Services'}
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'products'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                : 'bg-white/10 text-white hover:bg-white/20'
              }`}
          >
            {language === 'gu' ? 'પ્રોડક્ટ્સ કેટલોગ' : 'Product Catalogue'}
          </button>
        </div>
      </div>

      {/* Services List */}
      {loading ? (
        <Spinner />
      ) : activeTab === 'services' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((svc) => (
            <div
              key={svc.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    <Laptop className="w-6 h-6" />
                  </div>
                  {svc.estimatedTime && (
                    <span className="text-xs bg-slate-100 text-slate-700 font-bold px-3 py-1 rounded-full flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{svc.estimatedTime}</span>
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-slate-900">{getField(svc, 'title')}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{getField(svc, 'description')}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={`https://wa.me/919537694791?text=${encodeURIComponent(
                    `Hello Shani Computer, I want to enquire about: ${getField(svc, 'title')}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center space-x-2 transition-colors shadow-md shadow-emerald-600/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{language === 'gu' ? 'વોટ્સએપ પર પૂછપરછ' : 'WhatsApp Enquiry'}</span>
                </a>

                <Link
                  to="/contact"
                  className="text-xs font-bold text-slate-700 hover:text-blue-600 flex items-center space-x-1"
                >
                  <span>{language === 'gu' ? 'સેવા બુક કરો' : 'Book Service'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Products Catalogue */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant={prod.availability === 'IN_STOCK' ? 'success' : 'neutral'}>
                    {prod.availability.replace('_', ' ')}
                  </Badge>
                  {prod.price && (
                    <span className="text-base font-black text-slate-900">
                      ₹{prod.price.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 text-base line-clamp-2">
                  {getField(prod, 'name')}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {getField(prod, 'description')}
                </p>
              </div>

              <div className="p-5 pt-0">
                <a
                  href={`https://wa.me/919537694791?text=${encodeURIComponent(
                    `Hello Shani Computer, I want to enquire about product: ${getField(prod, 'name')}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>{language === 'gu' ? 'કિંમત અને ખરીદી માટે પૂછો' : 'Enquire on WhatsApp'}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
