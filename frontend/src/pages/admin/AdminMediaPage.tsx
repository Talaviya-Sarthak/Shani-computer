import React, { useState, useEffect } from 'react';
import { Upload, Trash2, File, Image as ImageIcon, Copy, Check } from 'lucide-react';
import { api } from '../../services/api';

export const AdminMediaPage: React.FC = () => {
  const [files, setFiles] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const res = await api.get('/media');
      if (res.data.success) {
        setFiles(res.data.data.items);
      }
    } catch (err) {
      console.error('Error fetching files:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      formData.append('subfolder', 'general');

      await api.post('/media/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      fetchFiles();
    } catch (err) {
      console.error('Upload error:', err);
      alert('Upload failed. Please ensure file is an image or PDF/DOC under 15MB.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this file from storage?')) return;
    try {
      await api.delete(`/media/${id}`);
      fetchFiles();
    } catch (err) {
      console.error('Delete file error:', err);
    }
  };

  const copyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Media Library & Storage</h1>
          <p className="text-xs text-slate-500">
            Upload images, circulars, PDFs, and manage file links for website modules
          </p>
        </div>

        <label className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 shadow-sm cursor-pointer transition-colors">
          <Upload className="w-4 h-4" />
          <span>{uploading ? 'Uploading...' : 'Upload File'}</span>
          <input
            type="file"
            onChange={handleFileUpload}
            disabled={uploading}
            className="hidden"
            accept="image/*,.pdf,.doc,.docx"
          />
        </label>
      </div>

      {/* Grid of Files */}
      {loading ? (
        <div className="text-center py-12 text-slate-500">Loading files...</div>
      ) : files.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-500">
          No files uploaded yet. Click Upload File above to add media.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {files.map((f) => {
            const isImage = f.mimeType.startsWith('image/');
            return (
              <div
                key={f.id}
                className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="w-full h-28 bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden">
                    {isImage ? (
                      <img src={f.fileUrl} alt={f.originalName} className="w-full h-full object-cover" />
                    ) : (
                      <File className="w-10 h-10 text-slate-400" />
                    )}
                  </div>
                  <span className="font-bold text-xs text-slate-900 truncate block">
                    {f.originalName}
                  </span>
                  <span className="text-[11px] text-slate-400 block">
                    {(f.fileSize / 1024).toFixed(1)} KB • {new Date(f.createdAt).toLocaleDateString('en-GB')}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => copyUrl(f.fileUrl, f.id)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                  >
                    {copiedId === f.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleDelete(f.id)}
                    className="p-1 rounded text-rose-500 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

