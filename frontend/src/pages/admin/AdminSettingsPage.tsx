import React, { useEffect, useState } from 'react';
import { Save, Settings, Megaphone, Loader2 } from 'lucide-react';
import { api } from '../../services/api';
import { FileUpload } from '../../components/common/FileUpload';

const defaultProfile = {
  logoUrl: '',
  businessName: 'Shani Computer',
  businessNameGu: 'શનિ કમ્પ્યુટર',
  taglineEn: "Gujarat's Trusted Digital Hub & IT Solutions",
  taglineGu: 'ગુજરાતનું વિશ્વસનીય ડિજિટલ પોર્ટલ',
  phone: '+91 98250 12345',
  whatsapp: '+91 98250 12345',
  email: 'info@shanicomputer.com',
  addressEn: 'Shop No. 4, Shani Complex, Near Bus Station, Gujarat, India',
  addressGu: 'દુકાન નં. ૪, શનિ કોમ્પ્લેક્સ, બસ સ્ટેશન પાસે, ગુજરાત, ભારત',
  googleMapsUrl: '',
  businessHoursEn: 'Mon - Sat: 9:00 AM - 8:30 PM',
  businessHoursGu: 'સોમ - શનિ: સવારે ૯:૦૦ થી રાત્રે ૮:૩૦',
};

const defaultBanner = {
  active: false,
  textEn: '',
  textGu: '',
  link: '',
  bgColor: 'blue' as const,
};

export const AdminSettingsPage: React.FC = () => {
  const [profile, setProfile] = useState(defaultProfile);
  const [banner, setBanner] = useState(defaultBanner);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.get('/settings')
      .then((res) => {
        if (res.data.success) {
          if (res.data.data.business_profile) setProfile(res.data.data.business_profile);
          if (res.data.data.announcement_banner) setBanner(res.data.data.announcement_banner);
        }
      })
      .catch(() => setError('Could not load settings. Make sure the backend is running.'))
      .finally(() => setLoading(false));
  }, []);

  const save = async (key: string, value: object) => {
    setSaving(key);
    setError(null);
    try {
      await api.put(`/settings/${key}`, { value });
      setSaved(key);
      setTimeout(() => setSaved(null), 2500);
    } catch (e: any) {
      setError(`Save failed: ${e?.response?.data?.message ?? e?.message ?? 'Unknown error'}`);
    } finally {
      setSaving(null);
    }
  };

  const field = (label: string, value: string, onChange: (v: string) => void, placeholder = '') => (
    <div>
      <label className="block text-xs font-bold text-slate-600 mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );

  const SaveBtn = ({ k }: { k: string }) => (
    <button
      onClick={() => save(k, k === 'business_profile' ? profile : banner)}
      disabled={saving === k}
      className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-sm"
    >
      {saving === k ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
      <span>{saving === k ? 'Saving...' : saved === k ? '✓ Saved!' : 'Save Changes'}</span>
    </button>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Website Settings</h1>
        <p className="text-xs text-slate-500">Manage contact info, WhatsApp number, and announcement banner</p>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {/* Business Profile */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div className="flex items-center space-x-2 mb-2">
          <Settings className="w-5 h-5 text-blue-600" />
          <h2 className="text-base font-black text-slate-900">Business Profile & Logo</h2>
        </div>

        {/* Logo Upload */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
          <FileUpload
            label="Website Logo (લોગો અપલોડ / બદલો)"
            value={profile.logoUrl}
            onChange={(url) => setProfile({ ...profile, logoUrl: url })}
            folder="branding"
            accept="image/*"
            helpText="Recommended: Transparent PNG or SVG (square or horizontal)"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {field('Business Name (English)', profile.businessName, (v) => setProfile({ ...profile, businessName: v }))}
          {field('Business Name (Gujarati)', profile.businessNameGu, (v) => setProfile({ ...profile, businessNameGu: v }))}
          {field('Phone Number', profile.phone, (v) => setProfile({ ...profile, phone: v }), '+91 XXXXX XXXXX')}
          {field('WhatsApp Number', profile.whatsapp, (v) => setProfile({ ...profile, whatsapp: v }), '+91 XXXXX XXXXX')}
          {field('Email Address', profile.email, (v) => setProfile({ ...profile, email: v }), 'info@example.com')}
          {field('Google Maps URL', profile.googleMapsUrl, (v) => setProfile({ ...profile, googleMapsUrl: v }), 'https://maps.google.com/...')}
          {field('Business Hours (English)', profile.businessHoursEn, (v) => setProfile({ ...profile, businessHoursEn: v }))}
          {field('Business Hours (Gujarati)', profile.businessHoursGu, (v) => setProfile({ ...profile, businessHoursGu: v }))}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Address (English)</label>
          <textarea
            value={profile.addressEn}
            onChange={(e) => setProfile({ ...profile, addressEn: e.target.value })}
            rows={2}
            className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Address (Gujarati)</label>
          <textarea
            value={profile.addressGu}
            onChange={(e) => setProfile({ ...profile, addressGu: e.target.value })}
            rows={2}
            className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex justify-end pt-2">
          <SaveBtn k="business_profile" />
        </div>
      </div>

      {/* Announcement Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div className="flex items-center space-x-2 mb-2">
          <Megaphone className="w-5 h-5 text-amber-500" />
          <h2 className="text-base font-black text-slate-900">Announcement Banner</h2>
          <span className="text-xs text-slate-400">(shown at top of every page)</span>
        </div>

        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            id="bannerActive"
            checked={banner.active}
            onChange={(e) => setBanner({ ...banner, active: e.target.checked })}
            className="w-4 h-4 accent-blue-600"
          />
          <label htmlFor="bannerActive" className="text-sm font-semibold text-slate-700">
            Enable Banner
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {field('Banner Text (English)', banner.textEn, (v) => setBanner({ ...banner, textEn: v }), 'New GPSC Recruitment announced!')}
          {field('Banner Text (Gujarati)', banner.textGu, (v) => setBanner({ ...banner, textGu: v }), 'નવી GPSC ભરતી જાહેર!')}
          {field('Link URL (optional)', banner.link, (v) => setBanner({ ...banner, link: v }), '/jobs/govt')}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Banner Color</label>
            <select
              value={banner.bgColor}
              onChange={(e) => setBanner({ ...banner, bgColor: e.target.value as any })}
              className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="blue">Blue</option>
              <option value="amber">Amber / Yellow</option>
              <option value="emerald">Emerald / Green</option>
              <option value="rose">Rose / Red</option>
            </select>
          </div>
        </div>

        {banner.active && banner.textEn && (
          <div className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white text-center ${
            banner.bgColor === 'blue' ? 'bg-blue-600' :
            banner.bgColor === 'amber' ? 'bg-amber-500' :
            banner.bgColor === 'emerald' ? 'bg-emerald-600' : 'bg-rose-600'
          }`}>
            Preview: {banner.textEn}
          </div>
        )}

        <div className="flex justify-end pt-2">
          <SaveBtn k="announcement_banner" />
        </div>
      </div>
    </div>
  );
};
