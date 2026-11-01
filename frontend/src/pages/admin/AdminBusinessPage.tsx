import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, Monitor, Laptop } from 'lucide-react';
import { api } from '../../services/api';
import { BusinessService, Product } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';
import { BilingualInput, BilingualTextarea } from '../../components/admin/BilingualField';

export const AdminBusinessPage: React.FC = () => {
  const [tab, setTab] = useState<'services' | 'products'>('services');
  const [services, setServices] = useState<BusinessService[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  const [serviceForm, setServiceForm] = useState({
    titleEn: '',
    titleGu: '',
    shortDescEn: '',
    shortDescGu: '',
    descriptionEn: '',
    descriptionGu: '',
    estimatedTime: '',
  });

  const [productForm, setProductForm] = useState({
    nameEn: '',
    nameGu: '',
    price: '',
    descriptionEn: '',
    descriptionGu: '',
    availability: 'IN_STOCK',
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      if (tab === 'services') {
        const res = await api.get('/business/services');
        if (res.data.success) setServices(res.data.data);
      } else {
        const res = await api.get('/business/products?limit=50');
        if (res.data.success) setProducts(res.data.data.items);
      }
    } catch (err) {
      console.error('Error fetching business items:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [tab]);

  const openCreateModal = () => {
    setEditingItem(null);
    if (tab === 'services') {
      setServiceForm({
        titleEn: '',
        titleGu: '',
        shortDescEn: '',
        shortDescGu: '',
        descriptionEn: '',
        descriptionGu: '',
        estimatedTime: '24 Hours',
      });
    } else {
      setProductForm({
        nameEn: '',
        nameGu: '',
        price: '',
        descriptionEn: '',
        descriptionGu: '',
        availability: 'IN_STOCK',
      });
    }
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      const endpoint = tab === 'services' ? `/business/services/${id}` : `/business/products/${id}`;
      await api.delete(endpoint);
      fetchData();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (tab === 'services') {
        if (editingItem) await api.put(`/business/services/${editingItem.id}`, serviceForm);
        else await api.post('/business/services', serviceForm);
      } else {
        const payload = {
          ...productForm,
          price: productForm.price ? parseFloat(productForm.price) : null,
        };
        if (editingItem) await api.put(`/business/products/${editingItem.id}`, payload);
        else await api.post('/business/products', payload);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      console.error('Save error:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Shani Computer Services & Products</h1>
          <p className="text-xs text-slate-500">Manage repair offerings, upgrades, and IT hardware catalog</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-slate-200 p-1 rounded-xl flex space-x-1">
            <button
              onClick={() => setTab('services')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                tab === 'services' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Repair Services
            </button>
            <button
              onClick={() => setTab('products')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                tab === 'products' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Product Catalogue
            </button>
          </div>

          <button
            onClick={openCreateModal}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add {tab === 'services' ? 'Service' : 'Product'}</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? <Spinner /> : tab === 'services' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="py-3.5 px-4">Service Title</th>
                  <th className="py-3.5 px-4">Estimated Turnaround</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {services.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 block">{s.titleEn}</span>
                      <span className="text-slate-500 text-[11px] block">{s.titleGu}</span>
                    </td>
                    <td className="py-3.5 px-4">{s.estimatedTime || 'N/A'}</td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => handleDelete(s.id)}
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
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="py-3.5 px-4">Product Name</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Availability</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{p.nameEn}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {p.price ? `₹${p.price.toLocaleString('en-IN')}` : 'Call'}
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge variant={p.availability === 'IN_STOCK' ? 'success' : 'neutral'}>
                        {p.availability}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => handleDelete(p.id)}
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
        ) : null}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl my-8">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-black text-slate-900">
              {editingItem ? 'Edit' : 'Add'} {tab === 'services' ? 'Computer Service' : 'Product'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {tab === 'services' ? (
                <>
                  <BilingualInput
                    labelEn="Title"
                    valueEn={serviceForm.titleEn}
                    valueGu={serviceForm.titleGu}
                    onChangeEn={(v) => setServiceForm({ ...serviceForm, titleEn: v })}
                    onChangeGu={(v) => setServiceForm({ ...serviceForm, titleGu: v })}
                    required
                  />
                  <BilingualInput
                    labelEn="Short Summary"
                    valueEn={serviceForm.shortDescEn}
                    valueGu={serviceForm.shortDescGu}
                    onChangeEn={(v) => setServiceForm({ ...serviceForm, shortDescEn: v })}
                    onChangeGu={(v) => setServiceForm({ ...serviceForm, shortDescGu: v })}
                    required
                  />
                  <BilingualTextarea
                    labelEn="Description"
                    valueEn={serviceForm.descriptionEn}
                    valueGu={serviceForm.descriptionGu}
                    onChangeEn={(v) => setServiceForm({ ...serviceForm, descriptionEn: v })}
                    onChangeGu={(v) => setServiceForm({ ...serviceForm, descriptionGu: v })}
                    required
                    rows={2}
                  />
                </>
              ) : (
                <>
                  <BilingualInput
                    labelEn="Product Name"
                    valueEn={productForm.nameEn}
                    valueGu={productForm.nameGu}
                    onChangeEn={(v) => setProductForm({ ...productForm, nameEn: v })}
                    onChangeGu={(v) => setProductForm({ ...productForm, nameGu: v })}
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700">Price (₹)</label>
                      <input
                        type="number"
                        placeholder="e.g. 24999"
                        value={productForm.price}
                        onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                        className="w-full px-3.5 py-2 border rounded-xl text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700">Availability</label>
                      <select
                        value={productForm.availability}
                        onChange={(e) => setProductForm({ ...productForm, availability: e.target.value })}
                        className="w-full px-3.5 py-2 border rounded-xl text-sm"
                      >
                        <option value="IN_STOCK">In Stock</option>
                        <option value="OUT_OF_STOCK">Out of Stock</option>
                        <option value="ON_DEMAND">On Demand</option>
                      </select>
                    </div>
                  </div>
                  <BilingualTextarea
                    labelEn="Description"
                    valueEn={productForm.descriptionEn}
                    valueGu={productForm.descriptionGu}
                    onChangeEn={(v) => setProductForm({ ...productForm, descriptionEn: v })}
                    onChangeGu={(v) => setProductForm({ ...productForm, descriptionGu: v })}
                    required
                    rows={2}
                  />
                </>
              )}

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
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

