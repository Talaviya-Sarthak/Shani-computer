import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';

export const ContactPage: React.FC = () => {
  const { language, t } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'GENERAL',
    subject: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError(null);
      const res = await api.post('/enquiries', formData);
      if (res.data.success) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          category: 'GENERAL',
          subject: '',
          message: '',
        });
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
        <h1 className="text-3xl sm:text-5xl font-black mb-3">{t('nav.contact')}</h1>
        <p className="text-blue-200 text-sm sm:text-base max-w-2xl leading-relaxed">
          {language === 'gu'
            ? 'કમ્પ્યુટર રિપેરિંગ, પ્રોડક્ટ્સ ખરીદી, સરકારી યોજના કે ભરતી અંગે કોઈપણ પ્રશ્ન હોય તો સીધો સંપર્ક કરો.'
            : 'Reach out to Shani Computer for computer repair services, product inquiries, government scheme guidance, or general feedback.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Business Details & Contact Cards */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-xl font-black text-slate-900">
              {language === 'gu' ? 'સીધો સંપર્ક' : 'Contact Information'}
            </h3>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900">
                    {language === 'gu' ? 'દુકાનનું સરનામું:' : 'Address:'}
                  </strong>
                  <span>Shop No. 4, Shani Complex, Near Bus Station, Gujarat, India</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <strong className="block text-slate-900">
                    {language === 'gu' ? 'મોબાઈલ નંબર:' : 'Phone:'}
                  </strong>
                  <span>+91 95376 94791</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-indigo-600 shrink-0" />
                <div>
                  <strong className="block text-slate-900">
                    {language === 'gu' ? 'ઈમેલ:' : 'Email:'}
                  </strong>
                  <span>info@shanicomputer.com</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900">
                    {language === 'gu' ? 'કામકાજના કલાકો:' : 'Business Hours:'}
                  </strong>
                  <span>Mon - Sat: 9:00 AM - 8:30 PM (Sunday Closed)</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <a
                href="https://wa.me/919537694791?text=Hello%20Shani%20Computer"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-emerald-500/20"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{language === 'gu' ? 'વોટ્સએપ પર ચેટ કરો' : 'Direct WhatsApp Chat'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Enquiry Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-2xl font-black text-slate-900">
                {language === 'gu' ? 'ઓનલાઇન પૂછપરછ ફોર્મ' : 'Send an Enquiry'}
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                {language === 'gu'
                  ? 'નીચેની વિગતો ભરો અને અમારી ટીમ તમને ટૂંક સમયમાં ફોન અથવા વોટ્સએપ પર સંપર્ક કરશે.'
                  : 'Fill in your details below and our team will get in touch with you.'}
              </p>
            </div>

            {success ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-emerald-900 text-lg">
                  {language === 'gu' ? 'તમારો સંદેશ મળી ગયો છે!' : 'Enquiry Submitted Successfully!'}
                </h4>
                <p className="text-xs text-emerald-700">
                  {language === 'gu'
                    ? 'શનિ કમ્પ્યુટર ટીમ ટૂંક સમયમાં તમારો સંપર્ક કરશે.'
                    : 'Thank you for reaching out. We will get back to you shortly.'}
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-2 text-xs font-bold text-emerald-800 underline"
                >
                  {language === 'gu' ? 'બીજો સંદેશ મોકલો' : 'Submit another response'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3 rounded-xl flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      {language === 'gu' ? 'તમારું નામ *' : 'Your Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      {language === 'gu' ? 'મોબાઈલ નંબર *' : 'Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      {language === 'gu' ? 'ઈમેલ (વૈકલ્પિક)' : 'Email (Optional)'}
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      {language === 'gu' ? 'વિભાગ / કેટેગરી *' : 'Category *'}
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <option value="COMPUTER_SERVICES">
                        {language === 'gu' ? 'કમ્પ્યુટર / લેપટોપ રિપેરિંગ' : 'Computer & Laptop Repair'}
                      </option>
                      <option value="PRODUCTS">
                        {language === 'gu' ? 'પ્રોડક્ટ ખરીદી પૂછપરછ' : 'Product Sales Enquiry'}
                      </option>
                      <option value="GOVT_SERVICES">
                        {language === 'gu' ? 'સરકારી સેવાઓ / દાખલા' : 'Government Services'}
                      </option>
                      <option value="JOBS">
                        {language === 'gu' ? 'ભરતી અને નોકરી માહિતી' : 'Job Information'}
                      </option>
                      <option value="PROPERTY">
                        {language === 'gu' ? 'પ્રોપર્ટી સંબંધિત' : 'Property Related'}
                      </option>
                      <option value="GENERAL">
                        {language === 'gu' ? 'સામાન્ય પૂછપરછ' : 'General Enquiry'}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {language === 'gu' ? 'વિષય *' : 'Subject *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Brief subject of your query"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {language === 'gu' ? 'સંદેશ / પ્રશ્ન *' : 'Your Message *'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Please write your questions or requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-8 py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-blue-500/20 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : language === 'gu' ? 'સંદેશ મોકલો' : 'Submit Enquiry'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

