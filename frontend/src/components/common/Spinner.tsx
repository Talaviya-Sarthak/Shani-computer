import React from 'react';
import { Loader2 } from 'lucide-react';

interface SpinnerProps {
  fullPage?: boolean;
}

export const Spinner: React.FC<SpinnerProps> = ({ fullPage = false }) => {
  if (fullPage) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center py-12">
      <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
    </div>
  );
};
