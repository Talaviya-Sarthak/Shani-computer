import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Star, ExternalLink } from 'lucide-react';
import { api } from '../../services/api';
import { BilingualInput } from '../../components/admin/BilingualField';
import { RichTextEditor } from '../../components/common/RichTextEditor';
import { FileUpload } from '../../components/common/FileUpload';

interface Scholarship {
  id: string;
  titleEn: string;
  titleGu: string;
  providerEn: string;
  providerGu: string;
  descriptionEn: string;
  descriptionGu: string;
  eligibilityEn?: string;
  eligibilityGu?: string;
  benefitsEn?: string;
  benefitsGu?: string;
  amountEn?: string;
  amountGu?: string;
  deadlineDate?: string;
  applyUrl?: string;
  officialUrl?: string;
  imageUrl?: string;
  shortDescriptionGu?: string;
  publicationDate?: string;
  status?: 'DRAFT' | 'PUBLISHED';
  isFeatured: boolean;
  isActive: boolean;
}

export const AdminScholarshipsPage: React.FC = () => {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isFormPage = location.pathname.endsWith('/new') || location.pathname.endsWith('/edit');

  const [form, setForm] = useState({
    titleEn: '', titleGu: '', providerEn: '', providerGu: '',
    descriptionEn: '', descriptionGu: '', eligibilityEn: '', eligibilityGu: '',
    benefitsEn: '', benefitsGu: '', amountEn: '', amountGu: '',
    deadlineDate: '', applyUrl: '', officialUrl: '', imageUrl: '',
    isFeatured: false, isActive: true,
    shortDescriptionGu: '', publicationDate: '', status: 'DRAFT' as 'DRAFT' | 'PUBLISHED',
  });

  const fetchScholarships = async () => {
    try {
      setLoading(true);
      const res = await api.get('/website/admin/scholarships');
      setScholarships(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchScholarships(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/website/admin/scholarships/${editingId}`, form);
      } else {
        await api.post('/website/admin/scholarships', form);
      }
      resetForm();
      navigate('/admin/scholarships');
      await fetchScholarships();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (s: Scholarship) => {
    setEditingId(s.id);
    setForm({
      titleEn: s.titleEn, titleGu: s.titleGu, providerEn: s.providerEn, providerGu: s.providerGu,
      descriptionEn: s.descriptionEn, descriptionGu: s.descriptionGu,
      eligibilityEn: s.eligibilityEn || '', eligibilityGu: s.eligibilityGu || '',
      benefitsEn: s.benefitsEn || '', benefitsGu: s.benefitsGu || '',
      amountEn: s.amountEn || '', amountGu: s.amountGu || '',
      deadlineDate: s.deadlineDate ? s.deadlineDate.split('T')[0] : '',
      applyUrl: s.applyUrl || '', officialUrl: s.officialUrl || '', imageUrl: s.imageUrl || '',
      isFeatured: s.isFeatured, isActive: s.isActive,
      shortDescriptionGu: s.shortDescriptionGu || '',
      publicationDate: s.publicationDate ? s.publicationDate.split('T')[0] : '',
      status: s.status || (s.isActive ? 'PUBLISHED' : 'DRAFT'),
    });
    navigate(`/admin/scholarships/${s.id}/edit`);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this scholarship?')) return;
    try {
      await api.delete(`/website/admin/scholarships/${id}`);
      fetchScholarships();
    } catch (err) { console.error(err); }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      titleEn: '', titleGu: '', providerEn: '', providerGu: '',
      descriptionEn: '', descriptionGu: '', eligibilityEn: '', eligibilityGu: '',
      benefitsEn: '', benefitsGu: '', amountEn: '', amountGu: '',
      deadlineDate: '', applyUrl: '', officialUrl: '', imageUrl: '',
      isFeatured: false, isActive: true,
      shortDescriptionGu: '', publicationDate: '', status: 'DRAFT',
    });
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className={isFormPage ? 'hidden' : 'flex justify-between items-center'}>
        <div>
          <h1 className="text-2xl font-black text-slate-900">Scholarships</h1>
          <p className="text-xs text-slate-500">Manage scholarship listings</p>
        </div>
        <button onClick={() => { resetForm(); navigate('/admin/scholarships/new'); }}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center space-x-2">
          <Plus className="w-4 h-4" /><span>Add Scholarship</span>
        </button>
      </div>

      {isFormPage && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">{editingId ? 'Edit Scholarship' : 'Add Scholarship'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <BilingualInput labelEn="Title" labelGu="શીર્ષક" valueEn={form.titleEn} valueGu={form.titleGu} onChangeEn={(v) => setForm({ ...form, titleEn: v })} onChangeGu={(v) => setForm({ ...form, titleGu: v })} required />
            <BilingualInput labelEn="Provider" labelGu="પ્રદાતા" valueEn={form.providerEn} valueGu={form.providerGu} onChangeEn={(v) => setForm({ ...form, providerEn: v })} onChangeGu={(v) => setForm({ ...form, providerGu: v })} required />
            {/* Single Gujarati Rich Text Description */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase block">
                Scholarship Description in Gujarati (શિષ્યવૃત્તિ વિગત - ગુજરાતીમાં) *
              </label>
              <p className="text-xs text-slate-500 mb-2">
                Rich Text Editor: Bold, Italic, Lists, Headings, Links. English translation is automatically handled on the frontend.
              </p>
              <RichTextEditor
                value={form.descriptionGu}
                onChange={(html) =>
                  setForm({ ...form, descriptionGu: html, descriptionEn: html })
                }
              />
            </div>

            <div className="space-y-2">
              <FileUpload
                label="Scholarship Banner / Image (ફોટો અપલોડ કરો)"
                value={form.imageUrl}
                onChange={(url) => setForm({ ...form, imageUrl: url })}
                folder="scholarships"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="text-xs font-bold text-slate-700">Short Description<textarea value={form.shortDescriptionGu} onChange={(e) => setForm({ ...form, shortDescriptionGu: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm" rows={3} /></label>
              <div className="space-y-2"><label className="text-xs font-bold text-slate-700">Publication Date<input type="date" value={form.publicationDate} onChange={(e) => setForm({ ...form, publicationDate: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm" /></label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as 'DRAFT' | 'PUBLISHED' })} className="w-full px-3.5 py-2 border rounded-xl text-sm"><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option></select></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Apply URL</label>
                <input type="url" value={form.applyUrl} onChange={(e) => setForm({ ...form, applyUrl: e.target.value })} placeholder="https://..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Official URL</label>
                <input type="url" value={form.officialUrl} onChange={(e) => setForm({ ...form, officialUrl: e.target.value })} placeholder="https://..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} className="w-4 h-4 rounded" />
                <span className="text-sm">Featured</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 rounded" />
                <span className="text-sm">Active</span>
              </label>
            </div>
            <div className="flex space-x-3 pt-4">
              <button type="submit" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl">{editingId ? 'Update' : 'Add'} Scholarship</button>
              <button type="button" onClick={() => navigate('/admin/scholarships')} className="px-6 py-2.5 border border-slate-300 text-slate-700 text-xs font-bold rounded-xl">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className={isFormPage ? 'hidden' : 'bg-white rounded-3xl border border-slate-200 overflow-hidden'}>
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
            <tr>
              <th className="py-3 px-4 text-left">Title</th>
              <th className="py-3 px-4 text-left">Provider</th>
              <th className="py-3 px-4 text-center">Deadline</th>
              <th className="py-3 px-4 text-center">Featured</th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {scholarships.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50">
                <td className="py-3 px-4 font-medium">{s.titleEn} <span className="text-slate-400">({s.titleGu})</span></td>
                <td className="py-3 px-4">{s.providerEn}</td>
                <td className="py-3 px-4 text-center">{s.deadlineDate ? new Date(s.deadlineDate).toLocaleDateString() : '-'}</td>
                <td className="py-3 px-4 text-center">{s.isFeatured && <Star className="w-4 h-4 text-amber-500 mx-auto" />}</td>
                <td className="py-3 px-4 text-center"><span className={`px-2 py-1 rounded-full text-xs font-bold ${s.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{s.isActive ? 'Active' : 'Inactive'}</span></td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button onClick={() => handleEdit(s)} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(s.id)} className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {scholarships.length === 0 && <div className="p-8 text-center text-slate-400">No scholarships added yet</div>}
      </div>
    </div>
  );
};