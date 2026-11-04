import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Star, ExternalLink } from 'lucide-react';
import { api } from '../../services/api';
import { BilingualInput, BilingualTextarea } from '../../components/admin/BilingualField';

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
  isFeatured: boolean;
  isActive: boolean;
}

export const AdminScholarshipsPage: React.FC = () => {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    titleEn: '', titleGu: '', providerEn: '', providerGu: '',
    descriptionEn: '', descriptionGu: '', eligibilityEn: '', eligibilityGu: '',
    benefitsEn: '', benefitsGu: '', amountEn: '', amountGu: '',
    deadlineDate: '', applyUrl: '', officialUrl: '', imageUrl: '',
    isFeatured: false, isActive: true,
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
      setShowForm(false);
      resetForm();
      fetchScholarships();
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
    });
    setShowForm(true);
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
    });
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Scholarships</h1>
          <p className="text-xs text-slate-500">Manage scholarship listings</p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(true); }}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center space-x-2">
          <Plus className="w-4 h-4" /><span>Add Scholarship</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">{editingId ? 'Edit Scholarship' : 'Add Scholarship'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <BilingualInput labelEn="Title" labelGu="શીર્ષક" valueEn={form.titleEn} valueGu={form.titleGu} onChangeEn={(v) => setForm({ ...form, titleEn: v })} onChangeGu={(v) => setForm({ ...form, titleGu: v })} required />
            <BilingualInput labelEn="Provider" labelGu="પ્રદાતા" valueEn={form.providerEn} valueGu={form.providerGu} onChangeEn={(v) => setForm({ ...form, providerEn: v })} onChangeGu={(v) => setForm({ ...form, providerGu: v })} required />
            <BilingualTextarea labelEn="Description" labelGu="વર્ણન" valueEn={form.descriptionEn} valueGu={form.descriptionGu} onChangeEn={(v) => setForm({ ...form, descriptionEn: v })} onChangeGu={(v) => setForm({ ...form, descriptionGu: v })} required rows={3} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <BilingualInput labelEn="Eligibility" labelGu="પાત्रત્વ" valueEn={form.eligibilityEn} valueGu={form.eligibilityGu} onChangeEn={(v) => setForm({ ...form, eligibilityEn: v })} onChangeGu={(v) => setForm({ ...form, eligibilityGu: v })} />
              <BilingualInput labelEn="Benefits" labelGu="લાભ" valueEn={form.benefitsEn} valueGu={form.benefitsGu} onChangeEn={(v) => setForm({ ...form, benefitsEn: v })} onChangeGu={(v) => setForm({ ...form, benefitsGu: v })} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <BilingualInput labelEn="Amount" labelGu="રકમ" valueEn={form.amountEn} valueGu={form.amountGu} onChangeEn={(v) => setForm({ ...form, amountEn: v })} onChangeGu={(v) => setForm({ ...form, amountGu: v })} />
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Deadline</label>
                <input type="date" value={form.deadlineDate} onChange={(e) => setForm({ ...form, deadlineDate: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Image URL</label>
                <input type="url" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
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
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 border border-slate-300 text-slate-700 text-xs font-bold rounded-xl">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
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