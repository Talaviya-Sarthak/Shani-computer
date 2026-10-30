import React from 'react';
import { Info } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface FallbackNoticeProps {
  hasTargetLanguage: boolean;
}

export const FallbackNotice: React.FC<FallbackNoticeProps> = ({ hasTargetLanguage }) => {
  const { language } = useLanguage();

  if (hasTargetLanguage) return null;

  return (
    <div className="bg-amber-50 border-l-4 border-amber-500 p-3 my-4 rounded-r-md flex items-center space-x-2 text-xs text-amber-800">
      <Info className="w-4 h-4 text-amber-600 shrink-0" />
      <span>
        {language === 'gu'
          ? 'નોંધ: આ વિગત હાલમાં મૂળ અંગ્રેજી ભાષામાં ઉપલબ્ધ છે.'
          : 'Note: This detail is currently displayed in Gujarati as English translation is pending.'}
      </span>
    </div>
  );
};

