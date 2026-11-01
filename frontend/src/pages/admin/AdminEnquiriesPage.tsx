import React, { useState, useEffect } from 'react';
import { Mail, Check, Phone, MessageSquare, Trash2, Filter } from 'lucide-react';
import { api } from '../../services/api';
import { ContactEnquiry } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';

export const AdminEnquiriesPage: React.FC = () => {
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const res = await api.get('/enquiries', {
        params: {
          status: statusFilter === 'ALL' ? undefined : statusFilter,
          limit: 50,
        },
      });
      if (res.data.success) {
        setEnquiries(res.data.data.items);
      }
    } catch (err) {
      console.error('Error fetching enquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [statusFilter]);

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      await api.patch(`/enquiries/${id}/status`, { status });
      fetchEnquiries();
    } catch (err) {
      console.error('Error updating enquiry status:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this enquiry record?')) return;
    try {
      await api.delete(`/enquiries/${id}`);
      fetchEnquiries();
    } catch (err) {
      console.error('Error deleting enquiry:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Enquiries & Customer Inbox</h1>
          <p className="text-xs text-slate-500">
            Track user inquiries for computer repairs, products, govt services, and jobs
          </p>
        </div>

        <div className="bg-slate-200 p-1 rounded-xl flex space-x-1">
          {['ALL', 'PENDING', 'CONTACTED', 'RESOLVED', 'SPAM'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                statusFilter === s ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? <Spinner /> : <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
              <tr>
                <th className="py-3.5 px-4">Contact Person</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Subject & Message</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No enquiries found.
                  </td>
                </tr>
              ) : (
                enquiries.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 block">{e.name}</span>
                      <span className="text-slate-500 block">{e.phone}</span>
                      {e.email && <span className="text-slate-400 text-[11px] block">{e.email}</span>}
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge variant="neutral">{e.category.replace('_', ' ')}</Badge>
                    </td>
                    <td className="py-3.5 px-4 max-w-sm">
                      <span className="font-bold text-slate-900 block">{e.subject}</span>
                      <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed mt-0.5">
                        {e.message}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={e.status}
                        onChange={(evt) => handleUpdateStatus(e.id, evt.target.value)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold bg-white focus:outline-none"
                      >
                        <option value="PENDING">Pending</option>
                        <option value="CONTACTED">Contacted</option>
                        <option value="RESOLVED">Resolved</option>
                        <option value="SPAM">Spam</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {new Date(e.createdAt).toLocaleDateString('en-GB')}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleDelete(e.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                        title="Delete"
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
    </div>
  );
};

