import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building,
  Home,
  MapPin,
  IndianRupee,
  Phone,
  MessageCircle,
  PlusCircle,
  Search,
  Filter,
  CheckCircle,
  X,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { Property } from '../../types';
import { Badge } from '../../components/common/Badge';

export const PropertyPage: React.FC = () => {
  const { language, t, getField } = useLanguage();
  const [properties, setProperties] = useState<Property[]>([]);
  const [city, setCity] = useState('');
  const [category, setCategory] = useState('');
  const [listingType, setListingType] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal for visitor property submission
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    titleEn: '',
    listingType: 'FOR_SALE',
    category: 'RESIDENTIAL',
    price: '',
    priceDisplay: '',
    city: 'Ahmedabad',
    area: '',
    addressEn: '',
    bhk: '2 BHK',
    areaSqft: '',
    ownerName: '',
    ownerPhone: '',
  });

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const res = await api.get('/properties', {
        params: {
          city: city || undefined,
          category: category || undefined,
          listingType: listingType || undefined,
          limit: 20,
        },
      });
      if (res.data.success) {
        setProperties(res.data.data.items);
      }
    } catch (err) {
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [city, category, listingType]);

  const handlePropertySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        areaSqft: formData.areaSqft ? parseFloat(formData.areaSqft) : null,
      };
      const res = await api.post('/properties/submit', payload);
      if (res.data.success) {
        setSubmitSuccess(true);
      }
    } catch (err) {
      console.error('Error submitting property:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-cyan-950 to-blue-950 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider">
            {language === 'gu' ? 'ગુજરાત રિયલ એસ્ટેટ ડાયરેક્ટરી' : 'Gujarat Real Estate Directory'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">{t('nav.property')}</h1>
          <p className="text-cyan-100 text-sm">
            {language === 'gu'
              ? 'અમદાવાદ, સુરત, વડોદરા, રાજકોટમાં મકાન, ફ્લેટ, દુકાન, પ્લોટ અને જમીન વેચાણ તેમજ ભાડા માટે.'
              : 'Buy, sell, or rent residential and commercial properties in Gujarat.'}
          </p>
        </div>

        <button
          onClick={() => {
            setShowSubmitModal(true);
            setSubmitSuccess(false);
          }}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-sm px-6 py-3 rounded-xl flex items-center space-x-2 transition-colors shadow-lg shadow-cyan-500/20 shrink-0"
        >
          <PlusCircle className="w-5 h-5" />
          <span>{language === 'gu' ? 'તમારી પ્રોપર્ટી મૂકો (ફ્રી)' : 'Post Property (Free)'}</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-4 items-center">
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold bg-white text-slate-700 focus:outline-none"
        >
          <option value="">{language === 'gu' ? 'બધા શહેરો (All Cities)' : 'All Cities'}</option>
          <option value="Ahmedabad">અમદાવાદ (Ahmedabad)</option>
          <option value="Surat">સુરત (Surat)</option>
          <option value="Vadodara">વડોદરા (Vadodara)</option>
          <option value="Rajkot">રાજકોટ (Rajkot)</option>
          <option value="Gandhinagar">ગાંધીનગર (Gandhinagar)</option>
          <option value="Bhavnagar">ભાવનગર (Bhavnagar)</option>
          <option value="Jamnagar">જામનગર (Jamnagar)</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold bg-white text-slate-700 focus:outline-none"
        >
          <option value="">{language === 'gu' ? 'તમામ પ્રકાર (All Categories)' : 'All Categories'}</option>
          <option value="RESIDENTIAL">રહેણાંક (Residential)</option>
          <option value="COMMERCIAL">કોમર્શિયલ (Commercial)</option>
          <option value="APARTMENT">ફ્લેટ / એપાર્ટમેન્ટ (Apartment)</option>
          <option value="INDEPENDENT_HOUSE">ટેનામેન્ટ / બંગલો (House)</option>
          <option value="PLOT">પ્લોટ (Plot)</option>
          <option value="SHOP">દુકાન (Shop)</option>
          <option value="OFFICE">ઓફિસ (Office)</option>
          <option value="AGRICULTURAL">ખેતીની જમીન (Agricultural)</option>
        </select>

        <select
          value={listingType}
          onChange={(e) => setListingType(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold bg-white text-slate-700 focus:outline-none"
        >
          <option value="">{language === 'gu' ? 'વેચાણ / ભાડું (All Types)' : 'Sale / Rent'}</option>
          <option value="FOR_SALE">{language === 'gu' ? 'વેચાણ માટે (For Sale)' : 'For Sale'}</option>
          <option value="FOR_RENT">{language === 'gu' ? 'ભાડે આપવા માટે (For Rent)' : 'For Rent'}</option>
          <option value="FOR_LEASE">{language === 'gu' ? 'લીઝ (Lease)' : 'Lease'}</option>
        </select>
      </div>

      {/* Property Cards */}
      {loading ? (
        <div className="text-center py-12 text-slate-500">{t('common.search')}...</div>
      ) : properties.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
          {t('common.no_records')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((prop) => (
            <div
              key={prop.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="primary">{prop.listingType.replace('_', ' ')}</Badge>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded">
                    {prop.category.replace('_', ' ')}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-lg line-clamp-2">
                  {getField(prop, 'title')}
                </h3>

                <div className="flex items-center space-x-1 text-slate-600 text-xs">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    {prop.area}, {prop.city}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xl font-black text-blue-900">{prop.priceDisplay}</span>
                  {prop.bhk && (
                    <span className="text-xs font-semibold text-slate-500">{prop.bhk}</span>
                  )}
                </div>

                {prop.areaSqft && (
                  <p className="text-xs text-slate-500">
                    {language === 'gu' ? 'વિસ્તાર:' : 'Area:'} {prop.areaSqft} Sq.Ft.
                  </p>
                )}
              </div>

              {/* Owner Contact */}
              <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">{prop.ownerName}</span>

                <div className="flex items-center space-x-2">
                  <a
                    href={`tel:${prop.ownerPhone}`}
                    className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                    title="Call"
                  >
                    <Phone className="w-4 h-4" />
                  </a>

                  <a
                    href={`https://wa.me/91${prop.ownerPhone.replace(
                      /[^0-9]/g,
                      ''
                    )}?text=${encodeURIComponent(
                      `Hello, I saw your property listing on Shani Computer: ${getField(prop, 'title')}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                    title="WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Visitor Property Submission Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl my-8">
            <button
              onClick={() => setShowSubmitModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-6 h-6" />
            </button>

            {submitSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">
                  {language === 'gu' ? 'પ્રોપર્ટી સબમિટ થઈ ગઈ!' : 'Property Submitted!'}
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  {language === 'gu'
                    ? 'તમારી પ્રોપર્ટી સફળતાપૂર્વક મોકલવામાં આવી છે. શનિ કમ્પ્યુટર એડમિન ટીમ તેની ચકાસણી કરીને ટૂંક સમયમાં તેને મંજૂર અને લાઈવ કરશે.'
                    : 'Your property listing is under verification. Our admin team will review and approve it shortly.'}
                </p>
                <button
                  onClick={() => setShowSubmitModal(false)}
                  className="bg-blue-600 text-white font-bold text-sm px-6 py-2.5 rounded-xl"
                >
                  {language === 'gu' ? 'બંધ કરો' : 'Close'}
                </button>
              </div>
            ) : (
              <form onSubmit={handlePropertySubmit} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-slate-900">
                    {language === 'gu' ? 'પ્રોપર્ટી ફ્રીમાં લિસ્ટ કરો' : 'Submit Property for Verification'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {language === 'gu'
                      ? 'તમામ વિગતો ભરો. એડમિન દ્વારા મંજૂરી બાદ વેબસાઇટ પર લાઈવ થશે.'
                      : 'All submissions are subject to administrator review before publishing.'}
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {language === 'gu' ? 'પ્રોપર્ટીનું નામ / શીર્ષક' : 'Property Title'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2 BHK Spacious Flat near SG Highway"
                    value={formData.titleEn}
                    onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700">Type</label>
                    <select
                      value={formData.listingType}
                      onChange={(e) => setFormData({ ...formData, listingType: e.target.value })}
                      className="w-full px-3.5 py-2 border rounded-xl text-sm"
                    >
                      <option value="FOR_SALE">For Sale</option>
                      <option value="FOR_RENT">For Rent</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2 border rounded-xl text-sm"
                    >
                      <option value="RESIDENTIAL">Residential</option>
                      <option value="COMMERCIAL">Commercial</option>
                      <option value="APARTMENT">Apartment</option>
                      <option value="PLOT">Plot</option>
                      <option value="SHOP">Shop</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700">Numeric Price (₹)</label>
                    <input
                      type="number"
                      required
                      placeholder="4500000"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full px-3.5 py-2 border rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700">Display Price</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ₹ 45 Lakh"
                      value={formData.priceDisplay}
                      onChange={(e) => setFormData({ ...formData, priceDisplay: e.target.value })}
                      className="w-full px-3.5 py-2 border rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700">City</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3.5 py-2 border rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700">Area / Locality</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bopal, Vastrapur"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full px-3.5 py-2 border rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700">Full Address</label>
                  <input
                    type="text"
                    required
                    placeholder="Full address of the property"
                    value={formData.addressEn}
                    onChange={(e) => setFormData({ ...formData, addressEn: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700">Owner / Agent Name</label>
                    <input
                      type="text"
                      required
                      value={formData.ownerName}
                      onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                      className="w-full px-3.5 py-2 border rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700">Contact Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={formData.ownerPhone}
                      onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })}
                      className="w-full px-3.5 py-2 border rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-sm transition-colors shadow-lg disabled:opacity-50"
                  >
                    {submitting
                      ? 'Submitting...'
                      : language === 'gu'
                      ? 'પ્રોપર્ટી સબમિટ કરો'
                      : 'Submit Property'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

