import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';

interface SocialPage {
  id: string;
  platform: string;
  nameEn: string;
  nameGu: string;
  url: string;
  descriptionEn?: string;
  descriptionGu?: string;
  isEnabled: boolean;
  openInNewTab: boolean;
}

export const SocialLinks: React.FC = () => {
  const { language } = useLanguage();
  const [pages, setPages] = useState<SocialPage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const res = await api.get('/website/social-pages');
        if (res.data.success) setPages(res.data.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchPages();
  }, []);

  if (loading) return null;
  if (pages.length === 0) return null;

  const getIconColor = (platform: string) => {
    const colors: Record<string, string> = {
      FACEBOOK: 'bg-blue-600 hover:bg-blue-700',
      INSTAGRAM: 'bg-gradient-to-tr from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600',
      YOUTUBE: 'bg-red-600 hover:bg-red-700',
      WHATSAPP: 'bg-green-500 hover:bg-green-600',
      TELEGRAM: 'bg-blue-400 hover:bg-blue-500',
      LINKEDIN: 'bg-blue-700 hover:bg-blue-800',
      X: 'bg-slate-900 hover:bg-slate-800',
      OTHER: 'bg-slate-500 hover:bg-slate-600',
    };
    return colors[platform] || 'bg-slate-500';
  };

  return (
    <div className="flex flex-wrap gap-3">
      {pages.map((page) => (
        <a
          key={page.id}
          href={page.url}
          target={page.openInNewTab ? '_blank' : '_self'}
          rel="noopener noreferrer"
          className={`inline-flex items-center space-x-2 px-4 py-2 ${getIconColor(page.platform)} text-white text-sm font-bold rounded-lg transition-colors`}
        >
          <ExternalLink className="w-4 h-4" />
          <span>{language === 'gu' ? page.nameGu : page.nameEn}</span>
        </a>
      ))}
    </div>
  );
};