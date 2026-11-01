import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, FileText, Eye } from 'lucide-react';
import { api } from '../../services/api';
import { Article } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';
import { BilingualInput, BilingualTextarea } from '../../components/admin/BilingualField';

export const AdminArticlesPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);

  const [form, setForm] = useState({
    titleEn: '',
    titleGu: '',
    summaryEn: '',
    summaryGu: '',
    contentEn: '',
    contentGu: '',
    authorName: 'Shani Computer Editorial',
    tags: '',
    isFeatured: false,
    isPublished: true,
  });

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const res = await api.get('/articles?limit=50');
      if (res.data.success) setArticles(res.data.data.items);
    } catch (err) {
      console.error('Error fetching articles:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const openCreateModal = () => {
    setEditingArticle(null);
    setForm({
      titleEn: '',
      titleGu: '',
      summaryEn: '',
      summaryGu: '',
      contentEn: '',
      contentGu: '',
      authorName: 'Shani Computer Editorial',
      tags: '',
      isFeatured: false,
      isPublished: true,
    });
    setShowModal(true);
  };

  const openEditModal = (art: Article) => {
    setEditingArticle(art);
    setForm({
      titleEn: art.titleEn,
      titleGu: art.titleGu,
      summaryEn: art.summaryEn,
      summaryGu: art.summaryGu,
      contentEn: art.contentEn,
      contentGu: art.contentGu,
      authorName: art.authorName,
      tags: art.tags || '',
      isFeatured: art.isFeatured,
      isPublished: art.isPublished,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this article?')) return;
    try {
      await api.delete(`/articles/${id}`);
      fetchArticles();
    } catch (err) {
      console.error('Delete article error:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingArticle) {
        await api.put(`/articles/${editingArticle.id}`, form);
      } else {
        await api.post('/articles', form);
      }
      setShowModal(false);
      fetchArticles();
    } catch (err) {
      console.error('Save article error:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Inspire Stories & Articles</h1>
          <p className="text-xs text-slate-500">Publish Gujarat success stories, IT guides, and announcements</p>
        </div>
        <button
          onClick={openCreateModal}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Write Article</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? <Spinner /> : <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
              <tr>
                <th className="py-3.5 px-4">Title</th>
                <th className="py-3.5 px-4">Author</th>
                <th className="py-3.5 px-4">Views</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {articles.map((art) => (
                <tr key={art.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-900 block">{art.titleEn}</span>
                    <span className="text-slate-500 text-[11px] block">{art.titleGu}</span>
                  </td>
                  <td className="py-3.5 px-4">{art.authorName}</td>
                  <td className="py-3.5 px-4 font-bold">{art.viewCount}</td>
                  <td className="py-3.5 px-4">{new Date(art.publishedAt).toLocaleDateString('en-GB')}</td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(art)}
                      className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(art.id)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl my-8">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-black text-slate-900">
              {editingArticle ? 'Edit Article' : 'Write New Article'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
              <BilingualInput
                labelEn="Title"
                valueEn={form.titleEn}
                valueGu={form.titleGu}
                onChangeEn={(v) => setForm({ ...form, titleEn: v })}
                onChangeGu={(v) => setForm({ ...form, titleGu: v })}
                required
              />
              <BilingualTextarea
                labelEn="Summary"
                valueEn={form.summaryEn}
                valueGu={form.summaryGu}
                onChangeEn={(v) => setForm({ ...form, summaryEn: v })}
                onChangeGu={(v) => setForm({ ...form, summaryGu: v })}
                required
                rows={2}
              />
              <BilingualTextarea
                labelEn="Full Content"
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
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md"
                >
                  Publish Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

