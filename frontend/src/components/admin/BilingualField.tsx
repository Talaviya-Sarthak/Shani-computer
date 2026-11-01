import React, { useState } from 'react';
import { Languages, ZapOff, Globe } from 'lucide-react';
import { useGujaratiTranslit } from '../../hooks/useGujaratiTranslit';
import { useGujaratiTranslate } from '../../hooks/useGujaratiTranslate';

type Mode = 'off' | 'shruti' | 'translate';
const STORAGE_KEY = 'shani_gu_mode';

function useGujaratiMode() {
  const [mode, setMode] = useState<Mode>(() => {
    return (localStorage.getItem(STORAGE_KEY) as Mode) || 'shruti';
  });

  const cycleMode = () => {
    const next: Mode = mode === 'off' ? 'shruti' : mode === 'shruti' ? 'translate' : 'off';
    setMode(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  return { mode, cycleMode };
}

const ModeBadge: React.FC<{ mode: Mode; loading: boolean; onCycle: () => void }> = ({ mode, loading, onCycle }) => {
  const labels: Record<Mode, string> = {
    off: 'Off',
    shruti: loading ? 'અનુવાદ...' : 'Shruti',
    translate: loading ? 'અનુવાદ...' : 'Translate',
  };
  const colors: Record<Mode, string> = {
    off: 'bg-slate-100 text-slate-400',
    shruti: 'bg-blue-50 text-blue-600 hover:bg-blue-100',
    translate: 'bg-green-50 text-green-600 hover:bg-green-100',
  };
  const Icon = mode === 'off' ? ZapOff : mode === 'shruti' ? Languages : Globe;

  return (
    <button
      type="button"
      onClick={onCycle}
      title="Click to cycle: Off → Shruti → Translate"
      className={`inline-flex items-center space-x-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md transition-colors ${colors[mode]}`}
    >
      <Icon className="w-3 h-3" />
      <span>{labels[mode]}</span>
    </button>
  );
};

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
  labelEn, labelGu, valueEn, valueGu, onChangeEn, onChangeGu, required, type = 'text', placeholderEn,
}) => {
  const { transliterate } = useGujaratiTranslit();
  const { translate } = useGujaratiTranslate();
  const { mode, cycleMode } = useGujaratiMode();
  const [loading, setLoading] = useState(false);

  const latestEnRef = React.useRef('');
  const handleEnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    latestEnRef.current = val;
    onChangeEn(val);
    if (mode === 'off' || !val.trim()) return;
    setLoading(true);
    const fn = mode === 'shruti' ? transliterate : translate;
    fn(val, (gu) => {
      if (latestEnRef.current === val) { onChangeGu(gu); }
      setLoading(false);
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700">{labelEn} {required && '*'}</label>
        <input
          type={type} required={required} value={valueEn} onChange={handleEnChange}
          placeholder={placeholderEn}
          className="w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
          <span>{labelGu ?? `${labelEn} (ગુજરાતી)`} {required && '*'}</span>
          <ModeBadge mode={mode} loading={loading} onCycle={cycleMode} />
        </label>
        <input
          type="text" required={required} value={valueGu}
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
  labelEn, labelGu, valueEn, valueGu, onChangeEn, onChangeGu, required, rows = 3,
}) => {
  const { transliterate } = useGujaratiTranslit();
  const { translate } = useGujaratiTranslate();
  const { mode, cycleMode } = useGujaratiMode();
  const [loading, setLoading] = useState(false);

  const latestEnRef = React.useRef('');
  const handleEnChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    latestEnRef.current = val;
    onChangeEn(val);
    if (mode === 'off' || !val.trim()) return;
    setLoading(true);
    const fn = mode === 'shruti' ? transliterate : translate;
    fn(val, (gu) => {
      if (latestEnRef.current === val) { onChangeGu(gu); }
      setLoading(false);
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700">{labelEn} {required && '*'}</label>
        <textarea
          rows={rows} required={required} value={valueEn} onChange={handleEnChange}
          className="w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
          <span>{labelGu ?? `${labelEn} (ગુજરાતી)`} {required && '*'}</span>
          <ModeBadge mode={mode} loading={loading} onCycle={cycleMode} />
        </label>
        <textarea
          rows={rows} required={required} value={valueGu}
          onChange={(e) => onChangeGu(e.target.value)}
          placeholder="ગુજરાતી..."
          className="w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
          style={{ fontFamily: "'Noto Sans Gujarati', sans-serif" }}
        />
      </div>
    </div>
  );
};
