import React, { useEffect, useState } from 'react';
import { MailCheck, Plus, Search, Edit2, Trash2, ExternalLink, Check, X } from 'lucide-react';
import { api } from '../../services/api';
import { Spinner } from '../../components/common/Spinner';

interface CallLetterItem {
  id: string;
  title: string;
  publishDate: string;
  linkUrl?: string;
  isActive: boolean;
}

export const AdminCallLettersPage: React.FC = () => {
  const [callLetters, setCallLetters] = useState<CallLetterItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CallLetterItem | null>(null);

  // Form State (Simple: title, publication date, publish status, link)
  const [title, setTitle] = useState('');
  const [publishDate, setPublishDate] = useState(new Date().toISOString().split('T')[0]);
  const [linkUrl, setLinkUrl] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCallLetters();
  }, [search]);

  const fetchCallLetters = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/call-letters?status=all&search=${encodeURIComponent(search)}`);
      if (res.data?.success) {
        setCallLetters(res.data.data);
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
    setPublishDate(new Date().toISOString().split('T')[0]);
    setLinkUrl('');
    setIsActive(true);
    setError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: CallLetterItem) => {
    setEditingItem(item);
    setTitle(item.title);
    setPublishDate(new Date(item.publishDate).toISOString().split('T')[0]);
    setLinkUrl(item.linkUrl || '');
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

    try {
      setSaving(true);
      setError(null);

      const payload = {
        title: title.trim(),
        publishDate,
        linkUrl: linkUrl.trim() || null,
        isActive,
      };

      if (editingItem) {
        await api.put(`/call-letters/${editingItem.id}`, payload);
      } else {
        await api.post('/call-letters', payload);
      }

      setIsModalOpen(false);
      fetchCallLetters();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save call letter');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this call letter?')) return;
    try {
      await api.delete(`/call-letters/${id}`);
      fetchCallLetters();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleActive = async (item: CallLetterItem) => {
    try {
      await api.put(`/call-letters/${item.id}`, { isActive: !item.isActive });
      fetchCallLetters();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider mb-1">
            <MailCheck className="w-4 h-4" />
            <span>Service Category 4</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900">Manage Call Letters</h1>
          <p className="text-xs text-slate-500">
            Publish admit cards and call letters (Title, publication date, and publish status only).
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Call Letter</span>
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
            placeholder="Search call letters..."
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <span className="text-xs font-semibold text-slate-500">Total: {callLetters.length}</span>
      </div>

      {/* List Table */}
      {loading ? (
        <Spinner fullPage />
      ) : callLetters.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <MailCheck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No Call Letters Found</h3>
          <p className="text-xs text-slate-500 mt-1">Click "Add Call Letter" to publish a new exam admit card.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
                <th className="py-3.5 px-4">Call Letter Title</th>
                <th className="py-3.5 px-4">Publication Date</th>
                <th className="py-3.5 px-4">Download / Link URL</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {callLetters.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{item.title}</td>
                  <td className="py-3.5 px-4 text-slate-600 text-xs">
                    {new Date(item.publishDate).toLocaleDateString('en-GB')}
                  </td>
                  <td className="py-3.5 px-4 text-xs">
                    {item.linkUrl ? (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline flex items-center gap-1"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span className="truncate max-w-xs">{item.linkUrl}</span>
                      </a>
                    ) : (
                      <span className="text-slate-400 italic">None</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleToggleActive(item)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                        item.isActive
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {item.isActive ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                      <span>{item.isActive ? 'Published' : 'Hidden'}</span>
                    </button>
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <h2 className="text-lg font-black text-slate-900">
              {editingItem ? 'Edit Call Letter' : 'Add New Call Letter'}
            </h2>

            {error && <div className="p-3 bg-red-50 text-red-700 rounded-lg text-xs font-medium">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Call Letter Title (નામ / કોલ લેટર શીર્ષક) *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. GSSSB Clerk Exam Call Letter Download 2026"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Publication Date (પ્રકાશન તારીખ) *
                </label>
                <input
                  type="date"
                  required
                  value={publishDate}
                  onChange={(e) => setPublishDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Download Link / Official Portal URL (ડાઉનલોડ લિંક)
                </label>
                <input
                  type="url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://ojas.gujarat.gov.in"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="callLetterActive"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <label htmlFor="callLetterActive" className="text-sm font-semibold text-slate-800">
                  Publish on website (સક્રિય / પ્રકાશિત કરો)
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
                  className="px-5 py-2 text-sm font-bold text-white bg-purple-600 hover:bg-purple-700 rounded-xl shadow-sm transition disabled:opacity-50"
                >
                  {saving ? 'Saving...' : editingItem ? 'Update Call Letter' : 'Publish Call Letter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

