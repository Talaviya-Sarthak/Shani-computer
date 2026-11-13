import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Plus, Edit, Trash2, X, Landmark, CheckCircle } from 'lucide-react';
import { api } from '../../services/api';
import { GovernmentService, GovernmentScheme } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';
import { BilingualInput, BilingualTextarea } from '../../components/admin/BilingualField';
import { RichTextEditor } from '../../components/common/RichTextEditor';
import { FileUpload } from '../../components/common/FileUpload';

export const AdminGovtPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'services' | 'schemes'>('services');
  const [services, setServices] = useState<GovernmentService[]>([]);
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingItem, setEditingItem] = useState<any>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { tab } = useParams<{ tab?: string }>();
  const isFormPage = location.pathname.endsWith('/new') || location.pathname.endsWith('/edit');

  const [formData, setFormData] = useState({
    titleEn: '',
    titleGu: '',
    descriptionEn: '',
    descriptionGu: '',
    imageUrl: '',
    shortDescriptionGu: '',
    publicationDate: '',
    status: 'DRAFT' as 'DRAFT' | 'PUBLISHED',
    eligibilityEn: '',
    eligibilityGu: '',
    documentsEn: '',
    documentsGu: '',
    processEn: '',
    processGu: '',
    feesEn: '',
    feesGu: '',
    benefitsEn: '',
    benefitsGu: '',
    officialPortalUrl: '',
    applyUrl: '',
    isFeatured: false,
    isActive: true,
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'services') {
        const res = await api.get('/government/services?limit=50');
        if (res.data.success) setServices(res.data.data.items);
      } else {
        const res = await api.get('/government/schemes?limit=50');
        if (res.data.success) setSchemes(res.data.data.items);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  useEffect(() => {
    if (tab === 'services' || tab === 'schemes') {
      setActiveTab(tab);
    }
  }, [tab]);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      titleEn: '',
      titleGu: '',
      descriptionEn: '',
      descriptionGu: '',
      imageUrl: '',
      shortDescriptionGu: '',
      publicationDate: '',
      status: 'DRAFT',
      eligibilityEn: '',
      eligibilityGu: '',
      documentsEn: '',
      documentsGu: '',
      processEn: '',
      processGu: '',
      feesEn: '',
      feesGu: '',
      benefitsEn: '',
      benefitsGu: '',
      officialPortalUrl: '',
      applyUrl: '',
      isFeatured: false,
      isActive: true,
    });
    navigate(`/admin/government/${activeTab}/new`);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setFormData({
      titleEn: item.titleEn,
      titleGu: item.titleGu,
      descriptionEn: item.descriptionEn,
      descriptionGu: item.descriptionGu,
      imageUrl: item.imageUrl || '',
      shortDescriptionGu: item.shortDescriptionGu || '',
      publicationDate: item.publicationDate ? item.publicationDate.substring(0, 10) : '',
      status: item.status || (item.isActive ? 'PUBLISHED' : 'DRAFT'),
      eligibilityEn: item.eligibilityEn || '',
      eligibilityGu: item.eligibilityGu || '',
      documentsEn: item.documentsEn || '',
      documentsGu: item.documentsGu || '',
      processEn: item.processEn || '',
      processGu: item.processGu || '',
      feesEn: item.feesEn || '',
      feesGu: item.feesGu || '',
      benefitsEn: item.benefitsEn || '',
      benefitsGu: item.benefitsGu || '',
      officialPortalUrl: item.officialPortalUrl || '',
      applyUrl: item.applyUrl || '',
      isFeatured: item.isFeatured,
      isActive: item.isActive,
    });
    navigate(`/admin/government/${activeTab}/${item.id}/edit`);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try {
      const endpoint = activeTab === 'services' ? `/government/services/${id}` : `/government/schemes/${id}`;
      await api.delete(endpoint);
      fetchData();
    } catch (err) {
      console.error('Error deleting item:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const endpoint = activeTab === 'services' ? '/government/services' : '/government/schemes';
      const payload = activeTab === 'schemes'
        ? formData
        : (({ imageUrl, shortDescriptionGu, publicationDate, status, ...serviceData }) => serviceData)(formData);
      if (editingItem) {
        await api.put(`${endpoint}/${editingItem.id}`, payload);
      } else {
        await api.post(endpoint, payload);
      }
      navigate('/admin/government');
      fetchData();
    } catch (err) {
      console.error('Error saving item:', err);
    }
  };

  const items = activeTab === 'services' ? services : schemes;

  return (
    <div className="space-y-6">
      <div className={isFormPage ? 'hidden' : 'contents'}>
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Government Services & Schemes</h1>
          <p className="text-xs text-slate-500">Manage PAN, Passport, Ration, MYSY, and state welfare policies</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-slate-200 p-1 rounded-xl flex space-x-1">
            <button
              onClick={() => setActiveTab('services')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'services' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Citizen Services
            </button>
            <button
              onClick={() => setActiveTab('schemes')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'schemes' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Welfare Schemes
            </button>
          </div>

          <button
            onClick={openCreateModal}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add {activeTab === 'services' ? 'Service' : 'Scheme'}</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? <Spinner /> : <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
              <tr>
                <th className="py-3.5 px-4">Title (EN / GU)</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Portal Link</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-900 block">{item.titleEn}</span>
                    <span className="text-slate-500 text-[11px] block">{item.titleGu}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={item.isActive ? 'success' : 'neutral'}>
                      {item.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 truncate max-w-xs">
                    {item.officialPortalUrl || item.applyUrl || 'N/A'}
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(item)}
                      className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                      title="Delete"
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
      </div>

      {/* Inline add/edit form */}
      {isFormPage && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="space-y-6 relative">
            <button
              onClick={() => navigate('/admin/government')}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-black text-slate-900">
              {editingItem ? 'Edit' : 'Add'} {activeTab === 'services' ? 'Service' : 'Scheme'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
              <BilingualInput
                labelEn="Title"
                valueEn={formData.titleEn}
                valueGu={formData.titleGu}
                onChangeEn={(v) => setFormData({ ...formData, titleEn: v })}
                onChangeGu={(v) => setFormData({ ...formData, titleGu: v })}
                required
              />

              {activeTab === 'schemes' && (
                <>
                  <FileUpload label="Display Image (લિસ્ટિંગ ફોટો)" value={formData.imageUrl} onChange={(url) => setFormData({ ...formData, imageUrl: url })} folder="government-schemes" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="space-y-1 text-xs font-bold text-slate-700">Short Description<textarea value={formData.shortDescriptionGu} onChange={(e) => setFormData({ ...formData, shortDescriptionGu: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm" rows={3} /></label>
                    <div className="space-y-2"><label className="text-xs font-bold text-slate-700">Publication Date<input type="date" value={formData.publicationDate} onChange={(e) => setFormData({ ...formData, publicationDate: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm" /></label><select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as 'DRAFT' | 'PUBLISHED' })} className="w-full px-3.5 py-2 border rounded-xl text-sm"><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option></select></div>
                  </div>
                </>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase block">
                  Description in Gujarati (વિગતવાર માહિતી - ગુજરાતીમાં) *
                </label>
                <p className="text-xs text-slate-500 mb-2">
                  Rich Text Editor: Bold, Italic, Headings, Lists, Alignment, Links. English translation is automatically handled on the frontend.
                </p>
                <RichTextEditor
                  value={formData.descriptionGu}
                  onChange={(html) =>
                    setFormData({ ...formData, descriptionGu: html, descriptionEn: html })
                  }
                />
              </div>

              <BilingualTextarea
                labelEn="Required Documents"
                valueEn={formData.documentsEn}
                valueGu={formData.documentsGu}
                onChangeEn={(v) => setFormData({ ...formData, documentsEn: v })}
                onChangeGu={(v) => setFormData({ ...formData, documentsGu: v })}
                rows={3}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Official Portal URL</label>
                  <input
                    type="url"
                    value={formData.officialPortalUrl}
                    onChange={(e) => setFormData({ ...formData, officialPortalUrl: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Application Form URL</label>
                  <input
                    type="url"
                    value={formData.applyUrl}
                    onChange={(e) => setFormData({ ...formData, applyUrl: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="pt-4 border-t flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => navigate('/admin/government')}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md"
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
