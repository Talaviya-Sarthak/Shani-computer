import React, { useState, useEffect } from 'react';
import { Clock, Calendar, AlertCircle, Check, X, Save, Power } from 'lucide-react';
import { api } from '../../services/api';
import { BilingualInput } from '../../components/admin/BilingualField';

type Status = 'OPEN' | 'CLOSED' | 'TEMPORARILY_CLOSED' | 'HOLIDAY';

interface ShopStatusData {
  status: string;
  messageEn: string;
  messageGu: string;
  announcementEn?: string;
  announcementGu?: string;
  isManualOverride: boolean;
  todayHours?: { openTime?: string; closeTime?: string; breakStart?: string; breakEnd?: string };
}

interface WorkingHours {
  id: string;
  dayOfWeek: number;
  isOpen: boolean;
  openTime?: string;
  closeTime?: string;
  breakStart?: string;
  breakEnd?: string;
}

interface Holiday {
  id: string;
  date: string;
  nameEn: string;
  nameGu: string;
  isRecurring: boolean;
}

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dayNamesGu = ['રવિવાર', 'સોમવાર', 'મંગળવાર', 'બુધવાર', 'ગુરુવાર', 'શુક્રવાર', 'શનિવાર'];

export const AdminShopStatusPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'status' | 'hours' | 'holidays'>('status');
  const [status, setStatus] = useState<ShopStatusData | null>(null);
  const [workingHours, setWorkingHours] = useState<WorkingHours[]>([]);
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form states
  const [manualStatus, setManualStatus] = useState<Status>('OPEN');
  const [isManualOverride, setIsManualOverride] = useState(false);
  const [announcementEn, setAnnouncementEn] = useState('');
  const [announcementGu, setAnnouncementGu] = useState('');
  const [newHoliday, setNewHoliday] = useState({ date: '', nameEn: '', nameGu: '', isRecurring: false });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statusRes, hoursRes, holidaysRes] = await Promise.all([
        api.get('/website/shop-status'),
        api.get('/website/working-hours'),
        api.get('/website/holidays'),
      ]);
      setStatus(statusRes.data.data);
      setManualStatus((statusRes.data.data.status as Status) || 'OPEN');
      setIsManualOverride(Boolean(statusRes.data.data.isManualOverride));
      setAnnouncementEn(statusRes.data.data.announcementEn || '');
      setAnnouncementGu(statusRes.data.data.announcementGu || '');
      setWorkingHours(hoursRes.data.data);
      setHolidays(holidaysRes.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSaveStatus = async () => {
    setSaving(true);
    try {
      await api.put('/website/shop-status', { manualStatus, isManualOverride, announcementEn, announcementGu });
      fetchData();
    } catch (err) { console.error(err); }
    finally { setSaving(false); }
  };

  const handleQuickStatus = async (nextStatus: Status | null) => {
    const nextOverride = nextStatus !== null;
    setManualStatus(nextStatus || manualStatus);
    setIsManualOverride(nextOverride);
    setSaving(true);
    try {
      await api.put('/website/shop-status', {
        manualStatus: nextStatus || manualStatus,
        isManualOverride: nextOverride,
        announcementEn,
        announcementGu,
      });
      await fetchData();
    } catch (err) {
      console.error('Error updating shop status:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateHours = async (dayOfWeek: number, data: Partial<WorkingHours>) => {
    try {
      await api.put('/website/working-hours', { dayOfWeek, ...data });
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleAddHoliday = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/website/holidays', newHoliday);
      setNewHoliday({ date: '', nameEn: '', nameGu: '', isRecurring: false });
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleDeleteHoliday = async (id: string) => {
    if (!window.confirm('Delete this holiday?')) return;
    try {
      await api.delete(`/website/holidays/${id}`);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const getStatusColor = (s: string) => {
    switch (s) {
      case 'OPEN': return 'text-green-600 bg-green-50';
      case 'CLOSED': return 'text-red-600 bg-red-50';
      case 'TEMPORARILY_CLOSED': return 'text-orange-600 bg-orange-50';
      case 'HOLIDAY': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Shop Status Management</h1>
        <p className="text-xs text-slate-500">Configure shop hours, holidays, and status</p>
      </div>

      {/* Tabs */}
      <div className="bg-slate-200 p-1 rounded-xl flex space-x-1 w-fit">
        {(['status', 'hours', 'holidays'] as const).map((t) => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-lg text-xs font-bold capitalize ${activeTab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>
            {t === 'hours' ? 'Working Hours' : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* STATUS TAB */}
      {activeTab === 'status' && (
        <div className="space-y-6">
          {/* Current Status Display */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Current Website Status</h2>
            <div className="flex items-center space-x-4 mb-4">
              <span className={`px-4 py-2 rounded-xl font-bold text-sm ${getStatusColor(status?.status || 'OPEN')}`}>
                {status?.status || 'OPEN'}
              </span>
              <span className="text-lg font-medium">{status?.messageEn}</span>
            </div>
            {status?.announcementEn && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                <p className="text-sm text-amber-800">{status.announcementEn}</p>
              </div>
            )}
            {status?.todayHours && (
              <div className="text-sm text-slate-600">
                <p>Today: {status.todayHours.openTime || '--'} - {status.todayHours.closeTime || '--'}</p>
                {status.todayHours.breakStart && <p>Break: {status.todayHours.breakStart} - {status.todayHours.breakEnd}</p>}
              </div>
            )}
          </div>

          {/* Manual Override */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Manual Override</h2>
            <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {([
                ['OPEN', 'Open', 'bg-emerald-600 hover:bg-emerald-700'],
                ['CLOSED', 'Closed', 'bg-rose-600 hover:bg-rose-700'],
                ['TEMPORARILY_CLOSED', 'Temporary', 'bg-orange-500 hover:bg-orange-600'],
                ['HOLIDAY', 'Holiday', 'bg-indigo-600 hover:bg-indigo-700'],
              ] as const).map(([value, label, color]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => handleQuickStatus(value)}
                  disabled={saving}
                  className={`rounded-xl px-3 py-3 text-xs font-bold text-white transition-colors disabled:cursor-wait disabled:opacity-50 ${color} ${isManualOverride && manualStatus === value ? 'ring-4 ring-slate-300' : 'opacity-75'}`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleQuickStatus(null)}
                disabled={saving}
                className={`rounded-xl border px-3 py-3 text-xs font-bold transition-colors disabled:cursor-wait disabled:opacity-50 ${!isManualOverride ? 'border-blue-600 bg-blue-50 text-blue-700 ring-4 ring-blue-100' : 'border-slate-200 bg-white text-slate-600'}`}
              >
                Automatic
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Manual Status</label>
                <select value={manualStatus} onChange={(e) => setManualStatus(e.target.value as Status)}
                  className="w-full px-3.5 py-2 border rounded-xl text-sm">
                  <option value="OPEN">Open</option>
                  <option value="CLOSED">Closed</option>
                  <option value="TEMPORARILY_CLOSED">Temporarily Closed</option>
                  <option value="HOLIDAY">Holiday</option>
                </select>
              </div>
              <div className="flex items-center rounded-xl bg-slate-50 px-4 text-sm text-slate-600">
                <Power className="mr-2 h-4 w-4 text-slate-400" />
                {isManualOverride ? `Manual: ${manualStatus}` : 'Automatic schedule is active'}
              </div>
            </div>
            <BilingualInput labelEn="Announcement" labelGu="જાહેરાત"
              valueEn={announcementEn} valueGu={announcementGu}
              onChangeEn={setAnnouncementEn} onChangeGu={setAnnouncementGu} />
            <button onClick={handleSaveStatus} disabled={saving}
              className="mt-4 px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center space-x-2">
              <Save className="w-4 h-4" /><span>{saving ? 'Saving...' : 'Save Settings'}</span>
            </button>
          </div>
        </div>
      )}

      {/* HOURS TAB */}
      {activeTab === 'hours' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="py-3 px-4 text-left">Day</th>
                  <th className="py-3 px-4 text-center">Open</th>
                  <th className="py-3 px-4 text-center">Opening Time</th>
                  <th className="py-3 px-4 text-center">Closing Time</th>
                  <th className="py-3 px-4 text-center">Break Start</th>
                  <th className="py-3 px-4 text-center">Break End</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {workingHours.map((day) => (
                  <tr key={day.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-medium">
                      {dayNames[day.dayOfWeek]} <span className="text-slate-400">({dayNamesGu[day.dayOfWeek]})</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <input type="checkbox" checked={day.isOpen}
                        onChange={(e) => handleUpdateHours(day.dayOfWeek, { isOpen: e.target.checked })}
                        className="w-4 h-4 rounded" />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <input type="time" value={day.openTime || ''} disabled={!day.isOpen}
                        onChange={(e) => handleUpdateHours(day.dayOfWeek, { openTime: e.target.value })}
                        className="px-2 py-1 border rounded text-sm w-28" />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <input type="time" value={day.closeTime || ''} disabled={!day.isOpen}
                        onChange={(e) => handleUpdateHours(day.dayOfWeek, { closeTime: e.target.value })}
                        className="px-2 py-1 border rounded text-sm w-28" />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <input type="time" value={day.breakStart || ''} disabled={!day.isOpen}
                        onChange={(e) => handleUpdateHours(day.dayOfWeek, { breakStart: e.target.value })}
                        className="px-2 py-1 border rounded text-sm w-28" />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <input type="time" value={day.breakEnd || ''} disabled={!day.isOpen}
                        onChange={(e) => handleUpdateHours(day.dayOfWeek, { breakEnd: e.target.value })}
                        className="px-2 py-1 border rounded text-sm w-28" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* HOLIDAYS TAB */}
      {activeTab === 'holidays' && (
        <div className="space-y-6">
          {/* Add Holiday Form */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Add Holiday</h2>
            <form onSubmit={handleAddHoliday} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Date *</label>
                <input type="date" required value={newHoliday.date}
                  onChange={(e) => setNewHoliday({ ...newHoliday, date: e.target.value })}
                  className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Name (English) *</label>
                <input type="text" required value={newHoliday.nameEn} placeholder="e.g. Diwali"
                  onChange={(e) => setNewHoliday({ ...newHoliday, nameEn: e.target.value })}
                  className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Name (Gujarati) *</label>
                <input type="text" required value={newHoliday.nameGu} placeholder="e.g. દિવાળી"
                  onChange={(e) => setNewHoliday({ ...newHoliday, nameGu: e.target.value })}
                  className="w-full px-3.5 py-2 border rounded-xl text-sm" />
              </div>
              <div className="flex items-end">
                <label className="flex items-center space-x-2 cursor-pointer mb-2">
                  <input type="checkbox" checked={newHoliday.isRecurring}
                    onChange={(e) => setNewHoliday({ ...newHoliday, isRecurring: e.target.checked })}
                    className="w-4 h-4 rounded" />
                  <span className="text-sm">Recurring Yearly</span>
                </label>
              </div>
              <div className="md:col-span-4">
                <button type="submit" className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold">
                  Add Holiday
                </button>
              </div>
            </form>
          </div>

          {/* Holidays List */}
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="py-3 px-4 text-left">Date</th>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-center">Recurring</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {holidays.map((h) => (
                  <tr key={h.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4">{new Date(h.date).toLocaleDateString()}</td>
                    <td className="py-3 px-4 font-medium">{h.nameEn} <span className="text-slate-400">({h.nameGu})</span></td>
                    <td className="py-3 px-4 text-center">{h.isRecurring ? 'Yes' : 'No'}</td>
                    <td className="py-3 px-4 text-right">
                      <button onClick={() => handleDeleteHoliday(h.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50">
                        <X className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};