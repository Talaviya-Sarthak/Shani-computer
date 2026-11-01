import React, { useState, useEffect } from 'react';
import { Building, Check, X, Trash2, Phone, MapPin, Eye } from 'lucide-react';
import { api } from '../../services/api';
import { Property } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Spinner } from '../../components/common/Spinner';

export const AdminPropertyPage: React.FC = () => {
  const [tab, setTab] = useState<'pending' | 'approved' | 'all'>('pending');
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const res = await api.get('/properties/admin/all', {
        params: {
          status: tab === 'all' ? undefined : tab.toUpperCase(),
          limit: 50,
        },
      });
      if (res.data.success) {
        setProperties(res.data.data.items);
      }
    } catch (err) {
      console.error('Error fetching admin properties:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [tab]);

  const handleUpdateStatus = async (id: string, status: 'APPROVED' | 'REJECTED') => {
    try {
      await api.patch(`/properties/${id}/status`, { status });
      fetchProperties();
    } catch (err) {
      console.error('Error updating property status:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this property record?')) return;
    try {
      await api.delete(`/properties/${id}`);
      fetchProperties();
    } catch (err) {
      console.error('Error deleting property:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Property Verification & Listings</h1>
          <p className="text-xs text-slate-500">
            Review and approve visitor property submissions before public listing
          </p>
        </div>

        <div className="bg-slate-200 p-1 rounded-xl flex space-x-1">
          <button
            onClick={() => setTab('pending')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              tab === 'pending' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-600'
            }`}
          >
            Pending Review
          </button>
          <button
            onClick={() => setTab('approved')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              tab === 'approved' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            Published
          </button>
          <button
            onClick={() => setTab('all')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              tab === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            All Submissions
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? <Spinner /> : <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
              <tr>
                <th className="py-3.5 px-4">Property Title</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Owner / Contact</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Approval Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {properties.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No {tab} properties found.
                  </td>
                </tr>
              ) : (
                properties.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 block">{p.titleEn}</span>
                      <span className="text-slate-500 text-[11px]">
                        {p.listingType} • {p.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {p.area}, {p.city}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-blue-900">{p.priceDisplay}</td>
                    <td className="py-3.5 px-4">
                      <span className="block font-bold">{p.ownerName}</span>
                      <span className="text-slate-500">{p.ownerPhone}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge
                        variant={
                          p.status === 'APPROVED'
                            ? 'success'
                            : p.status === 'PENDING'
                            ? 'warning'
                            : 'danger'
                        }
                      >
                        {p.status}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-1">
                      {p.status === 'PENDING' && (
                        <>
                          <button
                            onClick={() => handleUpdateStatus(p.id, 'APPROVED')}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(p.id, 'REJECTED')}
                            className="bg-slate-700 hover:bg-slate-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 ml-2"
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

