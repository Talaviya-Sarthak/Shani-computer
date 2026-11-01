import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, TrendingUp } from 'lucide-react';
import { api } from '../../services/api';
import { IpoRecord } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';
import { BilingualTextarea } from '../../components/admin/BilingualField';

export const AdminIpoPage: React.FC = () => {
  const [ipos, setIpos] = useState<IpoRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingIpo, setEditingIpo] = useState<IpoRecord | null>(null);

  const [form, setForm] = useState({
    companyName: '',
    symbol: '',
    ipoType: 'MAINBOARD',
    status: 'UPCOMING',
    priceBand: '',
    issueSize: '',
    lotSize: '',
    gmp: '',
    openDate: '',
    closeDate: '',
    overviewEn: '',
    overviewGu: '',
    officialLink: '',
    sourceName: 'NSE / BSE Official Filings',
  });

  const fetchIpos = async () => {
    try {
      setLoading(true);
      const res = await api.get('/ipo');
      if (res.data.success) setIpos(res.data.data);
    } catch (err) {
      console.error('Error fetching IPOs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIpos();
  }, []);

  const openCreateModal = () => {
    setEditingIpo(null);
    setForm({
      companyName: '',
      symbol: '',
      ipoType: 'MAINBOARD',
      status: 'UPCOMING',
      priceBand: '',
      issueSize: '',
      lotSize: '',
      gmp: '',
      openDate: '',
      closeDate: '',
      overviewEn: '',
      overviewGu: '',
      officialLink: '',
      sourceName: 'NSE / BSE Official Filings',
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this IPO entry?')) return;
    try {
      await api.delete(`/ipo/${id}`);
      fetchIpos();
    } catch (err) {
      console.error('Delete IPO error:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        openDate: form.openDate ? new Date(form.openDate).toISOString() : null,
        closeDate: form.closeDate ? new Date(form.closeDate).toISOString() : null,
      };

      if (editingIpo) {
        await api.put(`/ipo/${editingIpo.id}`, payload);
      } else {
        await api.post('/ipo', payload);
      }
      setShowModal(false);
      fetchIpos();
    } catch (err) {
      console.error('Save IPO error:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">IPO Records Management</h1>
          <p className="text-xs text-slate-500">Manual admin management of Mainboard & SME IPOs and GMP</p>
        </div>
        <button
          onClick={openCreateModal}
          className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add IPO Record</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? <Spinner /> : <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
              <tr>
                <th className="py-3.5 px-4">Company Name</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Price Band</th>
                <th className="py-3.5 px-4">GMP</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {ipos.map((ipo) => (
                <tr key={ipo.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{ipo.companyName}</td>
                  <td className="py-3.5 px-4">{ipo.ipoType}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={ipo.status === 'OPEN' ? 'success' : 'neutral'}>
                      {ipo.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4">{ipo.priceBand || 'N/A'}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600">{ipo.gmp || 'N/A'}</td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => handleDelete(ipo.id)}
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
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl my-8">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-black text-slate-900">Add / Edit IPO Record</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Symbol</label>
                  <input
                    type="text"
                    value={form.symbol}
                    onChange={(e) => setForm({ ...form, symbol: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700">Type</label>
                  <select
                    value={form.ipoType}
                    onChange={(e) => setForm({ ...form, ipoType: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  >
                    <option value="MAINBOARD">Mainboard</option>
                    <option value="SME">SME</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  >
                    <option value="UPCOMING">Upcoming</option>
                    <option value="OPEN">Open Now</option>
                    <option value="CLOSED">Closed</option>
                    <option value="LISTED">Listed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700">Price Band</label>
                  <input
                    type="text"
                    placeholder="₹ 120 - 128"
                    value={form.priceBand}
                    onChange={(e) => setForm({ ...form, priceBand: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Issue Size</label>
                  <input
                    type="text"
                    placeholder="₹ 850 Cr"
                    value={form.issueSize}
                    onChange={(e) => setForm({ ...form, issueSize: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Estimated GMP</label>
                  <input
                    type="text"
                    placeholder="+₹ 35 (28%)"
                    value={form.gmp}
                    onChange={(e) => setForm({ ...form, gmp: e.target.value })}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm"
                  />
                </div>
              </div>

              <BilingualTextarea
                labelEn="Overview"
                valueEn={form.overviewEn}
                valueGu={form.overviewGu}
                onChangeEn={(v) => setForm({ ...form, overviewEn: v })}
                onChangeGu={(v) => setForm({ ...form, overviewGu: v })}
                required
                rows={2}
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
                  className="px-6 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-md"
                >
                  Save IPO Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

