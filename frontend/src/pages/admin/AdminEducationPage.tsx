import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, GraduationCap, Download, ExternalLink } from 'lucide-react';
import { api } from '../../services/api';
import { EducationalResource, University, Newspaper } from '../../types';
import { Badge } from '../../components/common/Badge';
import { BilingualInput, BilingualTextarea } from '../../components/admin/BilingualField';

export const AdminEducationPage: React.FC = () => {
  const [tab, setTab] = useState<'resources' | 'universities' | 'newspapers'>('resources');
  const [resources, setResources] = useState<EducationalResource[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [newspapers, setNewspapers] = useState<Newspaper[]>([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Form states for resource
  const [resForm, setResForm] = useState({
    titleEn: '',
    titleGu: '',
    subcategory: 'CCC',
    descriptionEn: '',
    descriptionGu: '',
    fileUrl: '',
    externalDownloadUrl: '',
    language: 'BOTH',
    isFeatured: false,
    isActive: true,
  });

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
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [tab]);

  const openCreateModal = () => {
    setEditingItem(null);
    setResForm({
      titleEn: '',
      titleGu: '',
      subcategory: 'CCC',
      descriptionEn: '',
      descriptionGu: '',
      fileUrl: '',
      externalDownloadUrl: '',
      language: 'BOTH',
      isFeatured: false,
      isActive: true,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      if (tab === 'resources') await api.delete(`/education/resources/${id}`);
      else if (tab === 'universities') await api.delete(`/education/universities/${id}`);
      else await api.delete(`/education/newspapers/${id}`);
      fetchData();
    } catch (err) {
      console.error('Error deleting:', err);
    }
  };

  const handleResourceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await api.put(`/education/resources/${editingItem.id}`, resForm);
      } else {
        await api.post('/education/resources', resForm);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      console.error('Error saving resource:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Education & Resource Center</h1>
          <p className="text-xs text-slate-500">Manage CCC study materials, university directories, and newspapers</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-slate-200 p-1 rounded-xl flex space-x-1">
            <button
              onClick={() => setTab('resources')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                tab === 'resources' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Study Materials
            </button>
            <button
              onClick={() => setTab('universities')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                tab === 'universities' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Universities
            </button>
            <button
              onClick={() => setTab('newspapers')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                tab === 'newspapers' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Newspapers
            </button>
          </div>

          {tab === 'resources' && (
            <button
              onClick={openCreateModal}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Resource</span>
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {tab === 'resources' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="py-3.5 px-4">Title</th>
                  <th className="py-3.5 px-4">Subcategory</th>
                  <th className="py-3.5 px-4">Language</th>
                  <th className="py-3.5 px-4">File Link</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {resources.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{r.titleEn}</td>
                    <td className="py-3.5 px-4">
                      <Badge variant="neutral">{r.subcategory}</Badge>
                    </td>
                    <td className="py-3.5 px-4">{r.language}</td>
                    <td className="py-3.5 px-4 truncate max-w-xs">{r.fileUrl || 'N/A'}</td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => handleDelete(r.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'universities' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="py-3.5 px-4">University Name</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Website</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {universities.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{u.nameEn}</td>
                    <td className="py-3.5 px-4">{u.locationEn}</td>
                    <td className="py-3.5 px-4 text-blue-600">{u.websiteUrl}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleDelete(u.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'newspapers' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="py-3.5 px-4">Newspaper Name</th>
                  <th className="py-3.5 px-4">Official Portal</th>
                  <th className="py-3.5 px-4">ePaper Link</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {newspapers.map((n) => (
                  <tr key={n.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{n.nameEn}</td>
                    <td className="py-3.5 px-4 text-blue-600">{n.websiteUrl}</td>
                    <td className="py-3.5 px-4 text-rose-600">{n.ePaperUrl || 'N/A'}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleDelete(n.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal for Resource */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl my-8">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-black text-slate-900">Add Study Material / PDF</h3>

            <form onSubmit={handleResourceSubmit} className="space-y-4">
              <BilingualInput
                labelEn="Title"
                valueEn={resForm.titleEn}
                valueGu={resForm.titleGu}
                onChangeEn={(v) => setResForm({ ...resForm, titleEn: v })}
                onChangeGu={(v) => setResForm({ ...resForm, titleGu: v })}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Subcategory *</label>
                  <select
                    value={resForm.subcategory}
                    onChange={(e) => setResForm({ ...resForm, subcategory: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  >
                    <option value="CCC">CCC Course & Exam Material</option>
                    <option value="COMPUTER_LEARNING">Computer Basics & Shortcuts</option>
                    <option value="COMPETITIVE_EXAM">Competitive Exam (GPSC, Police, Talati)</option>
                    <option value="GENERAL">General Educational Notes</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Language</label>
                  <select
                    value={resForm.language}
                    onChange={(e) => setResForm({ ...resForm, language: e.target.value as any })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  >
                    <option value="BOTH">Bilingual (Both)</option>
                    <option value="GUJARATI">Gujarati Only</option>
                    <option value="ENGLISH">English Only</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">PDF File URL</label>
                <input
                  type="text"
                  placeholder="/uploads/education/filename.pdf or external URL"
                  value={resForm.fileUrl}
                  onChange={(e) => setResForm({ ...resForm, fileUrl: e.target.value })}
                  className="w-full px-3.5 py-2 border rounded-xl text-sm"
                />
              </div>

              <div className="pt-4 border-t flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-md"
                >
                  Save Resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

