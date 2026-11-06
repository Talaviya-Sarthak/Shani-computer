import React, { useEffect, useState } from 'react';
import { GraduationCap, Plus, Search, Edit2, Trash2, Check, X, Star } from 'lucide-react';
import { api } from '../../services/api';
import { Spinner } from '../../components/common/Spinner';
import { RichTextEditor } from '../../components/common/RichTextEditor';
import { FileUpload } from '../../components/common/FileUpload';

interface AdmissionItem {
  id: string;
  title: string;
  slug: string;
  instituteName?: string;
  courses?: string;
  eligibility?: string;
  description: string;
  applyUrl?: string;
  notificationUrl?: string;
  startDate?: string;
  endDate?: string;
  imageUrl?: string;
  shortDescription?: string;
  publicationDate?: string;
  status?: 'DRAFT' | 'PUBLISHED';
  isFeatured: boolean;
  isActive: boolean;
}

export const AdminAdmissionsPage: React.FC = () => {
  const [admissions, setAdmissions] = useState<AdmissionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AdmissionItem | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [instituteName, setInstituteName] = useState('');
  const [courses, setCourses] = useState('');
  const [eligibility, setEligibility] = useState('');
  const [description, setDescription] = useState('');
  const [applyUrl, setApplyUrl] = useState('');
  const [notificationUrl, setNotificationUrl] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [publicationDate, setPublicationDate] = useState('');
  const [status, setStatus] = useState<'DRAFT' | 'PUBLISHED'>('DRAFT');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAdmissions();
  }, [search]);

  const fetchAdmissions = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/admissions?status=all&search=${encodeURIComponent(search)}`);
      if (res.data?.success) {
        setAdmissions(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setTitle('');
    setInstituteName('');
    setCourses('');
    setEligibility('');
    setDescription('');
    setApplyUrl('');
    setNotificationUrl('');
    setStartDate('');
    setEndDate('');
    setImageUrl('');
    setShortDescription('');
    setPublicationDate('');
    setStatus('DRAFT');
    setIsFeatured(false);
    setIsActive(true);
    setError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: AdmissionItem) => {
    setEditingItem(item);
    setTitle(item.title);
    setInstituteName(item.instituteName || '');
    setCourses(item.courses || '');
    setEligibility(item.eligibility || '');
    setDescription(item.description);
    setApplyUrl(item.applyUrl || '');
    setNotificationUrl(item.notificationUrl || '');
    setStartDate(item.startDate ? new Date(item.startDate).toISOString().split('T')[0] : '');
    setEndDate(item.endDate ? new Date(item.endDate).toISOString().split('T')[0] : '');
    setImageUrl(item.imageUrl || '');
    setShortDescription(item.shortDescription || '');
    setPublicationDate(item.publicationDate ? item.publicationDate.substring(0, 10) : '');
    setStatus(item.status || (item.isActive ? 'PUBLISHED' : 'DRAFT'));
    setIsFeatured(item.isFeatured);
    setIsActive(item.isActive);
    setError(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    if (!description.trim()) {
      setError('Description is required (Gujarati rich text)');
      return;
    }

    try {
      setSaving(true);
      setError(null);

      const payload = {
        title: title.trim(),
        instituteName: instituteName.trim() || null,
        courses: courses.trim() || null,
        eligibility: eligibility.trim() || null,
        description,
        applyUrl: applyUrl.trim() || null,
        notificationUrl: notificationUrl.trim() || null,
        startDate: startDate || null,
        endDate: endDate || null,
        imageUrl: imageUrl || null,
        shortDescription: shortDescription || null,
        detailedDescription: description,
        publicationDate: publicationDate || null,
        status,
        isFeatured,
        isActive,
      };

      if (editingItem) {
        await api.put(`/admissions/${editingItem.id}`, payload);
      } else {
        await api.post('/admissions', payload);
      }

      setIsModalOpen(false);
      fetchAdmissions();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save admission');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this admission record?')) return;
    try {
      await api.delete(`/admissions/${id}`);
      fetchAdmissions();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-600 font-bold text-xs uppercase tracking-wider mb-1">
            <GraduationCap className="w-4 h-4" />
            <span>Service Category 6</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900">Manage Admissions</h1>
          <p className="text-xs text-slate-500">
            Publish college, university, and competitive course admissions with Rich Text formatting.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Admission</span>
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search admissions..."
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>
        <span className="text-xs font-semibold text-slate-500">Total: {admissions.length}</span>
      </div>

      {/* List Table */}
      {loading ? (
        <Spinner fullPage />
      ) : admissions.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <GraduationCap className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No Admissions Found</h3>
          <p className="text-xs text-slate-500 mt-1">Click "Add Admission" to publish an admission notice.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
                <th className="py-3.5 px-4">Title / Program</th>
                <th className="py-3.5 px-4">Institute</th>
                <th className="py-3.5 px-4">End Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {admissions.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition">
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    <div className="flex items-center gap-1.5">
                      {item.isFeatured && <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />}
                      <span>{item.title}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 text-xs">{item.instituteName || '-'}</td>
                  <td className="py-3.5 px-4 text-slate-600 text-xs">
                    {item.endDate ? new Date(item.endDate).toLocaleDateString('en-GB') : '-'}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        item.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {item.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl space-y-4 my-8">
            <h2 className="text-lg font-black text-slate-900">
              {editingItem ? 'Edit Admission' : 'Add New Admission'}
            </h2>

            {error && <div className="p-3 bg-red-50 text-red-700 rounded-lg text-xs font-medium">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Admission Title (શીર્ષક) *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. ITI Gujarat Admission 2026 Online Form"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Institute / University Name (સંસ્થાનું નામ)
                  </label>
                  <input
                    type="text"
                    value={instituteName}
                    onChange={(e) => setInstituteName(e.target.value)}
                    placeholder="e.g. Gujarat Technological University (GTU)"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Courses Offered (કોર્સની વિગત)
                  </label>
                  <input
                    type="text"
                    value={courses}
                    onChange={(e) => setCourses(e.target.value)}
                    placeholder="e.g. Diploma, B.Tech, MCA, ITI Trades"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Eligibility (લાયકાત)
                  </label>
                  <input
                    type="text"
                    value={eligibility}
                    onChange={(e) => setEligibility(e.target.value)}
                    placeholder="e.g. 10th Pass / 12th Pass"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Last Date (છેલ્લી તારીખ)
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Apply Online URL (અરજી કરવાની લિંક)
                  </label>
                  <input
                    type="url"
                    value={applyUrl}
                    onChange={(e) => setApplyUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Notification PDF URL (નોટિફિકેશન લિંક)
                  </label>
                  <input
                    type="url"
                    value={notificationUrl}
                    onChange={(e) => setNotificationUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>

              {/* Direct File Upload for Banner/Image */}
              <div>
                <FileUpload
                  label="Admission Banner / Image (ફોટો અપલોડ કરો)"
                  value={imageUrl}
                  onChange={setImageUrl}
                  folder="admissions"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="text-xs font-bold text-slate-700">Short Description<textarea value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} className="w-full px-3 py-2 border rounded-xl text-sm" rows={3} /></label>
                <div className="space-y-2"><label className="text-xs font-bold text-slate-700">Publication Date<input type="date" value={publicationDate} onChange={(e) => setPublicationDate(e.target.value)} className="w-full px-3 py-2 border rounded-xl text-sm" /></label><select value={status} onChange={(e) => setStatus(e.target.value as 'DRAFT' | 'PUBLISHED')} className="w-full px-3 py-2 border rounded-xl text-sm"><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option></select></div>
              </div>

              {/* Rich Text Editor for Gujarati Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Admission Description in Gujarati (સંપૂર્ણ વિગતો - ગુજરાતીમાં) *
                </label>
                <p className="text-xs text-slate-500 mb-2">
                  Use toolbar formatting (bold, italic, bullet lists, headings, links). On the public website, English visitors see automatic translation.
                </p>
                <RichTextEditor value={description} onChange={setDescription} />
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500"
                  />
                  <span className="text-sm font-semibold text-slate-800">Featured (મુખ્ય સૂચના)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500"
                  />
                  <span className="text-sm font-semibold text-slate-800">Publish Immediately</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 text-sm font-bold text-white bg-cyan-600 hover:bg-cyan-700 rounded-xl shadow-sm transition disabled:opacity-50"
                >
                  {saving ? 'Saving...' : editingItem ? 'Update Admission' : 'Publish Admission'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
