import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Edit, Plus, Trash2, X } from 'lucide-react';
import { api } from '../../services/api';
import { Spinner } from '../../components/common/Spinner';
import { BilingualInput } from '../../components/admin/BilingualField';
import { RichTextEditor } from '../../components/common/RichTextEditor';
import { FileUpload } from '../../components/common/FileUpload';
import { PrivateJob } from '../../types';

type PrivateJobForm = Omit<PrivateJob, 'id' | 'slug' | 'createdAt'>;

const emptyForm: PrivateJobForm = {
  titleEn: '', titleGu: '', companyName: '', companyLogo: '',
  locationEn: '', locationGu: '', salaryRange: '', experience: '',
  qualificationEn: '', qualificationGu: '', skills: '', employmentType: 'Full Time',
  descriptionEn: '', descriptionGu: '', applyLink: '', contactInfo: '',
  imageUrl: '', shortDescriptionGu: '', publicationDate: '', status: 'DRAFT',
  isFeatured: false, isActive: true,
};

export const AdminPrivateJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<PrivateJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingJob, setEditingJob] = useState<PrivateJob | null>(null);
  const [form, setForm] = useState<PrivateJobForm>(emptyForm);
  const location = useLocation();
  const navigate = useNavigate();
  const isFormPage = location.pathname.endsWith('/new') || location.pathname.endsWith('/edit');

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await api.get('/jobs/private?limit=100&status=all');
      if (response.data.success) setJobs(response.data.data.items);
    } catch (error) {
      console.error('Failed to load private jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const openCreate = () => {
    setEditingJob(null);
    setForm({ ...emptyForm });
    navigate('/admin/private-jobs/new');
  };

  const openEdit = (job: PrivateJob) => {
    setEditingJob(job);
    setForm({
      titleEn: job.titleEn, titleGu: job.titleGu, companyName: job.companyName,
      companyLogo: job.companyLogo || '', locationEn: job.locationEn, locationGu: job.locationGu,
      salaryRange: job.salaryRange || '', experience: job.experience || '',
      qualificationEn: job.qualificationEn, qualificationGu: job.qualificationGu,
      skills: job.skills || '', employmentType: job.employmentType,
      descriptionEn: job.descriptionEn, descriptionGu: job.descriptionGu,
      applyLink: job.applyLink || '', contactInfo: job.contactInfo || '',
      imageUrl: job.imageUrl || '', shortDescriptionGu: job.shortDescriptionGu || '',
      publicationDate: job.publicationDate ? job.publicationDate.substring(0, 10) : '',
      status: job.status || (job.isActive ? 'PUBLISHED' : 'DRAFT'),
      isFeatured: job.isFeatured, isActive: job.isActive,
    });
    navigate(`/admin/private-jobs/${job.id}/edit`);
  };

  const update = <K extends keyof PrivateJobForm>(key: K, value: PrivateJobForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      if (editingJob) {
        await api.put(`/jobs/private/${editingJob.id}`, form);
      } else {
        await api.post('/jobs/private', form);
      }
      navigate('/admin/private-jobs');
      await fetchJobs();
    } catch (error) {
      console.error('Failed to save private job:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this private job?')) return;
    try {
      await api.delete(`/jobs/private/${id}`);
      await fetchJobs();
    } catch (error) {
      console.error('Failed to delete private job:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className={isFormPage ? 'hidden' : 'contents'}>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Private Jobs</h1>
          <p className="text-xs text-slate-500">Publish company and private-sector job opportunities</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700">
          <Plus className="h-4 w-4" /> Add Private Job
        </button>
      </header>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {loading ? <Spinner /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-4 py-3.5">Job / Company</th>
                  <th className="px-4 py-3.5">Location</th>
                  <th className="px-4 py-3.5">Type</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3.5">
                      <strong className="block text-slate-900">{job.titleEn}</strong>
                      <span className="text-slate-500">{job.companyName}</span>
                    </td>
                    <td className="px-4 py-3.5">{job.locationEn}</td>
                    <td className="px-4 py-3.5">{job.employmentType}</td>
                    <td className="px-4 py-3.5">
                      <span className={`rounded-full px-2 py-1 font-bold ${job.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                        {job.isActive ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="space-x-2 px-4 py-3.5 text-right">
                      <button onClick={() => openEdit(job)} className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50" title="Edit"><Edit className="h-4 w-4" /></button>
                      <button onClick={() => handleDelete(job.id)} className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50" title="Delete"><Trash2 className="h-4 w-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {jobs.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No private jobs added yet.</p>}
          </div>
        )}
      </div>
      </div>

      {isFormPage && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="relative">
            <button onClick={() => navigate('/admin/private-jobs')} className="absolute right-5 top-5 text-slate-400 hover:text-slate-700"><X className="h-6 w-6" /></button>
            <h2 className="mb-6 text-xl font-black text-slate-900">{editingJob ? 'Edit Private Job' : 'Add Private Job'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <BilingualInput labelEn="Job Title" valueEn={form.titleEn} valueGu={form.titleGu} onChangeEn={(v) => update('titleEn', v)} onChangeGu={(v) => update('titleGu', v)} required />
              <FileUpload label="Display Image (લિસ્ટિંગ ફોટો)" value={form.imageUrl} onChange={(url) => update('imageUrl', url)} folder="private-jobs" />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1 text-xs font-bold text-slate-700">Short Description<textarea value={form.shortDescriptionGu} onChange={(e) => update('shortDescriptionGu', e.target.value)} className="mt-1 w-full rounded-xl border px-3.5 py-2 text-sm font-normal" rows={3} /></label>
                <div className="space-y-2"><label className="text-xs font-bold text-slate-700">Publication Date<input type="date" value={form.publicationDate} onChange={(e) => update('publicationDate', e.target.value)} className="mt-1 w-full rounded-xl border px-3.5 py-2 text-sm font-normal" /></label><select value={form.status} onChange={(e) => update('status', e.target.value as 'DRAFT' | 'PUBLISHED')} className="w-full rounded-xl border px-3.5 py-2 text-sm"><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option></select></div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1 text-xs font-bold text-slate-700">Company Name<input required value={form.companyName} onChange={(e) => update('companyName', e.target.value)} className="mt-1 w-full rounded-xl border px-3.5 py-2 text-sm font-normal" /></label>
                <label className="space-y-1 text-xs font-bold text-slate-700">Employment Type<input value={form.employmentType} onChange={(e) => update('employmentType', e.target.value)} className="mt-1 w-full rounded-xl border px-3.5 py-2 text-sm font-normal" /></label>
              </div>
              <BilingualInput labelEn="Location" valueEn={form.locationEn} valueGu={form.locationGu} onChangeEn={(v) => update('locationEn', v)} onChangeGu={(v) => update('locationGu', v)} required />
              <div className="grid gap-4 sm:grid-cols-3">
                {(['salaryRange', 'experience', 'skills'] as const).map((key) => (
                  <label key={key} className="space-y-1 text-xs font-bold capitalize text-slate-700">{key.replace(/([A-Z])/g, ' $1')}<input value={form[key]} onChange={(e) => update(key, e.target.value)} className="mt-1 w-full rounded-xl border px-3.5 py-2 text-sm font-normal" /></label>
                ))}
              </div>
              <BilingualInput labelEn="Qualification" valueEn={form.qualificationEn} valueGu={form.qualificationGu} onChangeEn={(v) => update('qualificationEn', v)} onChangeGu={(v) => update('qualificationGu', v)} required />
              <div className="space-y-2">
                <FileUpload
                  label="Company Logo / Job Banner (લોગો અથવા ફોટો)"
                  value={form.companyLogo}
                  onChange={(url) => update('companyLogo', url)}
                  folder="private-jobs"
                />
              </div>

              {/* Single Gujarati Rich Text Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase block">
                  Job Description in Gujarati (નોકરીની વિગત - ગુજરાતીમાં) *
                </label>
                <p className="text-xs text-slate-500 mb-2">
                  Rich Text Editor: Bold, Italic, Bullet points, Headings, Links. English translation is automatically handled on the frontend.
                </p>
                <RichTextEditor
                  value={form.descriptionGu}
                  onChange={(html) => {
                    update('descriptionGu', html);
                    update('descriptionEn', html);
                  }}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1 text-xs font-bold text-slate-700">Apply URL<input type="url" value={form.applyLink} onChange={(e) => update('applyLink', e.target.value)} className="mt-1 w-full rounded-xl border px-3.5 py-2 text-sm font-normal" /></label>
                <label className="space-y-1 text-xs font-bold text-slate-700">Contact Info<input value={form.contactInfo} onChange={(e) => update('contactInfo', e.target.value)} className="mt-1 w-full rounded-xl border px-3.5 py-2 text-sm font-normal" /></label>
              </div>
              <div className="flex flex-wrap gap-5 pt-2 text-xs font-bold text-slate-700">
                <label><input type="checkbox" checked={form.isFeatured} onChange={(e) => update('isFeatured', e.target.checked)} className="mr-2" />Featured</label>
                <label><input type="checkbox" checked={form.isActive} onChange={(e) => update('isActive', e.target.checked)} className="mr-2" />Publish active</label>
              </div>
              <div className="flex justify-end gap-3 border-t pt-4">
                <button type="button" onClick={() => navigate('/admin/private-jobs')} className="rounded-xl border px-5 py-2.5 text-xs font-bold text-slate-600">Cancel</button>
                <button type="submit" className="rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-blue-700">Save Private Job</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
