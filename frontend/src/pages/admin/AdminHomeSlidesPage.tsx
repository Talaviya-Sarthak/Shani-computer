import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { api } from '../../services/api';
import { BilingualInput } from '../../components/admin/BilingualField';

interface HomeSlide {
  id: string;
  titleEn?: string;
  titleGu?: string;
  subtitleEn?: string;
  subtitleGu?: string;
  imageUrl: string;
  linkUrl?: string;
  linkTextEn?: string;
  linkTextGu?: string;
  sortOrder: number;
  isActive: boolean;
  startDate?: string;
  endDate?: string;
}

export const AdminHomeSlidesPage: React.FC = () => {
  const [slides, setSlides] = useState<HomeSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    titleEn: '', titleGu: '', subtitleEn: '', subtitleGu: '',
    imageUrl: '', linkUrl: '', linkTextEn: '', linkTextGu: '',
    isActive: true, startDate: '', endDate: '',
  });

  const fetchSlides = async () => {
    try {
      setLoading(true);
      const res = await api.get('/website/admin/home-slides');
      setSlides(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchSlides(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/website/admin/home-slides/${editingId}`, form);
      } else {
        await api.post('/website/admin/home-slides', form);
      }
      setShowForm(false);
      resetForm();
      fetchSlides();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (slide: HomeSlide) => {
    setEditingId(slide.id);
    setForm({
      titleEn: slide.titleEn || '', titleGu: slide.titleGu || '',
      subtitleEn: slide.subtitleEn || '', subtitleGu: slide.subtitleGu || '',
      imageUrl: slide.imageUrl, linkUrl: slide.linkUrl || '',
      linkTextEn: slide.linkTextEn || '', linkTextGu: slide.linkTextGu || '',
      isActive: slide.isActive,
      startDate: slide.startDate ? slide.startDate.split('T')[0] : '',
      endDate: slide.endDate ? slide.endDate.split('T')[0] : '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this slide?')) return;
    try {
      await api.delete(`/website/admin/home-slides/${id}`);
      fetchSlides();
    } catch (err) { console.error(err); }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      titleEn: '', titleGu: '', subtitleEn: '', subtitleGu: '',
      imageUrl: '', linkUrl: '', linkTextEn: '', linkTextGu: '',
      isActive: true, startDate: '', endDate: '',
    });
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Homepage Slides</h1>
          <p className="text-xs text-slate-500">Manage image slider for homepage</p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(true); }}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center space-x-2">
          <Plus className="w-4 h-4" /><span>Add Slide</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">{editingId ? 'Edit Slide' : 'Add Slide'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Image URL *</label>
              <div className="flex space-x-2">
                <input type="url" required value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." className="flex-1 px-3.5 py-2 border rounded-xl text-sm" />
                {form.imageUrl && <img src={form.imageUrl} alt="Preview" className="w-20 h-12 rounded-lg object-cover border" />}
              </div>
            </div>

            <BilingualInput labelEn="Title" labelGu="શીર્ષક" valueEn={form.titleEn} valueGu={form.titleGu} onChangeEn={(v) => setForm({ ...form, titleEn: v })} onChangeGu={(v) => setForm({ ...form, titleGu: v })} />
            <BilingualInput labelEn="Subtitle" labelGu="ઉપશીર્ષક" valueEn={form.subtitleEn} valueGu={form.subtitleGu} onChangeEn={(v) => setForm({ ...form, subtitleEn: v })} onChangeGu={(v) => setForm({ ...form, subtitleGu: v })} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Link URL</label>
                <input type="url" value={form.linkUrl} onChange={(e) => setForm({ ...form, linkUrl: e.target.value })} placeholder="https://..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
              <BilingualInput labelEn="Link Text" labelGu="લિંક ટेક્સ્ટ" valueEn={form.linkTextEn} valueGu={form.linkTextGu} onChangeEn={(v) => setForm({ ...form, linkTextEn: v })} onChangeGu={(v) => setForm({ ...form, linkTextGu: v })} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Start Date</label>
                <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">End Date</label>
                <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
            </div>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 rounded" />
              <span className="text-sm">Active</span>
            </label>

            <div className="flex space-x-3 pt-4">
              <button type="submit" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl">{editingId ? 'Update' : 'Add'} Slide</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 border border-slate-300 text-slate-700 text-xs font-bold rounded-xl">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {slides.map((slide) => (
          <div key={slide.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-[16/9] bg-slate-100 relative">
              {slide.imageUrl ? <img src={slide.imageUrl} alt={slide.titleEn || 'Slide'} className="w-full h-full object-cover" /> : (
                <div className="w-full h-full flex items-center justify-center text-slate-400"><ImageIcon className="w-12 h-12" /></div>
              )}
              <div className="absolute top-2 right-2 flex space-x-1">
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${slide.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{slide.isActive ? 'Active' : 'Inactive'}</span>
              </div>
            </div>
            <div className="p-4">
              {slide.titleEn && <h3 className="font-bold text-slate-900">{slide.titleEn}</h3>}
              {slide.subtitleEn && <p className="text-sm text-slate-500 mb-2">{slide.subtitleEn}</p>}
              {slide.linkUrl && (
                <a href={slide.linkUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline flex items-center space-x-1 mb-3">
                  <ExternalLink className="w-3 h-3" /><span>View Link</span>
                </a>
              )}
              <div className="flex space-x-2 pt-2 border-t border-slate-100">
                <button onClick={() => handleEdit(slide)} className="flex-1 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-lg">Edit</button>
                <button onClick={() => handleDelete(slide.id)} className="flex-1 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {slides.length === 0 && !loading && <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-slate-400">No slides added yet</div>}
    </div>
  );
};