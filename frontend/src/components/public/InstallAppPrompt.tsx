import React, { useEffect, useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const InstallAppPrompt: React.FC = () => {
  const { language } = useLanguage();
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem('shani-install-dismissed') === '1');
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const handleInstall = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => { setInstalled(true); setInstallEvent(null); };
    window.addEventListener('beforeinstallprompt', handleInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  if (dismissed || installed) return null;

  const install = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === 'accepted') setInstalled(true);
    setInstallEvent(null);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-blue-600 p-2.5 text-white"><Smartphone className="h-5 w-5" /></div>
          <div>
            <h2 className="font-bold text-slate-900">{language === 'gu' ? 'શનિ કમ્પ્યુટર એપ ઇન્સ્ટોલ કરો' : 'Install Shani Computer App'}</h2>
            <p className="mt-1 text-sm text-slate-600">{language === 'gu' ? 'ઝડપી ઍક્સેસ માટે હોમ સ્ક્રીન પર ઉમેરો.' : 'Add it to your home screen for faster access.'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {installEvent ? (
            <button onClick={install} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700">
              <Download className="h-4 w-4" /> {language === 'gu' ? 'ઇન્સ્ટોલ કરો' : 'Install'}
            </button>
          ) : (
            <Link to="/install" className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700">
              {language === 'gu' ? 'કેવી રીતે ઇન્સ્ટોલ કરવું' : 'How to install'}
            </Link>
          )}
          <button onClick={() => { sessionStorage.setItem('shani-install-dismissed', '1'); setDismissed(true); }} aria-label="Dismiss install prompt" className="rounded-lg p-2 text-slate-400 hover:bg-white hover:text-slate-700">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
