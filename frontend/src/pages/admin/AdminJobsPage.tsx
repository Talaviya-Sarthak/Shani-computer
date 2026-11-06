import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Check, X, Search, Briefcase } from 'lucide-react';
import { api } from '../../services/api';
import { GovernmentJob, Category } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';
import { BilingualInput } from '../../components/admin/BilingualField';
import { RichTextEditor } from '../../components/common/RichTextEditor';
import { FileUpload } from '../../components/common/FileUpload';

export const AdminJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<GovernmentJob[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState<GovernmentJob | null>(null);

  const [formData, setFormData] = useState({
    titleEn: '',
    titleGu: '',
    organizationEn: '',
    organizationGu: '',
    advtNumber: '',
    totalVacancies: '',
    qualificationEn: '',
    qualificationGu: '',
    ageLimit: '',
    salaryEn: '',
    salaryGu: '',
    startDate: '',
    endDate: '',
    applyUrl: '',
    officialPdfUrl: '',
    descriptionEn: '',
    descriptionGu: '',
    imageUrl: '',
    shortDescriptionGu: '',
    publicationDate: '',
    status: 'DRAFT' as 'DRAFT' | 'PUBLISHED',
    categoryId: '',
    isFeatured: false,
    isActive: true,
  });

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const [jobsRes, catsRes] = await Promise.all([
        api.get('/jobs/govt?status=all&limit=50'),
        api.get('/categories?type=GOVT_JOB'),
      ]);
      if (jobsRes.data.success) setJobs(jobsRes.data.data.items);
      if (catsRes.data.success) setCategories(catsRes.data.data);
    } catch (err) {
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const openCreateModal = () => {
    setEditingJob(null);
    setFormData({
      titleEn: '',
      titleGu: '',
      organizationEn: '',
      organizationGu: '',
      advtNumber: '',
      totalVacancies: '',
      qualificationEn: '',
      qualificationGu: '',
      ageLimit: '',
      salaryEn: '',
      salaryGu: '',
      startDate: '',
      endDate: '',
      applyUrl: '',
      officialPdfUrl: '',
      descriptionEn: '',
      descriptionGu: '',
      imageUrl: '',
      shortDescriptionGu: '',
      publicationDate: '',
      status: 'DRAFT',
      categoryId: categories[0]?.id || '',
      isFeatured: false,
      isActive: true,
    });
    setShowModal(true);
  };

  const openEditModal = (job: GovernmentJob) => {
    setEditingJob(job);
    setFormData({
      titleEn: job.titleEn,
      titleGu: job.titleGu,
      organizationEn: job.organizationEn,
      organizationGu: job.organizationGu,
      advtNumber: job.advtNumber || '',
      totalVacancies: job.totalVacancies ? String(job.totalVacancies) : '',
      qualificationEn: job.qualificationEn,
      qualificationGu: job.qualificationGu,
      ageLimit: job.ageLimit || '',
      salaryEn: job.salaryEn || '',
      salaryGu: job.salaryGu || '',
      startDate: job.startDate ? job.startDate.substring(0, 10) : '',
      endDate: job.endDate ? job.endDate.substring(0, 10) : '',
      applyUrl: job.applyUrl || '',
      officialPdfUrl: job.officialPdfUrl || '',
      descriptionEn: job.descriptionEn,
      descriptionGu: job.descriptionGu,
      imageUrl: job.imageUrl || '',
      shortDescriptionGu: job.shortDescriptionGu || '',
      publicationDate: job.publicationDate ? job.publicationDate.substring(0, 10) : '',
      status: job.status || (job.isActive ? 'PUBLISHED' : 'DRAFT'),
      categoryId: job.categoryId || '',
      isFeatured: job.isFeatured,
      isActive: job.isActive,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this job posting?')) return;
    try {
      await api.delete(`/jobs/govt/${id}`);
      fetchJobs();
    } catch (err) {
      console.error('Error deleting job:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        totalVacancies: formData.totalVacancies ? parseInt(formData.totalVacancies, 10) : null,
        startDate: formData.startDate ? new Date(formData.startDate).toISOString() : null,
        endDate: formData.endDate ? new Date(formData.endDate).toISOString() : null,
        categoryId: formData.categoryId || null,
        publicationDate: formData.publicationDate || null,
      };

      if (editingJob) {
        await api.put(`/jobs/govt/${editingJob.id}`, payload);
      } else {
        await api.post('/jobs/govt', payload);
      }

      setShowModal(false);
      fetchJobs();
    } catch (err) {
      console.error('Error saving job:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Government Jobs Management</h1>
          <p className="text-xs text-slate-500">Create, edit, feature, and publish Gujarat recruitment notifications</p>
        </div>
        <button
          onClick={openCreateModal}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Job</span>
        </button>
      </div>

      {/* Jobs Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? <Spinner /> : <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
              <tr>
                <th className="py-3.5 px-4">Title (English / Gujarati)</th>
                <th className="py-3.5 px-4">Organization</th>
                <th className="py-3.5 px-4">Vacancies</th>
                <th className="py-3.5 px-4">Last Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {jobs.map((j) => (
                <tr key={j.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-900 block">{j.titleEn}</span>
                    <span className="text-slate-500 text-[11px] block">{j.titleGu}</span>
                  </td>
                  <td className="py-3.5 px-4">{j.organizationEn}</td>
                  <td className="py-3.5 px-4 font-bold">{j.totalVacancies || 'N/A'}</td>
                  <td className="py-3.5 px-4">
                    {j.endDate ? new Date(j.endDate).toLocaleDateString('en-GB') : 'No Limit'}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={j.isActive ? 'success' : 'neutral'}>
                      {j.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(j)}
                      className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(j.id)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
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

      {/* Modal */}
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
              {editingJob ? 'Edit Government Job' : 'Add New Government Job'}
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

              <FileUpload
                label="Display Image (લિસ્ટિંગ ફોટો)"
                value={formData.imageUrl}
                onChange={(url) => setFormData({ ...formData, imageUrl: url })}
                folder="government-jobs"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1 text-xs font-bold text-slate-700">
                  Short Description (ટૂંકી માહિતી)
                  <textarea value={formData.shortDescriptionGu} onChange={(e) => setFormData({ ...formData, shortDescriptionGu: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm" rows={3} />
                </label>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">Publication Date</label>
                  <input type="date" value={formData.publicationDate} onChange={(e) => setFormData({ ...formData, publicationDate: e.target.value })} className="w-full px-3.5 py-2 border rounded-xl text-sm" />
                  <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as 'DRAFT' | 'PUBLISHED' })} className="w-full px-3.5 py-2 border rounded-xl text-sm">
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                  </select>
                </div>
              </div>

              <BilingualInput
                labelEn="Organization"
                valueEn={formData.organizationEn}
                valueGu={formData.organizationGu}
                onChangeEn={(v) => setFormData({ ...formData, organizationEn: v })}
                onChangeGu={(v) => setFormData({ ...formData, organizationGu: v })}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Total Vacancies</label>
                  <input
                    type="number"
                    value={formData.totalVacancies}
                    onChange={(e) => setFormData({ ...formData, totalVacancies: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Advt Number</label>
                  <input
                    type="text"
                    value={formData.advtNumber}
                    onChange={(e) => setFormData({ ...formData, advtNumber: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  >
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <BilingualInput
                labelEn="Qualification"
                valueEn={formData.qualificationEn}
                valueGu={formData.qualificationGu}
                onChangeEn={(v) => setFormData({ ...formData, qualificationEn: v })}
                onChangeGu={(v) => setFormData({ ...formData, qualificationGu: v })}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Start Date</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Closing Date</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Official Apply Online URL</label>
                  <input
                    type="url"
                    value={formData.applyUrl}
                    onChange={(e) => setFormData({ ...formData, applyUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
                <div>
                  <FileUpload
                    label="Official Notification PDF (નોટિફિકેશન PDF)"
                    value={formData.officialPdfUrl}
                    onChange={(url) => setFormData({ ...formData, officialPdfUrl: url })}
                    folder="job-pdfs"
                    accept="application/pdf,image/*"
                  />
                </div>
              </div>

              {/* Single Gujarati Rich Text Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase block">
                  Job Description in Gujarati (સંપૂર્ણ વિગતો - ગુજરાતીમાં) *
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

              <div className="flex items-center space-x-6 pt-2">
                <label className="flex items-center space-x-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="rounded text-blue-600"
                  />
                  <span>Mark as Featured Job</span>
                </label>

                <label className="flex items-center space-x-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="rounded text-blue-600"
                  />
                  <span>Publish Active Status</span>
                </label>
              </div>

              <div className="pt-4 border-t flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md"
                >
                  Save Job Posting
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
