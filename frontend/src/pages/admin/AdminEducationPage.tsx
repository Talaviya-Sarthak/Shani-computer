import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { api } from '../../services/api';
import { EducationalResource, University, Newspaper } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';
import { BilingualInput, BilingualTextarea } from '../../components/admin/BilingualField';

type Tab = 'resources' | 'universities' | 'newspapers';

const emptyResource = { titleEn: '', titleGu: '', subcategory: 'CCC', descriptionEn: '', descriptionGu: '', fileUrl: '', externalDownloadUrl: '', language: 'BOTH', isFeatured: false, isActive: true };
const emptyUniversity = { nameEn: '', nameGu: '', locationEn: '', locationGu: '', websiteUrl: '', admissionUrl: '', examUrl: '', resultsUrl: '', descriptionEn: '', descriptionGu: '', logoUrl: '', isActive: true };
const emptyNewspaper = { nameEn: '', nameGu: '', websiteUrl: '', ePaperUrl: '', descriptionEn: '', descriptionGu: '', logoUrl: '', category: 'Daily', sortOrder: 0, isActive: true };

export const AdminEducationPage: React.FC = () => {
  const [tab, setTab] = useState<Tab>('resources');
  const [resources, setResources] = useState<EducationalResource[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [newspapers, setNewspapers] = useState<Newspaper[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  const [resForm, setResForm] = useState<any>(emptyResource);
  const [uniForm, setUniForm] = useState<any>(emptyUniversity);
  const [newsForm, setNewsForm] = useState<any>(emptyNewspaper);

  const fetchData = async () => {
    try {
      setLoading(true);
      if (tab === 'resources') {
        const res = await api.get('/education/resources?limit=50');
        if (res.data.success) setResources(res.data.data.items);
      } else if (tab === 'universities') {
        const res = await api.get('/education/universities');
        if (res.data.success) setUniversities(res.data.data);
      } else {
        const res = await api.get('/education/newspapers');
        if (res.data.success) setNewspapers(res.data.data);
      }
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, [tab]);

  const openCreate = () => {
    setEditingItem(null);
    if (tab === 'resources') setResForm(emptyResource);
    else if (tab === 'universities') setUniForm(emptyUniversity);
    else setNewsForm(emptyNewspaper);
    setShowModal(true);
  };

  const openEdit = (item: any) => {
    setEditingItem(item);
    if (tab === 'resources') setResForm({ ...emptyResource, ...item });
    else if (tab === 'universities') setUniForm({ ...emptyUniversity, ...item });
    else setNewsForm({ ...emptyNewspaper, ...item });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      if (tab === 'resources') await api.delete(`/education/resources/${id}`);
      else if (tab === 'universities') await api.delete(`/education/universities/${id}`);
      else await api.delete(`/education/newspapers/${id}`);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (tab === 'resources') {
        if (editingItem) await api.put(`/education/resources/${editingItem.id}`, resForm);
        else await api.post('/education/resources', resForm);
      } else if (tab === 'universities') {
        if (editingItem) await api.put(`/education/universities/${editingItem.id}`, uniForm);
        else await api.post('/education/universities', uniForm);
      } else {
        if (editingItem) await api.put(`/education/newspapers/${editingItem.id}`, newsForm);
        else await api.post('/education/newspapers', newsForm);
      }
      setShowModal(false);
      fetchData();
    } catch (err) { console.error('Save error:', err); }
    finally { setSaving(false); }
  };

  const tabLabel = tab === 'resources' ? 'Resource' : tab === 'universities' ? 'University' : 'Newspaper';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Education & Resource Center</h1>
          <p className="text-xs text-slate-500">Manage study materials, universities, and newspapers</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="bg-slate-200 p-1 rounded-xl flex space-x-1">
            {(['resources', 'universities', 'newspapers'] as Tab[]).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize ${tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>
                {t === 'resources' ? 'Study Materials' : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <button onClick={openCreate}
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 shadow-sm">
            <Plus className="w-4 h-4" /><span>Add {tabLabel}</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? (
          <Spinner />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                {tab === 'resources' && <tr><th className="py-3.5 px-4">Title</th><th className="py-3.5 px-4">Subcategory</th><th className="py-3.5 px-4">Language</th><th className="py-3.5 px-4">File URL</th><th className="py-3.5 px-4 text-right">Actions</th></tr>}
                {tab === 'universities' && <tr><th className="py-3.5 px-4">Name</th><th className="py-3.5 px-4">Location</th><th className="py-3.5 px-4">Website</th><th className="py-3.5 px-4">Admission</th><th className="py-3.5 px-4">Results</th><th className="py-3.5 px-4 text-right">Actions</th></tr>}
                {tab === 'newspapers' && <tr><th className="py-3.5 px-4">Name</th><th className="py-3.5 px-4">Category</th><th className="py-3.5 px-4">Website</th><th className="py-3.5 px-4">ePaper</th><th className="py-3.5 px-4 text-right">Actions</th></tr>}
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {tab === 'resources' && resources.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{r.titleEn}</td>
                    <td className="py-3.5 px-4"><Badge variant="neutral">{r.subcategory}</Badge></td>
                    <td className="py-3.5 px-4">{r.language}</td>
                    <td className="py-3.5 px-4 truncate max-w-xs text-blue-600">{r.fileUrl || r.externalDownloadUrl || '—'}</td>
                    <td className="py-3.5 px-4 text-right space-x-1">
                      <button onClick={() => openEdit(r)} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(r.id)} className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
                {tab === 'universities' && universities.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{u.nameEn}<div className="text-slate-400 font-normal" style={{ fontFamily: "'Noto Sans Gujarati', sans-serif" }}>{u.nameGu}</div></td>
                    <td className="py-3.5 px-4">{u.locationEn}</td>
                    <td className="py-3.5 px-4"><a href={u.websiteUrl} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline truncate block max-w-[150px]">{u.websiteUrl}</a></td>
                    <td className="py-3.5 px-4">{u.admissionUrl ? <a href={u.admissionUrl} target="_blank" rel="noreferrer" className="text-green-600 hover:underline">Link</a> : '—'}</td>
                    <td className="py-3.5 px-4">{u.resultsUrl ? <a href={u.resultsUrl} target="_blank" rel="noreferrer" className="text-amber-600 hover:underline">Link</a> : '—'}</td>
                    <td className="py-3.5 px-4 text-right space-x-1">
                      <button onClick={() => openEdit(u)} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(u.id)} className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
                {tab === 'newspapers' && newspapers.map((n) => (
                  <tr key={n.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{n.nameEn}<div className="text-slate-400 font-normal" style={{ fontFamily: "'Noto Sans Gujarati', sans-serif" }}>{n.nameGu}</div></td>
                    <td className="py-3.5 px-4"><Badge variant="neutral">{n.category}</Badge></td>
                    <td className="py-3.5 px-4"><a href={n.websiteUrl} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline truncate block max-w-[150px]">{n.websiteUrl}</a></td>
                    <td className="py-3.5 px-4">{n.ePaperUrl ? <a href={n.ePaperUrl} target="_blank" rel="noreferrer" className="text-rose-600 hover:underline">ePaper</a> : '—'}</td>
                    <td className="py-3.5 px-4 text-right space-x-1">
                      <button onClick={() => openEdit(n)} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(n.id)} className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-5 relative shadow-2xl my-8">
            <button onClick={() => setShowModal(false)} className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"><X className="w-6 h-6" /></button>
            <h3 className="text-xl font-black text-slate-900">{editingItem ? 'Edit' : 'Add'} {tabLabel}</h3>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* RESOURCE FORM */}
              {tab === 'resources' && <>
                <BilingualInput labelEn="Title" valueEn={resForm.titleEn} valueGu={resForm.titleGu}
                  onChangeEn={(v) => setResForm({ ...resForm, titleEn: v })} onChangeGu={(v) => setResForm({ ...resForm, titleGu: v })} required />
                <BilingualTextarea labelEn="Description" valueEn={resForm.descriptionEn} valueGu={resForm.descriptionGu}
                  onChangeEn={(v) => setResForm({ ...resForm, descriptionEn: v })} onChangeGu={(v) => setResForm({ ...resForm, descriptionGu: v })} />
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Subcategory</label>
                    <select value={resForm.subcategory} onChange={(e) => setResForm({ ...resForm, subcategory: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm">
                      <option value="CCC">CCC Course</option>
                      <option value="COMPUTER_LEARNING">Computer Learning</option>
                      <option value="COMPETITIVE_EXAM">Competitive Exam</option>
                      <option value="GENERAL">General</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Language</label>
                    <select value={resForm.language} onChange={(e) => setResForm({ ...resForm, language: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm">
                      <option value="BOTH">Both</option>
                      <option value="GUJARATI">Gujarati</option>
                      <option value="ENGLISH">English</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">File URL (PDF / Upload path)</label>
                  <input type="text" value={resForm.fileUrl} onChange={(e) => setResForm({ ...resForm, fileUrl: e.target.value })} placeholder="https://... or /uploads/..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">External Download URL</label>
                  <input type="text" value={resForm.externalDownloadUrl} onChange={(e) => setResForm({ ...resForm, externalDownloadUrl: e.target.value })} placeholder="https://drive.google.com/..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                </div>
                <label className="flex items-center space-x-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input type="checkbox" checked={resForm.isFeatured} onChange={(e) => setResForm({ ...resForm, isFeatured: e.target.checked })} />
                  <span>Featured</span>
                </label>
              </>}

              {/* UNIVERSITY FORM */}
              {tab === 'universities' && <>
                <BilingualInput labelEn="University Name" valueEn={uniForm.nameEn} valueGu={uniForm.nameGu}
                  onChangeEn={(v) => setUniForm({ ...uniForm, nameEn: v })} onChangeGu={(v) => setUniForm({ ...uniForm, nameGu: v })} required />
                <BilingualInput labelEn="Location" valueEn={uniForm.locationEn} valueGu={uniForm.locationGu}
                  onChangeEn={(v) => setUniForm({ ...uniForm, locationEn: v })} onChangeGu={(v) => setUniForm({ ...uniForm, locationGu: v })} required />
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Website URL *</label>
                  <input type="url" required value={uniForm.websiteUrl} onChange={(e) => setUniForm({ ...uniForm, websiteUrl: e.target.value })} placeholder="https://www.university.ac.in" className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Admission URL</label>
                    <input type="url" value={uniForm.admissionUrl} onChange={(e) => setUniForm({ ...uniForm, admissionUrl: e.target.value })} placeholder="https://..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Exam URL</label>
                    <input type="url" value={uniForm.examUrl} onChange={(e) => setUniForm({ ...uniForm, examUrl: e.target.value })} placeholder="https://..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Results URL</label>
                    <input type="url" value={uniForm.resultsUrl} onChange={(e) => setUniForm({ ...uniForm, resultsUrl: e.target.value })} placeholder="https://..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Logo URL</label>
                  <input type="url" value={uniForm.logoUrl} onChange={(e) => setUniForm({ ...uniForm, logoUrl: e.target.value })} placeholder="https://..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                </div>
                <BilingualTextarea labelEn="Description" valueEn={uniForm.descriptionEn} valueGu={uniForm.descriptionGu}
                  onChangeEn={(v) => setUniForm({ ...uniForm, descriptionEn: v })} onChangeGu={(v) => setUniForm({ ...uniForm, descriptionGu: v })} />
              </>}

              {/* NEWSPAPER FORM */}
              {tab === 'newspapers' && <>
                <BilingualInput labelEn="Newspaper Name" valueEn={newsForm.nameEn} valueGu={newsForm.nameGu}
                  onChangeEn={(v) => setNewsForm({ ...newsForm, nameEn: v })} onChangeGu={(v) => setNewsForm({ ...newsForm, nameGu: v })} required />
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Website URL *</label>
                  <input type="url" required value={newsForm.websiteUrl} onChange={(e) => setNewsForm({ ...newsForm, websiteUrl: e.target.value })} placeholder="https://www.newspaper.com" className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">ePaper URL</label>
                  <input type="url" value={newsForm.ePaperUrl} onChange={(e) => setNewsForm({ ...newsForm, ePaperUrl: e.target.value })} placeholder="https://epaper.newspaper.com" className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Category</label>
                    <select value={newsForm.category} onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm">
                      <option value="Daily">Daily</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Magazine">Magazine</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Sort Order</label>
                    <input type="number" value={newsForm.sortOrder} onChange={(e) => setNewsForm({ ...newsForm, sortOrder: parseInt(e.target.value) || 0 })} className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Logo URL</label>
                  <input type="url" value={newsForm.logoUrl} onChange={(e) => setNewsForm({ ...newsForm, logoUrl: e.target.value })} placeholder="https://..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                </div>
                <BilingualTextarea labelEn="Description" valueEn={newsForm.descriptionEn} valueGu={newsForm.descriptionGu}
                  onChangeEn={(v) => setNewsForm({ ...newsForm, descriptionEn: v })} onChangeGu={(v) => setNewsForm({ ...newsForm, descriptionGu: v })} />
              </>}

              <div className="pt-4 border-t flex justify-end space-x-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600">Cancel</button>
                <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-md disabled:opacity-60">
                  {saving ? 'Saving...' : `Save ${tabLabel}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
