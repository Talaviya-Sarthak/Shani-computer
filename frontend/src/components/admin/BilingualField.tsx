import React, { useState, useEffect } from 'react';
import { Languages, ZapOff } from 'lucide-react';
import { useGujaratiTranslit } from '../../hooks/useGujaratiTranslit';

const STORAGE_KEY = 'shani_auto_shruti';

function useAutoShruti() {
  const [enabled, setEnabled] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEY) !== 'off';
  });

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
  };

  return { enabled, toggle };
}

interface BadgeProps {
  loading: boolean;
  enabled: boolean;
  onToggle: () => void;
}

const TranslitBadge: React.FC<BadgeProps> = ({ loading, enabled, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    title={enabled ? 'Auto Shruti ON — click to turn off' : 'Auto Shruti OFF — click to turn on'}
    className={`inline-flex items-center space-x-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md transition-colors ${
      !enabled
        ? 'bg-slate-100 text-slate-400 line-through'
        : loading
        ? 'bg-amber-100 text-amber-700'
        : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
    }`}
  >
    {enabled ? <Languages className="w-3 h-3" /> : <ZapOff className="w-3 h-3" />}
    <span>{!enabled ? 'Auto Shruti OFF' : loading ? 'અનુવાદ...' : 'Auto Shruti'}</span>
  </button>
);

interface BilingualInputProps {
  labelEn: string;
  labelGu?: string;
  valueEn: string;
  valueGu: string;
  onChangeEn: (v: string) => void;
  onChangeGu: (v: string) => void;
  required?: boolean;
  type?: string;
  placeholderEn?: string;
}

interface BilingualTextareaProps {
  labelEn: string;
  labelGu?: string;
  valueEn: string;
  valueGu: string;
  onChangeEn: (v: string) => void;
  onChangeGu: (v: string) => void;
  required?: boolean;
  rows?: number;
}

export const BilingualInput: React.FC<BilingualInputProps> = ({
  labelEn,
  labelGu,
  valueEn,
  valueGu,
  onChangeEn,
  onChangeGu,
  required,
  type = 'text',
  placeholderEn,
}) => {
  const { transliterate } = useGujaratiTranslit();
  const { enabled, toggle } = useAutoShruti();
  const [loading, setLoading] = useState(false);

  const handleEnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChangeEn(val);
    if (enabled && val.trim()) {
      setLoading(true);
      transliterate(val, (gu) => {
        onChangeGu(gu);
        setLoading(false);
      });
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700">
          {labelEn} {required && '*'}
        </label>
        <input
          type={type}
          required={required}
          value={valueEn}
          onChange={handleEnChange}
          placeholder={placeholderEn}
          className="w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
          <span>{labelGu ?? `${labelEn} (ગુજરાતી)`} {required && '*'}</span>
          <TranslitBadge loading={loading} enabled={enabled} onToggle={toggle} />
        </label>
        <input
          type="text"
          required={required}
          value={valueGu}
          onChange={(e) => onChangeGu(e.target.value)}
          placeholder="ગુજરાતી..."
          className="w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
          style={{ fontFamily: "'Noto Sans Gujarati', sans-serif" }}
        />
      </div>
    </div>
  );
};

export const BilingualTextarea: React.FC<BilingualTextareaProps> = ({
  labelEn,
  labelGu,
  valueEn,
  valueGu,
  onChangeEn,
  onChangeGu,
  required,
  rows = 3,
}) => {
  const { transliterate } = useGujaratiTranslit();
  const { enabled, toggle } = useAutoShruti();
  const [loading, setLoading] = useState(false);

  const handleEnChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    onChangeEn(val);
    if (enabled && val.trim()) {
      setLoading(true);
      transliterate(val, (gu) => {
        onChangeGu(gu);
        setLoading(false);
      });
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700">
          {labelEn} {required && '*'}
        </label>
        <textarea
          rows={rows}
          required={required}
          value={valueEn}
          onChange={handleEnChange}
          className="w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
          <span>{labelGu ?? `${labelEn} (ગુજરાતી)`} {required && '*'}</span>
          <TranslitBadge loading={loading} enabled={enabled} onToggle={toggle} />
        </label>
        <textarea
          rows={rows}
          required={required}
          value={valueGu}
          onChange={(e) => onChangeGu(e.target.value)}
          placeholder="ગુજરાતી..."
          className="w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
          style={{ fontFamily: "'Noto Sans Gujarati', sans-serif" }}
        />
      </div>
    </div>
  );
};
