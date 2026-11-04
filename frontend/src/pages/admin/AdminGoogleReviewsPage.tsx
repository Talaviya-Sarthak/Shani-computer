import React, { useState, useEffect } from 'react';
import { Star, ExternalLink, Save, Globe } from 'lucide-react';
import { api } from '../../services/api';
import { BilingualInput } from '../../components/admin/BilingualField';

interface GoogleReviewConfig {
  id: string;
  businessNameEn: string;
  businessNameGu: string;
  businessUrl: string;
  mapsUrl: string;
  reviewUrl: string;
  headingEn: string;
  headingGu: string;
  promoMessageEn: string;
  promoMessageGu: string;
  isEnabled: boolean;
  displayOrder: number;
}

export const AdminGoogleReviewsPage: React.FC = () => {
  const [config, setConfig] = useState<GoogleReviewConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const res = await api.get('/website/admin/google-reviews');
      setConfig(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchConfig(); }, []);

  const handleSave = async () => {
    if (!config) return;
    setSaving(true);
    try {
      await api.put('/website/admin/google-reviews', config);
      fetchConfig();
    } catch (err) { console.error(err); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Google Reviews</h1>
        <p className="text-xs text-slate-500">Configure Google Business Profile integration</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Section Settings</h2>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="checkbox" checked={config?.isEnabled ?? false} onChange={(e) => setConfig({ ...config!, isEnabled: e.target.checked })} className="w-4 h-4 rounded" />
            <span className="text-sm font-medium">Enable on Homepage</span>
          </label>
        </div>

        <BilingualInput labelEn="Business Name" labelGu="બિઝનસનું નામ" valueEn={config?.businessNameEn || ''} valueGu={config?.businessNameGu || ''} onChangeEn={(v) => setConfig({ ...config!, businessNameEn: v })} onChangeGu={(v) => setConfig({ ...config!, businessNameGu: v })} />

        <BilingualInput labelEn="Section Heading" labelGu="હિડિંગ" valueEn={config?.headingEn || ''} valueGu={config?.headingGu || ''} onChangeEn={(v) => setConfig({ ...config!, headingEn: v })} onChangeGu={(v) => setConfig({ ...config!, headingGu: v })} />

        <BilingualInput labelEn="Promotional Message" labelGu="પ્રમોશનલ મेસेજ" valueEn={config?.promoMessageEn || ''} valueGu={config?.promoMessageGu || ''} onChangeEn={(v) => setConfig({ ...config!, promoMessageEn: v })} onChangeGu={(v) => setConfig({ ...config!, promoMessageGu: v })} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Business URL</label>
            <input type="url" value={config?.businessUrl || ''} onChange={(e) => setConfig({ ...config!, businessUrl: e.target.value })} placeholder="https://business.google.com/..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Google Maps URL</label>
            <input type="url" value={config?.mapsUrl || ''} onChange={(e) => setConfig({ ...config!, mapsUrl: e.target.value })} placeholder="https://maps.google.com/..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Write Review URL</label>
            <input type="url" value={config?.reviewUrl || ''} onChange={(e) => setConfig({ ...config!, reviewUrl: e.target.value })} placeholder="https://search.google.com/..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center space-x-2 text-sm text-slate-500">
            <Globe className="w-4 h-4" />
            <span>Links open in new tab</span>
          </div>
          <button onClick={handleSave} disabled={saving} className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center space-x-2">
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h3 className="text-sm font-bold text-blue-800 mb-2">Preview</h3>
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center"><Star className="w-6 h-6 text-white" /></div>
            <div>
              <p className="font-bold text-slate-900">{config?.businessNameEn || 'Your Business'}</p>
              <p className="text-sm text-slate-500">Click below to leave a review</p>
            </div>
          </div>
          <div className="mt-4 flex space-x-3">
            <a href={config?.reviewUrl || '#'} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg flex items-center space-x-2">
              <Star className="w-4 h-4" /><span>Write Review</span>
            </a>
            <a href={config?.mapsUrl || config?.businessUrl || '#'} target="_blank" rel="noopener noreferrer" className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg flex items-center space-x-2">
              <ExternalLink className="w-4 h-4" /><span>View on Google</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};