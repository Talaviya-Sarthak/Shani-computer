import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, ExternalLink, Save } from 'lucide-react';
import { api } from '../../services/api';
import { BilingualInput, BilingualTextarea } from '../../components/admin/BilingualField';

type Platform = 'FACEBOOK' | 'INSTAGRAM' | 'YOUTUBE' | 'WHATSAPP' | 'TELEGRAM' | 'LINKEDIN' | 'X' | 'OTHER';

interface SocialPage {
  id: string;
  platform: Platform;
  nameEn: string;
  nameGu: string;
  url: string;
  descriptionEn?: string;
  descriptionGu?: string;
  sortOrder: number;
  isEnabled: boolean;
  openInNewTab: boolean;
}

export const AdminSocialPagesPage: React.FC = () => {
  const [pages, setPages] = useState<SocialPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    platform: 'FACEBOOK' as Platform,
    nameEn: '',
    nameGu: '',
    url: '',
    descriptionEn: '',
    descriptionGu: '',
    isEnabled: true,
    openInNewTab: true,
  });

  const fetchPages = async () => {
    try {
      setLoading(true);
      const res = await api.get('/website/admin/social-pages');
      setPages(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchPages(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/website/admin/social-pages/${editingId}`, form);
      } else {
        await api.post('/website/admin/social-pages', form);
      }
      setShowForm(false);
      setForm({ platform: 'FACEBOOK', nameEn: '', nameGu: '', url: '', descriptionEn: '', descriptionGu: '', isEnabled: true, openInNewTab: true });
      setEditingId(null);
      fetchPages();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (page: SocialPage) => {
    setEditingId(page.id);
    setForm({ platform: page.platform, nameEn: page.nameEn, nameGu: page.nameGu, url: page.url, descriptionEn: page.descriptionEn || '', descriptionGu: page.descriptionGu || '', isEnabled: page.isEnabled, openInNewTab: page.openInNewTab });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this social page?')) return;
    try {
      await api.delete(`/website/admin/social-pages/${id}`);
      fetchPages();
    } catch (err) { console.error(err); }
  };

  const getPlatformColor = (platform: string) => {
    const colors: Record<string, string> = {
      FACEBOOK: 'bg-blue-600', INSTAGRAM: 'bg-gradient-to-tr from-purple-600 to-pink-500',
      YOUTUBE: 'bg-red-600', WHATSAPP: 'bg-green-500', TELEGRAM: 'bg-blue-400',
      LINKEDIN: 'bg-blue-700', X: 'bg-slate-900', OTHER: 'bg-slate-500',
    };
    return colors[platform] || 'bg-slate-500';
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Social Pages</h1>
          <p className="text-xs text-slate-500">Manage social media links</p>
        </div>
        <button onClick={() => { setForm({ platform: 'FACEBOOK', nameEn: '', nameGu: '', url: '', descriptionEn: '', descriptionGu: '', isEnabled: true, openInNewTab: true }); setEditingId(null); setShowForm(true); }}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center space-x-2">
          <Plus className="w-4 h-4" /><span>Add Social Page</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">{editingId ? 'Edit Social Page' : 'Add Social Page'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Platform *</label>
                <select value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value as Platform })} className="w-full px-3.5 py-2 border rounded-xl text-sm">
                  <option value="FACEBOOK">Facebook</option>
                  <option value="INSTAGRAM">Instagram</option>
                  <option value="YOUTUBE">YouTube</option>
                  <option value="WHATSAPP">WhatsApp</option>
                  <option value="TELEGRAM">Telegram</option>
                  <option value="LINKEDIN">LinkedIn</option>
                  <option value="X">X (Twitter)</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">URL *</label>
                <input type="url" required value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
            </div>
            <BilingualInput labelEn="Display Name" labelGu="નામ" valueEn={form.nameEn} valueGu={form.nameGu} onChangeEn={(v) => setForm({ ...form, nameEn: v })} onChangeGu={(v) => setForm({ ...form, nameGu: v })} required />
            <BilingualTextarea labelEn="Description" labelGu="વર્ણન" valueEn={form.descriptionEn} valueGu={form.descriptionGu} onChangeEn={(v) => setForm({ ...form, descriptionEn: v })} onChangeGu={(v) => setForm({ ...form, descriptionGu: v })} rows={2} />
            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" checked={form.isEnabled} onChange={(e) => setForm({ ...form, isEnabled: e.target.checked })} className="w-4 h-4 rounded" />
                <span className="text-sm">Enabled</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" checked={form.openInNewTab} onChange={(e) => setForm({ ...form, openInNewTab: e.target.checked })} className="w-4 h-4 rounded" />
                <span className="text-sm">Open in new tab</span>
              </label>
            </div>
            <div className="flex space-x-3 pt-4">
              <button type="submit" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl">{editingId ? 'Update' : 'Add'} Social Page</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 border border-slate-300 text-slate-700 text-xs font-bold rounded-xl">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
            <tr>
              <th className="py-3 px-4 text-left w-10"></th>
              <th className="py-3 px-4 text-left">Platform</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">URL</th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pages.map((page) => (
              <tr key={page.id} className="hover:bg-slate-50">
                <td className="py-3 px-4"><div className={`w-8 h-8 rounded-lg ${getPlatformColor(page.platform)} flex items-center justify-center`}><ExternalLink className="w-4 h-4 text-white" /></div></td>
                <td className="py-3 px-4 font-medium">{page.platform}</td>
                <td className="py-3 px-4">{page.nameEn} <span className="text-slate-400">({page.nameGu})</span></td>
                <td className="py-3 px-4 max-w-xs truncate"><a href={page.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{page.url}</a></td>
                <td className="py-3 px-4 text-center"><span className={`px-2 py-1 rounded-full text-xs font-bold ${page.isEnabled ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{page.isEnabled ? 'Active' : 'Inactive'}</span></td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button onClick={() => handleEdit(page)} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(page.id)} className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {pages.length === 0 && <div className="p-8 text-center text-slate-400">No social pages added yet</div>}
      </div>
    </div>
  );
};