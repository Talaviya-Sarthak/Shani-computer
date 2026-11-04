import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Image as ImageIcon } from 'lucide-react';
import { api } from '../../services/api';
import { BilingualInput, BilingualTextarea } from '../../components/admin/BilingualField';

interface TeamMember {
  id: string;
  nameEn: string;
  nameGu: string;
  positionEn: string;
  positionGu: string;
  bioEn?: string;
  bioGu?: string;
  imageUrl?: string;
  phone?: string;
  email?: string;
  sortOrder: number;
  isActive: boolean;
}

export const AdminTeamPage: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    nameEn: '', nameGu: '', positionEn: '', positionGu: '',
    bioEn: '', bioGu: '', imageUrl: '', phone: '', email: '', isActive: true,
    sortOrder: 0,
  });

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/website/admin/team-members');
      setMembers(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchMembers(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/website/admin/team-members/${editingId}`, form);
      } else {
        await api.post('/website/admin/team-members', form);
      }
      setShowForm(false);
      setForm({ nameEn: '', nameGu: '', positionEn: '', positionGu: '', bioEn: '', bioGu: '', imageUrl: '', phone: '', email: '', isActive: true, sortOrder: 0 });
      setEditingId(null);
      fetchMembers();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (member: TeamMember) => {
    setEditingId(member.id);
    setForm({ nameEn: member.nameEn, nameGu: member.nameGu, positionEn: member.positionEn, positionGu: member.positionGu, bioEn: member.bioEn || '', bioGu: member.bioGu || '', imageUrl: member.imageUrl || '', phone: member.phone || '', email: member.email || '', isActive: member.isActive, sortOrder: member.sortOrder });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this team member?')) return;
    try {
      await api.delete(`/website/admin/team-members/${id}`);
      fetchMembers();
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Team Members</h1>
          <p className="text-xs text-slate-500">Manage team for About page</p>
        </div>
        <button onClick={() => { setForm({ nameEn: '', nameGu: '', positionEn: '', positionGu: '', bioEn: '', bioGu: '', imageUrl: '', phone: '', email: '', isActive: true, sortOrder: 0 }); setEditingId(null); setShowForm(true); }}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center space-x-2">
          <Plus className="w-4 h-4" /><span>Add Team Member</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">{editingId ? 'Edit Team Member' : 'Add Team Member'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <BilingualInput labelEn="Name" labelGu="નામ" valueEn={form.nameEn} valueGu={form.nameGu} onChangeEn={(v) => setForm({ ...form, nameEn: v })} onChangeGu={(v) => setForm({ ...form, nameGu: v })} required />
              <BilingualInput labelEn="Position" labelGu="હોદ્દો" valueEn={form.positionEn} valueGu={form.positionGu} onChangeEn={(v) => setForm({ ...form, positionEn: v })} onChangeGu={(v) => setForm({ ...form, positionGu: v })} required />
            </div>
            <BilingualTextarea labelEn="Bio" labelGu="પરિચય" valueEn={form.bioEn} valueGu={form.bioGu} onChangeEn={(v) => setForm({ ...form, bioEn: v })} onChangeGu={(v) => setForm({ ...form, bioGu: v })} rows={3} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Photo URL</label>
                <div className="flex space-x-2">
                  <input type="url" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." className="flex-1 px-3.5 py-2 border rounded-xl text-sm" />
                  {form.imageUrl && <img src={form.imageUrl} alt="Preview" className="w-10 h-10 rounded-lg object-cover border" />}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Phone</label>
                <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91..." className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Display order</label>
                <input type="number" min="0" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
            </div>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 rounded" />
              <span className="text-sm">Active (visible on website)</span>
            </label>
            <div className="flex space-x-3 pt-4">
              <button type="submit" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl">{editingId ? 'Update' : 'Add'} Member</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 border border-slate-300 text-slate-700 text-xs font-bold rounded-xl">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.map((member) => (
          <div key={member.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-square bg-slate-100 relative">
              {member.imageUrl ? <img src={member.imageUrl} alt={member.nameEn} className="w-full h-full object-cover" /> : (
                <div className="w-full h-full flex items-center justify-center text-slate-400"><ImageIcon className="w-12 h-12" /></div>
              )}
              <div className="absolute top-2 right-2">
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${member.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{member.isActive ? 'Active' : 'Inactive'}</span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-slate-900">{member.nameEn}</h3>
              <p className="text-sm text-slate-500 mb-2">{member.positionEn}</p>
              <div className="flex space-x-2 pt-2 border-t border-slate-100">
                <button onClick={() => handleEdit(member)} className="flex-1 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-lg">Edit</button>
                <button onClick={() => handleDelete(member.id)} className="flex-1 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {members.length === 0 && !loading && <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-slate-400">No team members added yet</div>}
    </div>
  );
};