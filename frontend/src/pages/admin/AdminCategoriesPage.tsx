import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, Tags } from 'lucide-react';
import { api } from '../../services/api';
import { Category } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';
import { BilingualInput } from '../../components/admin/BilingualField';

export const AdminCategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);

  const [form, setForm] = useState({
    type: 'GOVT_JOB',
    nameEn: '',
    nameGu: '',
    slug: '',
    descriptionEn: '',
    descriptionGu: '',
    sortOrder: 0,
    isActive: true,
  });

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get('/categories', {
        params: { type: typeFilter || undefined },
      });
      if (res.data.success) {
        setCategories(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [typeFilter]);

  const openCreateModal = () => {
    setEditingCat(null);
    setForm({
      type: 'GOVT_JOB',
      nameEn: '',
      nameGu: '',
      slug: '',
      descriptionEn: '',
      descriptionGu: '',
      sortOrder: 0,
      isActive: true,
    });
    setShowModal(true);
  };

  const openEditModal = (c: Category) => {
    setEditingCat(c);
    setForm({
      type: c.type,
      nameEn: c.nameEn,
      nameGu: c.nameGu,
      slug: c.slug,
      descriptionEn: c.descriptionEn || '',
      descriptionGu: c.descriptionGu || '',
      sortOrder: c.sortOrder,
      isActive: c.isActive,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await api.delete(`/categories/${id}`);
      fetchCategories();
    } catch (err) {
      console.error('Error deleting category:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCat) {
        await api.put(`/categories/${editingCat.id}`, form);
      } else {
        await api.post('/categories', form);
      }
      setShowModal(false);
      fetchCategories();
    } catch (err) {
      console.error('Error saving category:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Dynamic Category Management</h1>
          <p className="text-xs text-slate-500">
            Create, rename, or reorder categories without modifying application source code
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Category</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? <Spinner /> : <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
              <tr>
                <th className="py-3.5 px-4">Section / Type</th>
                <th className="py-3.5 px-4">English Name</th>
                <th className="py-3.5 px-4">Gujarati Name</th>
                <th className="py-3.5 px-4">Slug</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {categories.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-blue-700">{c.type}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">{c.nameEn}</td>
                  <td className="py-3.5 px-4 text-slate-700">{c.nameGu}</td>
                  <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px]">{c.slug}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={c.isActive ? 'success' : 'neutral'}>
                      {c.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(c)}
                      className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(c.id)}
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
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-black text-slate-900">
              {editingCat ? 'Edit Category' : 'Create Category'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700">Section Type *</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3.5 py-2 border rounded-xl text-sm"
                >
                  <option value="GOVT_JOB">Government Jobs</option>
                  <option value="PRIVATE_JOB">Private Jobs</option>
                  <option value="GOVT_SERVICE">Citizen Services</option>
                  <option value="GOVT_SCHEME">Welfare Schemes</option>
                  <option value="EDUCATION">Education & Study</option>
                  <option value="PRODUCT">IT Products</option>
                  <option value="ARTICLE">Articles & Stories</option>
                  <option value="PROPERTY">Properties</option>
                </select>
              </div>

              <BilingualInput
                labelEn="Name"
                valueEn={form.nameEn}
                valueGu={form.nameGu}
                onChangeEn={(v) => setForm({ ...form, nameEn: v })}
                onChangeGu={(v) => setForm({ ...form, nameGu: v })}
                required
              />

              <div>
                <label className="text-xs font-bold text-slate-700">Slug (Optional)</label>
                <input
                  type="text"
                  placeholder="Leave empty to auto-generate"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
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
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

