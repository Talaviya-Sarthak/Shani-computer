import React, { useRef, useState } from 'react';
import { Upload, X, RefreshCw, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';
import { getAssetUrl } from '../../utils/assetUrl';

interface FileUploadProps {
  value?: string;
  onChange: (url: string) => void;
  accept?: string;
  maxSizeMB?: number;
  label?: string;
  folder?: string;
  helpText?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  value,
  onChange,
  accept = 'image/*,application/pdf',
  maxSizeMB = 10,
  label = 'File Upload (ફાઇલ પસંદ કરો)',
  folder = 'uploads',
  helpText,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const isImage = (url: string) => {
    return /\.(jpg|jpeg|png|webp|svg|gif)($|\?)/i.test(url) || url.startsWith('data:image');
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);

    // Validate size
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File size exceeds ${maxSizeMB}MB limit.`);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    try {
      setUploading(true);
      setProgress(20);

      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      const response = await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setProgress(percent);
          }
        },
      });

      if (response.data?.success && response.data?.data?.fileUrl) {
        onChange(response.data.data.fileUrl);
        setProgress(100);
      } else {
        throw new Error(response.data?.message || 'Failed to upload file');
      }
    } catch (err: any) {
      console.error('[FileUpload] Error:', err);
      setError(err.response?.data?.message || err.message || 'Upload failed');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemove = async () => {
    if (!value) return;
    try {
      // Optional cleanup call
      await api.post('/upload/delete', { fileUrl: value }).catch(() => {});
    } catch (e) {
      // Ignore cleanup error
    }
    onChange('');
    setError(null);
  };

  return (
    <div className="space-y-2">
      {label && <label className="block text-sm font-medium text-gray-700">{label}</label>}

      {/* Hidden native input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept={accept}
        className="hidden"
      />

      {/* Current File Display / Preview */}
      {value ? (
        <div className="flex items-center gap-4 p-3 border border-gray-200 rounded-lg bg-gray-50">
          {isImage(value) ? (
            <img
              src={getAssetUrl(value)}
              alt="Uploaded file preview"
              className="w-16 h-16 object-cover rounded border border-gray-300 bg-white"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="w-16 h-16 flex items-center justify-center rounded bg-brand-100 text-brand-600">
              <FileText className="w-8 h-8" />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900 truncate">
              <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
              <span className="truncate">{value.split('/').pop()}</span>
            </div>
            <a
              href={getAssetUrl(value)}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-brand-600 hover:underline block truncate mt-0.5"
            >
              {value}
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="p-1.5 text-gray-600 hover:text-brand-600 hover:bg-white rounded transition border border-gray-300"
              title="Replace file (ફાઇલ બદલો)"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleRemove}
              disabled={uploading}
              className="p-1.5 text-red-600 hover:text-red-800 hover:bg-white rounded transition border border-gray-300"
              title="Delete file (દૂર કરો)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Empty / Choose File Box */
        <div
          onClick={() => !uploading && fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition ${
            uploading
              ? 'border-brand-300 bg-brand-50/50'
              : 'border-gray-300 hover:border-brand-500 hover:bg-brand-50/20'
          }`}
        >
          {uploading ? (
            <div className="flex flex-col items-center">
              <RefreshCw className="w-8 h-8 text-brand-600 animate-spin mb-2" />
              <p className="text-sm font-medium text-brand-900">Uploading... {progress}%</p>
              <div className="w-48 bg-gray-200 rounded-full h-1.5 mt-2 overflow-hidden">
                <div
                  className="bg-brand-600 h-1.5 rounded-full transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mb-2">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-gray-800">
                <span className="text-brand-600 underline">Choose File</span> (ફાઇલ પસંદ કરો)
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {helpText || `Max size: ${maxSizeMB}MB. JPG, PNG, WEBP, PDF.`}
              </p>
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
