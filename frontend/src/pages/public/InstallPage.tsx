import React from 'react';
import { Download, Smartphone, Share, MoreVertical, CheckCircle } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export const InstallPage: React.FC = () => {
  const { language } = useLanguage();
  const gu = language === 'gu';
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="rounded-3xl bg-gradient-to-br from-blue-900 to-indigo-950 p-8 text-center text-white shadow-xl sm:p-12">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15"><Download className="h-8 w-8" /></div>
        <h1 className="text-3xl font-black sm:text-4xl">{gu ? 'શનિ કમ્પ્યુટર એપ ઇન્સ્ટોલ કરો' : 'Install Shani Computer'}</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">{gu ? 'સરકારી ભરતી, યોજનાઓ અને કમ્પ્યુટર સેવાઓ માટે ઝડપી અને સરળ ઍક્સેસ.' : 'Get quick, reliable access to jobs, schemes, education and computer services from your home screen.'}</p>
      </header>
      <div className="grid gap-5 md:grid-cols-3">
        {[
          [Smartphone, gu ? 'Android / Chrome' : 'Android / Chrome', gu ? 'આ પેજ ખોલો અને Install બટન દબાવો. જો બટન ન દેખાય તો Chrome મેનૂમાંથી “Add to Home screen” પસંદ કરો.' : 'Open this page and tap Install. If it is not shown, open the Chrome menu and choose “Add to Home screen”.'],
          [Share, gu ? 'iPhone / Safari' : 'iPhone / Safari', gu ? 'Safari માં Share બટન દબાવો, પછી “Add to Home Screen” પસંદ કરો અને Add દબાવો.' : 'In Safari, tap Share, choose “Add to Home Screen”, then tap Add.'],
          [MoreVertical, gu ? 'Desktop' : 'Desktop', gu ? 'Chrome અથવા Edge ના address bar માં Install icon અથવા મેનૂમાંથી Install પસંદ કરો.' : 'Use the Install icon in the Chrome or Edge address bar, or choose Install from the browser menu.'],
        ].map(([Icon, title, text]) => (
          <article key={String(title)} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            {typeof Icon === 'function' && <Icon className="mb-4 h-7 w-7 text-blue-600" />}
            <h2 className="font-bold text-slate-900">{String(title)}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{String(text)}</p>
          </article>
        ))}
      </div>
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
        <p className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-5 w-5 shrink-0" />{gu ? 'ઇન્સ્ટોલ કર્યા પછી એપ તમારા ફોનની હોમ સ્ક્રીન પરથી સીધી ખોલી શકશો.' : 'After installation, open the app directly from your phone or desktop home screen.'}</p>
      </div>
    </div>
  );
};
