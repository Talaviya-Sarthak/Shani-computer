import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, FileCode, ExternalLink } from 'lucide-react';
import { api } from '../../services/api';
import { DynamicPage } from '../../types';
import { BilingualInput, BilingualTextarea } from '../../components/admin/BilingualField';
import { Spinner } from '../../components/common/Spinner';

export const AdminPagesPage: React.FC = () => {
  const [pages, setPages] = useState<DynamicPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPage, setEditingPage] = useState<DynamicPage | null>(null);

  const [form, setForm] = useState({
    titleEn: '',
    titleGu: '',
    slug: '',
    contentEn: '',
    contentGu: '',
  });

  const fetchPages = async () => {
    try {
      setLoading(true);
      const res = await api.get('/pages');
      if (res.data.success) setPages(res.data.data);
    } catch (err) {
      console.error('Error fetching pages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const openCreateModal = () => {
    setEditingPage(null);
    setForm({
      titleEn: '',
      titleGu: '',
      slug: '',
      contentEn: '',
      contentGu: '',
    });
    setShowModal(true);
  };

  const openEditModal = (p: DynamicPage) => {
    setEditingPage(p);
    setForm({
      titleEn: p.titleEn,
      titleGu: p.titleGu,
      slug: p.slug,
      contentEn: p.contentEn,
      contentGu: p.contentGu,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this page?')) return;
    try {
      await api.delete(`/pages/${id}`);
      fetchPages();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingPage) {
        await api.put(`/pages/${editingPage.id}`, form);
      } else {
        await api.post('/pages', form);
      }
      setShowModal(false);
      fetchPages();
    } catch (err) {
      console.error('Save page error:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Dynamic CMS Page Management</h1>
          <p className="text-xs text-slate-500">
            Create custom informational pages, scheme portals, or announcements
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Create Page</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? <Spinner /> : <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
              <tr>
                <th className="py-3.5 px-4">Page Title (EN / GU)</th>
                <th className="py-3.5 px-4">URL Slug</th>
                <th className="py-3.5 px-4">Created Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {pages.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-400">
                    No custom pages created yet.
                  </td>
                </tr>
              ) : (
                pages.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 block">{p.titleEn}</span>
                      <span className="text-slate-500 text-[11px] block">{p.titleGu}</span>
                    </td>
                    <td className="py-3.5 px-4 text-blue-600 font-mono">/p/{p.slug}</td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {new Date(p.createdAt).toLocaleDateString('en-GB')}
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <a
                        href={`/p/${p.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 inline-flex"
                        title="View live page"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => openEditModal(p)}
                        className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-black text-slate-900">
              {editingPage ? 'Edit Page' : 'Create Custom Page'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <BilingualInput
                labelEn="Page Title"
                valueEn={form.titleEn}
                valueGu={form.titleGu}
                onChangeEn={(v) => setForm({ ...form, titleEn: v })}
                onChangeGu={(v) => setForm({ ...form, titleGu: v })}
                required
              />
              <div>
                <label className="text-xs font-bold text-slate-700">URL Slug</label>
                <input
                  type="text"
                  placeholder="e.g. digital-gujarat-scholarship-guide"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className="w-full px-3.5 py-2 border rounded-xl text-sm"
                />
              </div>
              <BilingualTextarea
                labelEn="Page Body"
                valueEn={form.contentEn}
                valueGu={form.contentGu}
                onChangeEn={(v) => setForm({ ...form, contentEn: v })}
                onChangeGu={(v) => setForm({ ...form, contentGu: v })}
                required
                rows={4}
              />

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
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md"
                >
                  Save Page
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

